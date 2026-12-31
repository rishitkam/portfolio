/** Technical write-up for each project page. Every figure comes from the project's own code, reports or evaluation output. */
export type Badge = { icon?: string; label: string; value?: string; color?: string };
export type Node = [title: string, detail: string];
export type Table = { title: string; head: string[]; rows: string[][]; strong?: number; /** Best column in each row, when it is not always the same one. */ best?: number[]; note?: string };
export type Section = { title: string; text: string[]; code?: string };

export type Detail = {
  badges: Badge[];
  overview: string[];
  /** How the work was scoped, handed over and supported. */
  delivery?: string[];
  features: Node[];
  /** Left to right. Nodes in the same stage run side by side. */
  flow: { stages: Node[][]; note?: string };
  internals: Section[];
  tables?: Table[];
  start?: { text?: string; code: string };
  layout?: Node[];
  limits?: string[];
};

const GREEN = "#1a7f43";
const PURPLE = "#6741c4";
const ORANGE = "#b8480f";

export const details: Record<string, Detail> = {
  "project-register": {
    badges: [
      { icon: "python", label: "Python", value: "3.12+" },
      { icon: "fastapi", label: "FastAPI" },
      { icon: "sqlite", label: "SQLite" },
      { icon: "jinja", label: "Jinja" },
      { icon: "ollama", label: "Ollama", value: "local" },
      { icon: "qwen", label: "Qwen3", value: "4B" },
      { icon: "docker", label: "Docker" },
      { icon: "pytest", label: "tests", value: "481 passing", color: GREEN },
      { label: "cloud", value: "none", color: PURPLE },
    ],
    overview: [
      "A self-hosted register for consulting companies that still run on an old CRM and a set of Excel lists. It assigns project numbers, splits budgets across years, tracks payment schedules, flags late invoices, and reads purchase orders from PDF with a small language model running on the company’s own machine.",
      "The whole system is one Python process and one SQLite file. The model has a deliberately narrow job: it copies values into a fixed form. Code then checks each value against the PDF, and a person confirms the order before anything is saved.",
      "I built it for the GIZ AI Innovation Challenge 2027. The companies and amounts in the screenshots are invented.",
    ],
    features: [
      ["Local purchase order reader", "Qwen3 4B or Granite 3.3 2B through Ollama, with offline rules as a fallback when no model is running."],
      ["Source highlighting", "Each value the model reads is linked to its position in the PDF, so checking it takes one click."],
      ["Safe numbering", "Numbers in the form YY.PP.NNN are issued under a write lock and never given out twice."],
      ["Budgets to the cent", "Money is stored as whole cents and split across years by month, with the remainder in the last year."],
      ["Protected change log", "Every change keeps its old and new value. Database triggers refuse edits and deletions."],
      ["Excel in and out", "Imports are checked row by row and can be undone. Exports are formatted workbooks."],
    ],
    flow: {
      stages: [
        [["PDF upload", "pdfplumber extracts words and positions"]],
        [["Visibility filter", "Page is rendered, unseen text is removed"]],
        [
          ["Local model", "JSON schema, temperature 0"],
          ["Offline rules", "Label search, no model needed"],
        ],
        [["Checks", "Source match, VAT, dates, payment totals"]],
        [["Human review", "Saved in one transaction"]],
      ],
      note: "Orders wait in a queue stored in the database, so a restart does not lose any.",
    },
    internals: [
      {
        title: "Prompt injection",
        text: [
          "A purchase order comes from outside the company, so its text may try to instruct the model. The first version of the reader fell for white text hidden on the page. The current version renders each page and drops any word that does not stand out from its background, which handles white, transparent, covered, tiny and off-page text with a single rule.",
          "Five more layers sit behind that: the prompt treats the order as data, the answer must fit a JSON schema, values are compared with the visible text, a person confirms, and the model has no tools and no database access.",
        ],
      },
      {
        title: "Concurrency",
        text: [
          "Each save opens with BEGIN IMMEDIATE, so it holds the write lock before it reads the number counter. I tested this with eight simultaneous writers. If two people edit the same project, the second gets a message instead of overwriting the first.",
        ],
      },
      {
        title: "Keeping data on the network",
        text: [
          "The model server’s address must resolve to a private IP, and the request is sent to that exact address. The name is not looked up a second time, which closes off DNS rebinding.",
        ],
      },
    ],
    tables: [
      {
        title: "Fields read correctly",
        head: ["Test set", "Qwen3 4B", "Granite 3.3 2B", "Offline rules"],
        rows: [
          ["10 simple orders", "90 / 90", "88 / 90", "55 / 90"],
          ["18 difficult orders", "158 / 162", "152 / 162", "91 / 162"],
          ["15 unseen orders", "128 / 135", "122 / 135", "68 / 135"],
        ],
        strong: 1,
        note: "The prompt and checks were tuned on the first two sets only. Of the seven wrong values in the unseen set, four raised a warning and three did not, which is why a person always confirms.",
      },
    ],
    start: {
      code: `git clone https://github.com/rishitkam/Self-Hosted-Project-Register-Local-PO-AI.git
cd Self-Hosted-Project-Register-Local-PO-AI/Code
python3 -m venv .venv
.venv/bin/pip install -r requirements-dev.txt
ollama pull qwen3:4b
.venv/bin/python manage.py serve`,
    },
    layout: [
      ["Code/app", "The web app and business rules"],
      ["Code/app/extraction", "PDF text, prompt, three readers and the checks"],
      ["Code/tests", "481 automated tests"],
      ["Code/samples", "44 invented purchase orders and two Excel lists"],
    ],
    limits: [
      "Scanned orders without a text layer are refused. They need OCR first.",
      "Amounts are in euros only.",
      "It has not been tested on real customer orders yet.",
    ],
  },

  linden: {
    badges: [
      { icon: "python", label: "Python", value: "3.12" },
      { label: "Pipecat", value: "1.17", color: "#5b65dc" },
      { icon: "elevenlabs", label: "ElevenLabs" },
      { icon: "webrtc", label: "WebRTC", color: "#0b6b8a" },
      { label: "GPT-4.1 mini", color: "#0d7a5f" },
      { icon: "fastapi", label: "FastAPI" },
      { icon: "sqlite", label: "SQLite" },
      { icon: "react", label: "React", value: "19" },
      { icon: "typescript", label: "TypeScript" },
      { icon: "pytest", label: "tests", value: "20 passing", color: GREEN },
    ],
    overview: [
      "Linden is a real-time voice agent for a doctor’s clinic. A caller connects from the browser over WebRTC and speaks to Asha, who checks the schedule and books or cancels appointments through function calls. The clinic’s dashboard updates while the call is in progress.",
      "The difficult part of a voice agent is the last few hundred milliseconds and the last few digits. Audio is streamed at every stage to keep replies quick, and anything that must be exact, such as phone numbers, confirmation and slot booking, is handled in code.",
    ],
    features: [
      ["Streaming speech", "ElevenLabs realtime transcription and Flash v2.5 synthesis, connected peer to peer with no third-party room service."],
      ["Natural turn-taking", "Silero VAD detects speech and Smart Turn decides when the caller has finished. Callers can interrupt."],
      ["Three tools", "Check availability, book, and cancel, exposed to the model through Pipecat function calling."],
      ["Spoken number parsing", "Understands “double nine”, country codes, and numbers split across two sentences."],
      ["Live dashboard", "Slots, appointments and an activity log, pushed over Server-Sent Events."],
      ["Swappable model", "GPT-4.1 mini or Gemini, chosen with an environment variable."],
    ],
    flow: {
      stages: [
        [["Browser", "Microphone audio over WebRTC"]],
        [
          ["Speech to text", "ElevenLabs realtime"],
          ["Turn detection", "Silero VAD and Smart Turn"],
        ],
        [["Language model", "GPT-4.1 mini or Gemini"]],
        [["Tools", "Validated reads and writes to SQLite"]],
        [
          ["Text to speech", "ElevenLabs Flash v2.5"],
          ["Dashboard", "Server-Sent Events"],
        ],
      ],
    },
    internals: [
      {
        title: "Phone numbers are counted in code",
        text: [
          "In an early live call the model miscounted the digits of a ten-digit number. It now passes the raw words to the tool, which extracts the digits and returns either the exact sentence to read back or the digits heard so far. Booking and cancelling both refuse to run until the number is confirmed, whatever the prompt says.",
        ],
      },
      {
        title: "Double booking",
        text: [
          "Writes run inside a BEGIN IMMEDIATE transaction, and a partial unique index allows one active booking per slot. The database rejects a conflict even if the application logic is wrong.",
        ],
      },
      {
        title: "Tuning the pause",
        text: [
          "A silence threshold of 0.2 seconds felt fast but cut callers off halfway through their number. It was raised to 0.5 seconds. A short “One moment” is spoken when a tool starts, so the line never goes quiet.",
        ],
      },
    ],
    start: {
      text: "Needs Python 3.12, Node 20 and API keys for OpenAI (or Gemini) and ElevenLabs.",
      code: `git clone https://github.com/rishitkam/lindenclinic-voiceagent.git
cd lindenclinic-voiceagent/server
python3.12 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --port 7860

# in a second terminal
cd lindenclinic-voiceagent/web
npm install && npm run dev`,
    },
    layout: [
      ["server/app/bot.py", "The Pipecat pipeline"],
      ["server/app/tools.py", "The three tools and their registration"],
      ["server/app/phone.py", "Spoken numbers to digits and read-backs"],
      ["server/app/repository.py", "Every SQL query"],
      ["web/src/hooks", "Call lifecycle, transcript and live events"],
    ],
    limits: [
      "Calls start in the browser. Connecting a real phone line is the next step.",
      "The assistant speaks English only.",
    ],
  },

  phonesense: {
    badges: [
      { icon: "python", label: "Python", value: "3.11" },
      { icon: "numpy", label: "NumPy" },
      { icon: "huggingface", label: "MiniLM embeddings" },
      { icon: "streamlit", label: "Streamlit" },
      { label: "PageRank", color: PURPLE },
      { label: "BM25", color: "#0b57c2" },
      { icon: "pytest", label: "tests", value: "663 passing", color: GREEN },
    ],
    overview: [
      "PhoneSense searches 7,166 smartphones using text and 575,816 reviews from Amazon Reviews 2023. It has three layers: classical retrieval, neural retrieval, and graph and trust signals built from who reviewed what.",
      "The research question is whether weighting reviews by the reliability of the reviewer protects a ranking against fake reviews. I built that third layer: the co-review graph, PageRank, the trust model, the attack simulator and the experiments.",
    ],
    features: [
      ["Index written from scratch", "Positional inverted index with VByte compression and skip pointers."],
      ["Spec filters", "“Under $300 with 5G” is parsed into constraints and applied with three-valued logic, so unknown specs never pass."],
      ["Neural retrieval", "Dense embeddings, Rocchio feedback, HyDE and two kinds of rank fusion."],
      ["Co-review graph", "15,323 pairs of phones linked by shared reviewers, with very active accounts removed."],
      ["Reviewer trust", "Phone quality and reviewer reliability estimated together until they converge."],
      ["Attack simulator", "Bad-mouthing, ballot stuffing and camouflaged accounts, seeded and repeatable."],
    ],
    flow: {
      stages: [
        [["Query", "Constraints split from free text"]],
        [
          ["Lexical", "TF-IDF, BM25, BM25F"],
          ["Neural", "Dense, Rocchio, HyDE"],
        ],
        [["Fusion", "Reciprocal rank or weighted"]],
        [
          ["PageRank", "Global or seeded from the top 10"],
          ["Reviewer trust", "Reliability-weighted quality"],
        ],
        [["Ranked phones", "With a score breakdown"]],
      ],
    },
    internals: [
      {
        title: "The trust model",
        text: [
          "Quality and reliability depend on each other, as hubs and authorities do in HITS. A phone’s quality is a reliability-weighted average shrunk towards the global mean. A reviewer’s reliability is how closely they agree with that quality, smoothed so that one matching review does not make an account look perfect. That smoothing matters because 88.4% of reviewers wrote only one review.",
        ],
        code: `quality[d]     = (C * m + sum(rel[u] * rating[u, d])) / (C + sum(rel[u]))
agreement[u]   = 1 - mean(abs(rating[u, d] - quality[d])) / 4
reliability[u] = (n[u] * agreement[u] + c * r0) / (n[u] + c)`,
      },
      {
        title: "PageRank without a library",
        text: [
          "Power iteration over weighted edges, with the rank held by phones that have no outgoing links redistributed each step so that nothing leaks. It converges in 74 iterations and matches networkx to within 1e-9.",
        ],
      },
      {
        title: "What the attacks showed",
        text: [
          "Trust reduces how many stars a phone loses, and protects its rank against small attacks. At 5% fake reviews it kept 91% of targets in a better position than the plain average. By 20% the two are level, and at 50% trust is worse.",
          "Accounts that first post honest reviews to build a reputation defeat it. Under that attack the target moves 1.3 to 1.8 times as far as with a plain average. A real system would need to judge account history as well as agreement.",
        ],
      },
    ],
    tables: [
      {
        title: "Average places lost under fake one-star reviews",
        head: ["Fake reviews", "Plain average", "Bayesian", "Median", "Trust (ours)"],
        rows: [
          ["1%", "238", "225", "0", "160"],
          ["5%", "644", "662", "143", "459"],
          ["10%", "1,237", "1,351", "305", "999"],
          ["20%", "2,384", "2,824", "696", "2,395"],
          ["50%", "4,515", "5,513", "2,682", "5,682"],
        ],
        best: [3, 3, 3, 3, 3],
        note: "45 targets, ranked among 7,166 phones. The median resists this attack but is the easiest to game with fake five-star reviews.",
      },
      {
        title: "Retrieval quality on 16 held-out queries",
        head: ["System", "P@10", "MAP", "nDCG@10"],
        rows: [
          ["TF-IDF", "0.375", "0.485", "0.544"],
          ["BM25, tuned", "0.381", "0.591", "0.663"],
          ["BM25 with filters", "0.400", "0.624", "0.693"],
          ["BM25 and dense, fused", "0.412", "0.524", "0.677"],
          ["BM25 with reviewer trust", "0.381", "0.604", "0.674"],
        ],
        note: "Unjudged results count as wrong, so these are lower bounds. The gain from reviewer trust is not statistically significant.",
      },
    ],
    start: {
      code: `git clone https://github.com/Dhrithi-sh/PhoneSense.git
cd PhoneSense
python3.11 -m venv .venv && source .venv/bin/activate
make setup
make test
python scripts/build_data.py
python scripts/build_index.py`,
    },
    layout: [
      ["phonesense/graph", "Co-review graph, PageRank and reranking"],
      ["phonesense/trust", "Trust model and four baselines"],
      ["phonesense/attacks", "Fake-review simulator and reports"],
      ["phonesense/retrieval", "Lexical, Boolean, dense and fused retrieval"],
      ["phonesense/eval", "Metrics and significance tests"],
    ],
    limits: [
      "Prices are known for about 23% of phones, so a price filter removes most of the collection.",
      "Relevance labels come from an LLM judge, checked against a smaller set labelled by hand.",
    ],
  },

  dhvani: {
    badges: [
      { icon: "python", label: "Python", value: "3.10+" },
      { icon: "huggingface", label: "e5 embeddings" },
      { icon: "scikitlearn", label: "Learning to rank" },
      { icon: "streamlit", label: "Streamlit" },
      { label: "corpus", value: "5,000 articles", color: ORANGE },
      { label: "labels", value: "1,245 by hand", color: PURPLE },
    ],
    overview: [
      "One person types भूकंप के झटके, another types bhukamp ke jhatke, and a third types earthquake tremors. Dhvani, Hindi for sound, returns the same Hindi news for all three. It matches words by how they sound and translates English using a dictionary learned from its own corpus.",
      "The corpus is ours as well: 5,000 articles from five national newspapers, gathered with a crawler that respects robots.txt, then cleaned and deduplicated. I worked on ranking, translation, speed-ups, evaluation and the app.",
    ],
    features: [
      ["Phonetic matching", "Language identification, a Soundex adapted to Hindi, learned edit costs, and Viterbi correction across the query."],
      ["Learned translation", "272 English to Hindi pairs mined from headlines printed in both languages, with no outside data."],
      ["Several rankers", "lnc.ltc, BM25, a combined net score, rank fusion, dense reranking and learning to rank."],
      ["Faster retrieval", "Index elimination, champion lists, tiers, cluster pruning and impact-ordered postings."],
      ["Dates in context", "कल means both yesterday and tomorrow. The query’s other words decide which."],
      ["Explainable results", "Each result shows which words matched by spelling, sound or translation, and how the score adds up."],
    ],
    flow: {
      stages: [
        [["Query", "Hindi, Hinglish or English"]],
        [
          ["Phonetic layer", "Hinglish to Hindi"],
          ["Learned dictionary", "English to Hindi"],
        ],
        [["Positional index", "Headline and body zones, four stemming modes"]],
        [["Scoring", "BM25, net score, fusion"]],
        [["Reranking", "e5, diversity, duplicate collapse"]],
      ],
    },
    internals: [
      {
        title: "The net score",
        text: [
          "Relevance is combined with signals the text score cannot see: whether words appear in the headline, how close together they sit, and how recent the article is. Learning the weights from our labels instead of setting them by hand raised MAP from 0.69 to 0.81.",
        ],
        code: `net(q, d) = cosine(q, d)
          + 0.2 * zone(q, d)        # headline 0.7, body 0.3
          + 0.1 * proximity(q, d)   # terms / smallest window
          + 0.1 * exp(-age_days / 7)`,
      },
      {
        title: "Learning a dictionary from headlines",
        text: [
          "One newspaper prints an English version of some headlines. From 973 of these pairs, word associations with a Dice score of at least 0.5 and three occurrences give 272 translations. Many are names and places that a general dictionary would not contain.",
        ],
      },
      {
        title: "Pages that are not articles",
        text: [
          "Section indexes, live blogs and horoscopes make up 20% of the crawl and match almost any query. They once filled a third of the BM25 top ten. A page-type classifier now moves them down, which raised agreement between the Hindi and Hinglish versions of a query from 0.46 to 0.55.",
        ],
      },
    ],
    tables: [
      {
        title: "Evaluation on 32 information needs, four query forms each",
        head: ["Comparison", "Before", "After"],
        rows: [
          ["English queries with learned translation, P@10", "0.49", "0.58"],
          ["Learning to rank, MAP", "0.69", "0.81"],
          ["Hinglish word matching against Soundex", "91.2%", "91.9%"],
        ],
        strong: 2,
        note: "BM25 was the best single ranker, with a precision at 10 of 0.677. 57% of the pooled results were judged, and the rest count as wrong.",
      },
    ],
    start: {
      text: "Works immediately on a small sample index. The full corpus is linked from the repository.",
      code: `git clone https://github.com/InformationRetrieval-Mid/Dhvani-lingual.git
cd Dhvani-lingual
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/streamlit run app/streamlit_app.py`,
    },
    layout: [
      ["dhvani/crawl", "Crawler, robots.txt parser and deduplication"],
      ["text, index", "Normaliser, stemmers and positional index"],
      ["dhvani/query", "Language identification and phonetic matching"],
      ["dhvani/rank", "Ranking, translation and speed-ups"],
      ["dhvani/eval", "Judging, metrics and learning to rank"],
    ],
    limits: [
      "Light stemming sometimes cuts too much, for example दिल्ली to दिल्ल.",
      "Rocchio feedback helps some queries and hurts others, so it is off by default.",
    ],
  },

  graphite: {
    badges: [
      { icon: "python", label: "Python" },
      { label: "TigerGraph", value: "4.2", color: "#e0690a" },
      { label: "GSQL", color: "#b8480f" },
      { label: "LightGBM", color: "#2f6f3e" },
      { icon: "scikitlearn", label: "scikit-learn" },
      { label: "gpt-oss-120b", value: "Groq", color: "#0d7a5f" },
      { icon: "fastapi", label: "FastAPI" },
      { icon: "docker", label: "Docker" },
      { label: "graph", value: "2.4M vertices and edges", color: PURPLE },
    ],
    overview: [
      "Graphite investigates card fraud on a graph of customers, cards, devices and past cases. A model trained on that graph scores each alert and settles the clear ones. An AI agent investigates the rest, and a deterministic policy engine applies the bank’s ten rules.",
      "This is the second version. The first asked a language model how likely fraud was, and it did worse than the graph memory it was reading. The new version keeps the language model out of the probability: it reports findings, and those can move the score only by a limited amount.",
      "The data is 590,742 real, anonymised card transactions. The model was tuned on September and tested on October, which it had never seen.",
    ],
    features: [
      ["Evidence model", "Gradient boosted trees on graph context, which also name the likely fraud method."],
      ["Gate", "Conformal prediction with a separate error limit for fraud and for honest customers. It settled 74% of October alerts without a language model."],
      ["Investigator", "An LLM with graph tools that looks for what the model cannot see, and reports findings with their sources."],
      ["Ring check", "Looks for a device shared by many customers and sends possible rings to a person."],
      ["Deterministic policy", "Rules R1 to R10 choose the actions and approval routes, with tests against the rule text."],
      ["Time-safe queries", "Every graph query takes an as-of time, so the future cannot leak into a case."],
    ],
    flow: {
      stages: [
        [["Alert", "Score, complaint or analyst request"]],
        [
          ["Evidence model", "Boosted trees on graph context"],
          ["Ring check", "Who else used the device"],
        ],
        [["Gate", "Settles the clear alerts"]],
        [["Investigator", "Unclear alerts and disputes, findings only"]],
        [
          ["Policy engine", "Rules R1 to R10, no model"],
          ["A person", "Possible rings and strong disagreement"],
        ],
      ],
    },
    internals: [
      {
        title: "Findings, not a probability",
        text: [
          "The investigator says which way each finding points, how strong it is, and whether the model had already counted it. New findings shift the odds by a weight learned from past alerts, with a cap. If the investigator adds nothing, the weight falls to zero and the model decides alone.",
        ],
        code: `log-odds(final) = log-odds(model) + trust * net evidence
shift is capped at 1.5, at most 0.50 to 0.82`,
      },
      {
        title: "Rings the model cannot see",
        text: [
          "One alert had a risk score of 0.05. One step through the graph showed that its device had been used by 20 different customers in 30 days, each time behind an anonymous proxy. The trained model gives that transaction a 4% chance of fraud, so a separate check on the device sends cases like it to a person.",
        ],
      },
      {
        title: "Closing the evaluation leaks",
        text: [
          "In the bank’s closed cases, every confirmed fraud began with a customer report and every false alarm with a model score, so passing the trigger type through gives 100% accuracy for free. The first version’s evaluation removed that signal, matched fraud and cleared cases by risk score, and investigated each one exactly six hours after the transaction.",
          "The second version is split strictly by time. Features, settings and the gate were fixed on September before October was scored.",
        ],
      },
      {
        title: "Tested and not adopted",
        text: [
          "TabICLv2, a 2026 foundation model for tables, was compared with the trained trees on 5,064 September alerts. Alone it scored an AUC of 0.931 against 0.949. Averaged with the current model it reached 0.953, too small a gain to rule out luck, so it was left out.",
        ],
      },
    ],
    tables: [
      {
        title: "Both versions on the same 100 October alerts",
        head: ["Metric", "First version", "Graphite 2"],
        rows: [
          ["Accuracy", "58%", "87%"],
          ["AUC", "0.746", "0.957"],
          ["Fraud caught", "72%", "92%"],
          ["Fraud method named", "48%", "80%"],
          ["Tokens per alert", "4,571", "1,632"],
        ],
        strong: 2,
      },
      {
        title: "All 100,420 October transactions",
        head: ["Metric", "Bank’s score", "Transaction only", "With the graph"],
        rows: [
          ["AUC", "0.866", "0.924", "0.946"],
          ["Average precision", "0.252", "0.523", "0.613"],
          ["Reviewed to catch 80% of fraud", "24.5%", "12.9%", "8.5%"],
        ],
        strong: 3,
      },
    ],
    start: {
      text: "Runs without a database: graph queries are answered from the load files. Needs a Groq API key and the challenge dataset in data/. On macOS, install libomp with Homebrew first.",
      code: `git clone https://github.com/rishitkam/graphite.git
cd graphite
python3 -m venv .venv && .venv/bin/pip install -e .
cp .env.example .env
.venv/bin/python scripts/prepare_load.py
.venv/bin/python scripts/train_evidence_model.py releases
GRAPHITE_TRANSPORT=local .venv/bin/uvicorn graphite.ui.app:app --port 8766`,
    },
    layout: [
      ["src/graphite/ml", "Features, evidence model, gate and trust"],
      ["src/graphite/pipelines", "The investigator, and the first version’s three pipelines"],
      ["src/graphite/rings.py", "The ring check that sends a case to a person"],
      ["src/graphite/policy.py", "Policy rules R1 to R10"],
      ["gsql", "Schema, loading jobs, queries and vector setup"],
      ["eval/RESULTS_v2.md", "Full results, including what did not work"],
      ["docs/RESEARCH.md", "The papers behind each part"],
    ],
    limits: [
      "Nearly all of the gain comes from the trained model. The language model moved accuracy by one point, which is within noise. Its value is the written findings on alerts the model cannot settle.",
      "The gate aimed for at most 5% errors per class. In October it held for fraud (2.2%) but not for honest customers (13.6%), because the data drifted and the latest labels are missing.",
      "The model relies on the bank’s own risk score, which was made for the challenge. Without it, October AUC is 0.852.",
    ],
  },

  cyclops: {
    badges: [
      { icon: "python", label: "Python", value: "3.11+" },
      { icon: "numpy", label: "NumPy" },
      { icon: "fastapi", label: "FastAPI" },
      { icon: "docker", label: "Docker" },
      { icon: "wireshark", label: "PCAP" },
      { label: "NetFlow", value: "v5, v9, IPFIX, sFlow", color: "#8a4b08" },
      { label: "attack captures", value: "8 of 8", color: GREEN },
      { label: "malware families tested", value: "62", color: PURPLE },
      { label: "tests passing", value: "271", color: GREEN },
    ],
    overview: [
      "Power plants, defence sites and other critical networks are often watched through a data diode, a device that lets traffic flow out to a monitor and nothing back in. That keeps the network safe, but the monitor may hear only one side of each conversation. Most attack detectors need both sides.",
      "Cyclops works out the missing side. Every TCP connection keeps confirming how much data it has received, so the visible half reveals how much the hidden half sent. It then looks for attacks in the timing, volume and names in the traffic, without decrypting anything.",
      "It runs on saved captures, a live network interface or flow records from a router, and it says what it could not see. We built it for Smart India Hackathon 2026.",
    ],
    features: [
      ["Return traffic reconstruction", "Works out how much the hidden side sent, with a range that held the truth 92 to 94% of the time on days it had not seen."],
      ["Malware calling home", "Finds machines that contact a server on a schedule, even with random delays or over one connection kept open for days."],
      ["Malware inside encrypted traffic", "Uses the opening TLS message (JA3 and JA4 fingerprints), sizes and timing. Nothing is decrypted."],
      ["Machine-made domains", "A neural network trained on 25 malware families, followed by a test of whether chance alone explains the odd names."],
      ["Floods, scans and data theft", "Also covers reflected floods, Slowloris and data hidden in DNS lookups."],
      ["Where to look first", "Ranks machines by how infected they act, using a random forest trained on 57 malware families. The ranking never raises an alarm."],
      ["Blind-spot meter", "Shows which questions the traffic could not answer, and why."],
      ["Tamper-evident record", "Alerts go into a signed hash chain. Anyone can scan a code with a phone and later check that nothing was edited."],
    ],
    flow: {
      stages: [
        [["Traffic", "Captures, live link, flow records"]],
        [["One-sided flows", "Hidden bytes, with a range"]],
        [
          ["Timing", "Calls on a schedule"],
          ["Names and TLS", "Domains, tunnels, fingerprints"],
          ["Volume", "Floods, scans, data theft"],
        ],
        [["Alerts and ranking", "Loud, quiet, look first"]],
        [["Signed record", "Hash chain, phone check"]],
      ],
    },
    internals: [
      {
        title: "Loud alerts are rare on purpose",
        text: [
          "A program that contacts a server every minute could be malware or a weather widget. Regular timing alone stays a quiet note until something else points the same way. On 111 hours of real university traffic this left 24 loud alerts on unlabelled machines, and none on machines known to be clean.",
        ],
      },
      {
        title: "Tests that stayed sealed",
        text: [
          "Half of the malware families and four of the 13 campus days were set aside and scored only at the end. The rule for ranking machines was committed before those four days were opened. On them, the infected machine landed in the top 0.1% of the list on average. A simple count of unanswered calls did slightly better on those four days, and the published results say so.",
        ],
      },
      {
        title: "What it costs to hide",
        text: [
          "Any detector can be avoided by going slowly, so we measured how slowly. Scanning 1,000 ports unseen takes 6.7 hours instead of 1.7 minutes. Stealing 1 GB takes 20.8 hours instead of 10 minutes.",
        ],
      },
    ],
    tables: [
      {
        title: "Detection results",
        head: ["Test", "Result"],
        rows: [
          ["Campus days with an infected machine caught loudly", "11 of 13"],
          ["Public attack captures named correctly", "8 of 8"],
          ["Unseen malware families noticed", "23 of 28"],
          ["Unseen malware families with a loud alert", "7 of 28"],
          ["Alerts in 25.6 hours of clean traffic", "0"],
          ["Macro F1, 7 threat classes, simulated traffic", "0.967"],
        ],
        strong: 1,
        note: "Campus traffic is CTU-13, 291 million packets, with one direction kept.",
      },
    ],
    start: {
      text: "Needs Python 3.11 or newer. The repository includes 15 minutes of real campus traffic with one infected machine to find.",
      code: `git clone https://github.com/rishitkam/CYCLOPS.git
cd CYCLOPS
pip install -e ".[console]"
python demo.py

# find the infected machine
cyclops scan pcaps/real/campus-one-infected.pcap

# open the console at http://localhost:8000
cyclops serve`,
    },
    layout: [
      ["halfsight", "The engine and command line"],
      ["halfsight/detectors", "Floods, scans, schedules, TLS, DNS and domains"],
      ["halfsight/evidence", "Signing keys and the hash chain"],
      ["backend", "FastAPI service behind the console"],
      ["frontend", "The console, with no outside libraries"],
      ["eval", "Every test and its measured results"],
    ],
    limits: [
      "It has not run on a real data diode yet, only on captures with one direction removed, live interfaces and flow records.",
      "The campus recordings are from 2011, and the newer malware was mostly run in a lab.",
      "QUIC and encrypted DNS hide what several detectors need. The console says so when this happens.",
      "BitTorrent can be mistaken for a scan. It probably explains 8 of the 24 loud alerts on unlabelled machines.",
      "It handles 55,000 to 90,000 packets a second on one laptop core. Faster links need flow records or sampling.",
    ],
  },

  alma: {
    badges: [
      { icon: "python", label: "Python" },
      { icon: "fastapi", label: "FastAPI" },
      { icon: "nextdotjs", label: "Next.js" },
      { icon: "react", label: "React", value: "19" },
      { icon: "typescript", label: "TypeScript" },
      { label: "Groq", color: "#c93f24" },
      { icon: "pytest", label: "tests", value: "69 passing", color: GREEN },
    ],
    overview: [
      "Language models asked for a study plan often invent courses or order them wrongly. In Alma the model works only at the edges. It reads what a learner wrote, and later explains the result. Everything between is a pure function of the learner’s profile and a catalogue of real courses.",
      "The plan comes from a prerequisite graph and an optimiser, so the same learner always gets the same plan, a prerequisite never follows the topic that needs it, and a course that does not exist cannot be recommended.",
    ],
    features: [
      ["Prerequisite graph", "91 skills and 86 dependencies. The gap is what the goal needs minus what the learner already knows."],
      ["Course optimiser", "Weighted set cover over 1,214 scraped courses, because one course often teaches several skills."],
      ["Personal ranking", "Goal relevance, level, learning style and length. Feedback changes the weights."],
      ["Honest scheduling", "If the deadline does not fit, it shows the arithmetic and keeps every step."],
      ["Refuses what it cannot teach", "A goal outside the catalogue gets a clear no."],
      ["Fast", "A path is built in 2 ms at the median, 6 ms at the 95th percentile."],
    ],
    flow: {
      stages: [
        [["Extract", "Model reads goal, skills and hours"]],
        [["Gap and order", "Topological sort of missing skills"]],
        [["Choose courses", "Weighted greedy set cover"]],
        [["Schedule", "Weekly hours against total"]],
        [["Explain", "Model writes prose from given facts"]],
      ],
      note: "The three middle steps do not call a model.",
    },
    internals: [
      {
        title: "Why set cover",
        text: [
          "Choosing the best course for each skill separately left about 40% of study time redundant. Treating it as minimum-cost set cover removes most of that. The problem is NP-hard, so Alma solves it greedily, scoring each course by new skills per hour multiplied by how well it suits the learner.",
        ],
      },
      {
        title: "How far from optimal",
        text: [
          "Comparing one greedy run with another proves little. The evaluation solves the linear relaxation of the same problem, which can only be cheaper than the true optimum. Alma’s plans need 1.25 times those hours at the median and 1.54 times at worst.",
        ],
      },
      {
        title: "Checking the text",
        text: [
          "Each number in an explanation must appear in the facts the model was given, and it may not promise an action the system cannot take. The rule exists because an early version replied “we’ll trim total hours” and trimmed nothing.",
        ],
      },
    ],
    tables: [
      {
        title: "Evaluation across 18 roles and 3 learner profiles",
        head: ["Measure", "Result"],
        rows: [
          ["Prerequisite violations in 54 plans", "0"],
          ["Study hours against the lower bound, median", "1.25×"],
          ["Identical plans across repeated runs", "18 of 18 roles"],
          ["Role read correctly, 73 hand-written requests", "94%"],
          ["Known skills read correctly, F1", "0.89"],
        ],
        strong: 1,
      },
    ],
    start: {
      text: "Needs a Groq API key.",
      code: `git clone https://github.com/rishitkam/Learning-Path-FInder.git
cd Learning-Path-FInder
pip install -r requirements.txt
echo "GROQ_API_KEY=..." > .env
python3 -m uvicorn api:app --port 8000

# in a second terminal
cd Learning-Path-FInder/learning-path-finder
npm install && npm run dev`,
    },
    layout: [
      ["graph.py", "Prerequisite graph, gap and ordering"],
      ["path.py", "Set cover, ranking and scheduling"],
      ["profile.py", "The model that reads the learner"],
      ["explain.py", "The model that writes the explanation"],
      ["evals.py", "Every measurement on this page"],
    ],
    limits: [
      "39 of the 91 skills are not reachable from any role it currently offers.",
      "About 9% of the catalogue teaches nothing in the skill graph and is never recommended.",
    ],
  },

  "invoice-ai": {
    badges: [
      { icon: "python", label: "Python" },
      { icon: "qwen", label: "Qwen 2.5", value: "7B" },
      { icon: "qwen", label: "Qwen 2.5-VL" },
      { icon: "ollama", label: "Ollama" },
      { icon: "fastapi", label: "FastAPI" },
      { label: "PyMuPDF", color: "#0b6b8a" },
      { label: "Azure Document Intelligence", color: "#0067b8" },
      { label: "accuracy", value: "95.0%", color: GREEN },
    ],
    overview: [
      "Invoice AI extracts 12 fields from Indian GST invoices and passes them to internal systems, where they fill in forms automatically. I was responsible for it end to end during my internship at Shiv Nadar Foundation (HCL Group), from gathering requirements to deployment and maintenance.",
      "Invoices hold confidential financial data, so I used small, open-source language models that run on the organisation’s own machines, without a GPU. Nothing is sent to a cloud language model.",
    ],
    delivery: [
      "I worked with several teams, including audit and backend development, to understand their requirements and the problems they needed solved.",
      "Those teams work in different ways, so I built several input methods and each could use the one that was most convenient.",
      "I delivered the complete product to its owners, made sure with them that it worked, and maintained it after deployment. It has been run and tested on thousands of invoices.",
    ],
    features: [
      ["12 structured fields", "Extracted from each invoice and returned by a FastAPI service."],
      ["Deterministic first", "Signed QR payloads, embedded PDF text, patterns, and the GSTIN checksum."],
      ["One local model call", "Qwen 2.5 7B through Ollama, for the fields that rules cannot settle."],
      ["Fallbacks on demand", "OCR, Azure Document Intelligence and a vision model run only when needed."],
      ["Evidence for every value", "Each value is compared with the source document before it is returned."],
      ["Explicit uncertainty", "Five states make it clear what was checked and what was not."],
    ],
    flow: {
      stages: [
        [["Invoice", "PDF or image"]],
        [["Parsers", "QR payload, PDF text, GSTIN checksum"]],
        [["Local model", "Qwen 2.5 7B, one call"]],
        [
          ["OCR and layout", "Azure Document Intelligence"],
          ["Vision model", "Qwen 2.5-VL"],
        ],
        [["Grounding", "Value compared with evidence"]],
      ],
      note: "Each stage only receives fields the previous one could not resolve.",
    },
    internals: [
      {
        title: "Five states instead of a guess",
        text: [
          "A wrong total that looks right is worse than a blank. Every field is returned with a state, so a reviewer knows where to look and downstream systems can refuse anything that is not verified.",
        ],
        code: `VERIFIED      supported by evidence in the document
UNVERIFIED    extracted, but not confirmed
REJECTED      contradicted by a check
ABSENT        the document does not contain it
UNAVAILABLE   a source it depends on could not be used`,
      },
      {
        title: "Compared with Azure Document Intelligence",
        text: [
          "Azure Document Intelligence turns scanned pages into text very well. It is weaker on two questions that decide a GST invoice: which company is the seller, and which number is the taxable value. With the same rules and no language model, it reached 81.4%. Local models with no cloud service reached 90.5% on the same benchmark.",
          "The final pipeline gives each tool the work it does best. Azure reads difficult scans, a 7B model interprets the document, and checksums overrule both wherever a field can be verified. That combination reached 95.0%.",
        ],
      },
      {
        title: "Keeping the cost low",
        text: [
          "Exact, inexpensive methods run first and resolve what they can. One local model call handles the rest, with no usage fee. The paid service is called only when an important field is still missing, so much of its cost is avoided.",
        ],
      },
    ],
  },

  "enterprise-rag": {
    badges: [
      { icon: "python", label: "Python" },
      { icon: "fastapi", label: "FastAPI" },
      { label: "Vector search", color: PURPLE },
      { label: "Single sign-on", color: "#0067b8" },
      { label: "status", value: "back end complete", color: ORANGE },
    ],
    overview: [
      "A retrieval platform for an organisation’s internal documents, and the second system from my internship at Shiv Nadar Foundation (HCL Group). People sign in with their work account and search by meaning.",
      "In a company, two people asking the same question should often get different answers. Access is therefore part of retrieval itself: a passage someone may not read is never returned to them.",
    ],
    features: [
      ["Document ingestion", "Files are ingested and indexed for vector search."],
      ["Semantic search", "Finds passages by meaning as well as by shared words."],
      ["Work accounts", "Single sign-on establishes who is asking, with no separate password."],
      ["Three access levels", "Permissions by person, by department and across the organisation."],
    ],
    flow: {
      stages: [
        [["Sign in", "Single sign-on identity"]],
        [["Query", "Embedded for vector search"]],
        [["Access check", "Person, department, organisation"]],
        [["Retrieval", "Permitted passages only"]],
        [["Results", "Returned to the user"]],
      ],
    },
    internals: [
      {
        title: "Permissions at retrieval time",
        text: [
          "Checking access after an answer is written is too late, because restricted text may already have shaped it. Enforcing it during retrieval means restricted passages are never candidates.",
        ],
      },
      {
        title: "Where it stopped",
        text: [
          "The back end was finished. The planned Microsoft Teams connection was not completed before the internship ended, so the system was never deployed.",
        ],
      },
    ],
  },

  "shl-recommender": {
    badges: [
      { icon: "python", label: "Python", value: "3.12" },
      { icon: "fastapi", label: "FastAPI" },
      { icon: "huggingface", label: "Sentence Transformers" },
      { icon: "pytorch", label: "PyTorch" },
      { label: "GPT-4o mini", color: "#0d7a5f" },
      { icon: "docker", label: "Docker" },
      { icon: "pytest", label: "pytest" },
    ],
    overview: [
      "A conversational service that helps recruiters choose from 377 SHL assessments. It asks a question or two when a request is vague, then returns between one and ten tests with links, and can compare or refine them in later turns.",
      "The API is stateless. Everything is worked out again from the message list on each call, within a limit of eight messages and 30 seconds per request.",
    ],
    features: [
      ["Hybrid retrieval", "MiniLM embeddings and keyword scores, combined with reciprocal rank fusion."],
      ["Category coverage", "At least two candidates per test category where available, so personality and ability tests are not crowded out."],
      ["Cross-encoder reranking", "A second model rereads the request against each candidate."],
      ["Intent reconstruction", "A multi-turn conversation is condensed into role, goal and constraints before searching."],
      ["Injection filter", "Known attack phrasings are refused before the model is called."],
      ["Catalogue check", "Each recommendation is looked up in code and dropped if it does not exist."],
    ],
    flow: {
      stages: [
        [["Guardrails", "Pattern filter before any model"]],
        [["Intent", "Role, goal and constraints"]],
        [
          ["Dense search", "all-MiniLM-L6-v2"],
          ["Keyword search", "Name and description"],
        ],
        [["Fuse and rerank", "RRF, categories, cross-encoder"]],
        [["Answer and validate", "One model call, then lookup"]],
      ],
    },
    internals: [
      {
        title: "Code retrieves, the model reasons",
        text: [
          "With a tight message and time limit, each extra round trip is a risk. Retrieval happens in code and a single call writes the reply. If the model times out, hits a rate limit or returns invalid JSON, the service answers with a valid response and never a 500.",
        ],
      },
      {
        title: "Rank fusion",
        text: [
          "Embedding similarities and keyword counts are on different scales, so adding them directly makes little sense. Reciprocal rank fusion uses only the positions. The categories are then topped up from the same ordering.",
        ],
        code: `rrf = 1 / (60 + dense_rank) + 1 / (60 + sparse_rank)`,
      },
      {
        title: "Running out of turns",
        text: [
          "From the fifth message on, the model is told to commit to its best shortlist. Without this, a careful agent can keep asking questions until the conversation ends with nothing recommended.",
        ],
      },
    ],
    start: {
      text: "Docker enables the reranker and intent reconstruction by default.",
      code: `git clone https://github.com/rishitkam/shl-rishit.git
cd shl-rishit
pip install -r requirements.txt
export OPENAI_API_KEY=...
ENABLE_RERANKER=true ENABLE_QUERY_EXPANSION=true \\
  uvicorn app.main:app --port 8000`,
    },
    layout: [
      ["app/catalog.py", "Hybrid search, categories and reranking"],
      ["app/agent.py", "Prompt, model call and validation"],
      ["app/query_expansion.py", "Intent reconstruction"],
      ["app/guardrails.py", "Injection filter"],
      ["scripts/eval_harness.py", "Replays ten sample conversations"],
    ],
  },

  "smart-grid": {
    badges: [
      { icon: "python", label: "Python", value: "3.12" },
      { label: "pandapower", value: "AC and DC", color: "#8a4b08" },
      { label: "OR-Tools", color: "#1a73e8" },
      { icon: "langgraph", label: "LangGraph" },
      { label: "gpt-oss-120b", value: "Groq", color: "#0d7a5f" },
      { icon: "scikitlearn", label: "scikit-learn" },
      { icon: "fastapi", label: "FastAPI" },
      { icon: "mongodb", label: "MongoDB" },
      { icon: "react", label: "React", value: "19" },
      { icon: "typescript", label: "TypeScript" },
      { label: "network", value: "1,960 lines", color: PURPLE },
    ],
    overview: [
      "When electricity runs short, operators must cut some load. Cutting enough megawatts is not enough: power reroutes, and one more line failure can overload the lines that are left.",
      "This system replays recorded shortage days in India, builds load-shedding plans, and tests each one on a model of the country’s 400 kV and 765 kV network. A person approves or rejects the plan.",
      "It began as a team hackathon project on simulated data. I rebuilt it with recorded grid data, a national network model, physical checks on every plan, new forecasts and a new dashboard.",
    ],
    features: [
      ["National network model", "1,960 lines, 101 transformers and 8 HVDC links, built from OpenStreetMap."],
      ["Four plans", "Even share, industry first, protect homes, and strongest grid. Essential load is never offered for cutting."],
      ["Failure testing", "Every line and transformer with an alternative path is failed in turn, for every plan."],
      ["Outage scenarios", "Take out a plant or a line on the map and run the day again."],
      ["Demand forecast", "Hourly national demand with an average error of 1.87%, against 2.70% for a simple baseline."],
      ["Learns from operators", "The shortage model is refitted only on the operator’s own risk rating, never on its own predictions."],
    ],
    flow: {
      stages: [
        [["Recorded day", "Demand, shortage, generation"]],
        [["OR-Tools", "Four plans within line limits"]],
        [
          ["Failure test", "Each line and transformer in turn"],
          ["pandapower", "DC and full AC power flow"],
          ["Risk", "Forecast and four LLM agents"],
        ],
        [["Operator", "Approves or rejects"]],
      ],
    },
    internals: [
      {
        title: "Plans that respect the network",
        text: [
          "The optimiser chooses load cuts and plant changes together, using how much each one shifts the flow on every line. The strongest-grid plan also penalises overloads that would follow any single failure. Moving plants is priced below cutting homes, so extra safety never comes from cutting more homes.",
        ],
        code: `minimise    cost of cuts + cost of moving plants
            + penalty where flow > rating
            + penalty where flow after one failure > 1.2 * rating
subject to  total cut >= shortfall
            generation = remaining load`,
      },
      {
        title: "An independent check",
        text: [
          "The optimiser uses a linear approximation, so it does not mark its own work. pandapower solves every plan again. The two agree within 0.1 MW on every line, and the full AC power flow converged on all 60 test days.",
        ],
      },
      {
        title: "Agents that explain, and a person who decides",
        text: [
          "Four LLM agents assess grid health, demand, disaster risk and the zones to protect, in a LangGraph workflow. They explain the risk and do not choose the cuts. The run then pauses with its state saved until an operator approves or rejects a plan. If the models are unavailable, rule-based fallbacks take over and the console says so.",
        ],
      },
    ],
    tables: [
      {
        title: "Forecasts on later data the models had not seen",
        head: ["Measure", "Simple baseline", "Model"],
        rows: [
          ["Hourly demand, average error", "2.70%", "1.87%"],
          ["Next-day shortage level, accuracy", "81.1%", "82.0%"],
          ["High or critical days caught", "50%", "65%"],
          ["High or critical alerts that were right", "50%", "46%"],
        ],
        best: [2, 2, 2, 1],
      },
    ],
    start: {
      text: "Needs Python 3.12, Node.js and a Groq API key. The data and trained models are included.",
      code: `git clone https://github.com/rishitkam/smart-grid-system.git
cd smart-grid-system/frontend
npm install && npm run build

cd ../backend
python3 -m venv venv
venv/bin/pip install -r requirements.txt
echo "GROQ_API_KEY=your_key" > .env
venv/bin/python -m uvicorn main:app --port 8000`,
    },
    layout: [
      ["backend/grid", "Network builder, optimiser, failure tests and pandapower checks"],
      ["backend/ml", "Data download, features, training and the served model"],
      ["backend/ai_agents", "LangGraph workflow, agents and fallbacks"],
      ["backend/main.py", "FastAPI endpoints and the approval WebSocket"],
      ["frontend", "React dashboard"],
    ],
    limits: [
      "Real plant schedules are not public, so the starting dispatch is modelled. Operators may already do part of this, and the real gain could be smaller.",
      "Line ratings and impedances are typical values for each voltage. Lines of 220 kV and below are not modelled.",
      "The shortage forecast is only slightly better than assuming tomorrow will be like today, and it raises more false alarms.",
      "It is a study tool built on open data and is not connected to a control room.",
    ],
  },

  "deadlock-gnn": {
    badges: [
      { icon: "python", label: "Python", value: "3.10+" },
      { icon: "pytorch", label: "PyTorch" },
      { icon: "pyg", label: "PyTorch Geometric" },
      { icon: "scikitlearn", label: "scikit-learn" },
      { label: "NetworkX", color: "#0b6b8a" },
      { icon: "streamlit", label: "Streamlit" },
      { icon: "pytest", label: "pytest" },
    ],
    overview: [
      "Processes and the resources they hold or request form a directed graph, and a deadlock is a pattern in it. This project generates resource allocation graphs, labels them with classical operating system algorithms, and trains a relational graph network to classify them.",
      "Request edges and assignment edges mean opposite things, so the network learns separate weights for each. Its prediction is then combined with the classical checks.",
      "A cycle found by the classical search settles the matter whatever the network says. The open question is what the network adds, and one of its inputs still hints at the answer. The limitations below explain why its accuracy is not quoted here.",
    ],
    features: [
      ["Graph generator", "Random graphs of 4 to 12 processes and 3 to 10 resources, balanced between safe and deadlocked."],
      ["Classical algorithms", "Wait-for graph cycle detection and the Banker’s algorithm, including resources with several instances."],
      ["Relational network", "Three RGCN layers with separate weights for each edge type. A GraphSAGE model is included for comparison."],
      ["Hybrid verdict", "The network and the classical checks combine into a verdict with a confidence level."],
      ["Explanations", "Monte Carlo Shapley values estimate how much each node contributed."],
      ["Interactive demo", "Build a graph with sliders in Streamlit and see the cycle and the prediction."],
    ],
    flow: {
      stages: [
        [["Generate", "Random allocation graph"]],
        [["Encode", "8 features per node, 2 edge types"]],
        [
          ["Graph network", "3 RGCN layers, sum pooling"],
          ["Classical checks", "Cycle search, Banker’s"],
        ],
        [["Combine", "Verdict and confidence"]],
        [["Explain", "Shapley values per node"]],
      ],
    },
    internals: [
      {
        title: "Model and training",
        text: [
          "Three relational convolutions of 64 channels feed a sum pool and a two-layer classifier. The default configuration aims for 1,500 graphs per class, split 70/15/15, with a warm-up and cosine schedule, gradient clipping and early stopping.",
        ],
        code: `conv1  RGCNConv(8, 64, relations=2)
conv2  RGCNConv(64, 64, relations=2)
conv3  RGCNConv(64, 64, relations=2)
pool   global_add_pool
head   Linear(64, 32) > ReLU > Dropout > Linear(32, 1)`,
      },
      {
        title: "Combining the two",
        text: [
          "A cycle in the wait-for graph is a deadlock with high confidence, whatever the network says. If the state is unsafe and the network agrees, confidence is medium. If the state is safe and the network agrees, it is safe with high confidence. Anything else is reported as uncertain.",
        ],
      },
    ],
    start: {
      code: `git clone https://github.com/rishitkam/DeadlockPredictionUsingGNN.git
cd DeadlockPredictionUsingGNN
pip install -r requirements.txt
python -m pytest tests/
python train.py
python evaluate.py
streamlit run demo.py`,
    },
    layout: [
      ["deadlock_gnn/algorithms", "Banker’s algorithm and wait-for graph"],
      ["deadlock_gnn/data", "Graph generator and converter"],
      ["deadlock_gnn/models", "RGCN, GraphSAGE and the hybrid"],
      ["deadlock_gnn/explain", "Shapley values and subgraph explanations"],
      ["config.yaml", "Training and data settings"],
    ],
    limits: [
      "One input feature marks nodes that lie on a cycle, which is closely tied to the label. The network’s accuracy alone therefore says little, and removing that feature is the next experiment.",
      "The graphs are synthetic. No traces from a real operating system are used.",
    ],
  },

  synapse: {
    badges: [
      { icon: "python", label: "Python", value: "3.10+" },
      { icon: "flask", label: "Flask", value: "3" },
      { icon: "sqlite", label: "SQLite" },
      { icon: "react", label: "React", value: "18" },
      { icon: "d3", label: "D3.js", value: "7" },
      { icon: "tailwindcss", label: "Tailwind CSS" },
      { icon: "meta", label: "Llama 3.1", value: "8B" },
      { label: "Groq", color: "#c93f24" },
    ],
    overview: [
      "Synapse organises personal notes as a knowledge graph. Each note becomes a node in a graph, and a language model finds the concepts in it, writes a summary and links it to related notes. The collection can then be explored as a map or questioned in a chat.",
      "The model’s output is validated before it is stored. Links are saved only when they point to a note that exists and are strong enough to matter.",
    ],
    features: [
      ["One-click analysis", "A summary, three to eight concepts with categories, and links to other notes."],
      ["Links with reasons", "Every connection stores a sentence explaining it and a strength between 0 and 1."],
      ["Force-directed map", "Built with D3. Drag, zoom and follow connections between notes."],
      ["Chat with your notes", "Answers are grounded in the notes, cite their titles and stream as they are written."],
      ["Fresh analysis", "Editing a note marks it for analysis again."],
      ["Portable storage", "SQLAlchemy over SQLite, with one setting to move to another database."],
    ],
    flow: {
      stages: [
        [["Note", "Saved through a REST API"]],
        [["Analysis", "Llama 3.1 8B with a JSON schema"]],
        [["Validation", "Known IDs, strength of 0.45 or more"]],
        [["Graph store", "Notes, concepts, links"]],
        [
          ["Map", "D3 force simulation"],
          ["Chat", "Streamed over SSE"],
        ],
      ],
    },
    internals: [
      {
        title: "Keeping the graph useful",
        text: [
          "A graph where everything is connected says nothing. The model sees the title, summary and concepts of every other note, and links weaker than 0.45 are discarded in code. IDs that do not belong to a real note are dropped too.",
        ],
        code: `if tid in valid_note_ids and link["strength"] >= 0.45:
    save(source, tid, link["relationship"], link["strength"])`,
      },
      {
        title: "Full context instead of a vector store",
        text: [
          "Chat puts every note into the prompt, cut to 800 characters each, with its summary and concepts. For a small personal collection this is simpler than an embedding index and cannot miss a note in retrieval. A larger collection would need vector search.",
        ],
      },
    ],
    start: {
      text: "Starts the API on port 8080. Needs a Groq API key.",
      code: `git clone https://github.com/rishitkam/Dependency-Graph-Productivity-Engine.git
cd Dependency-Graph-Productivity-Engine/backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
export GROQ_API_KEY=...
python app.py`,
    },
    layout: [
      ["backend/routes/ai.py", "Analysis, validation and streaming chat"],
      ["backend/routes/notes.py", "Notes and graph data"],
      ["backend/models.py", "Notes, concepts, links and messages"],
      ["frontend", "React app"],
    ],
    limits: ["Sending every note to the model suits tens of notes. Hundreds would need retrieval first."],
  },

  "policy-analyzer": {
    badges: [
      { icon: "python", label: "Python" },
      { icon: "langgraph", label: "LangGraph" },
      { icon: "langchain", label: "LangSmith" },
      { label: "FAISS", color: "#0467df" },
      { label: "GPT-4o mini", color: "#0d7a5f" },
      { label: "Tavily", color: PURPLE },
      { icon: "pydantic", label: "Pydantic" },
      { icon: "gradio", label: "Gradio" },
      { icon: "jupyter", label: "Jupyter" },
    ],
    overview: [
      "Privacy policies are long and rarely read in full. This tool takes one as text or PDF and returns a short report: what is collected, how and why, which clauses are risky, which rights are given up, and how the company has behaved in the past.",
      "The work is divided between four specialist agents that run at the same time in a LangGraph workflow. Afterwards the reader can ask follow-up questions about the same document.",
    ],
    features: [
      ["Data Scout", "Lists the data collected, how it is collected, the purpose and the retention period."],
      ["Risk Officer", "Looks for invasive permissions, dark patterns and vague clauses, and sets a risk level."],
      ["Compliance Lawyer", "Flags possible GDPR and CCPA problems, waived rights, and steps the user can take."],
      ["Reputation Researcher", "Searches the web for the company’s privacy history."],
      ["Typed reports", "Each document agent must fill a Pydantic model, so its report has a known structure."],
      ["Follow-up chat", "Answers draw on the policy text, a web search and the conversation so far."],
    ],
    flow: {
      stages: [
        [["Policy", "Text or PDF, 2,000-character chunks"]],
        [["Retrieval", "FAISS search for key sections"]],
        [
          ["Data Scout", "What is collected"],
          ["Risk Officer", "What is risky"],
          ["Compliance Lawyer", "What is given up"],
          ["Reputation", "What happened before"],
        ],
        [["Summary", "Findings joined and rated"]],
        [["Chat", "Policy, web and history"]],
      ],
    },
    internals: [
      {
        title: "Fan-out and fan-in",
        text: [
          "The four agents share one typed state but write to different keys, so they can run in parallel without conflicts. Errors use an appending reducer: if one agent fails, the message is recorded and the other three reports still arrive.",
        ],
        code: `class PolicyAnalyzerState(TypedDict):
    data_report: Optional[DataCollectionReport]
    risk_report: Optional[RiskAssessmentReport]
    compliance_report: Optional[ComplianceReport]
    reputation_data: Dict[str, Any]
    error: Annotated[List[str], operator.add]`,
      },
      {
        title: "Which source to trust",
        text: [
          "Questions about collection, retention or rules are answered from the policy first. Questions about scandals or recent news rely on the web search. If the two disagree, the assistant is told to report both.",
        ],
      },
    ],
    start: {
      text: "Needs OpenAI and Tavily API keys. Open the advanced notebook and run every cell.",
      code: `git clone https://github.com/rishitkam/capstone-project.git
cd capstone-project/project-code
pip install -r requirements.txt jupyter
jupyter notebook capstone-code-advanced.ipynb`,
    },
    layout: [
      ["project-code/capstone-code-advanced.ipynb", "The four-agent version with chat"],
      ["project-code/capstone-code.ipynb", "The first version, a single analyser with a review step"],
    ],
    limits: ["The report helps a reader understand a policy. It is not legal advice."],
  },

  "clothing-search": {
    badges: [
      { icon: "python", label: "Python", value: "3" },
      { label: "NLTK", value: "stemmer only", color: "#0b6b8a" },
      { label: "Positional index", color: PURPLE },
      { label: "P@5", value: "1.00", color: GREEN },
    ],
    overview: [
      "A search engine over 100 clothing descriptions, written in plain Python. The only dependency is NLTK’s Porter stemmer. It supports ranked search, exact phrases, words within a set distance, and a smart mode that combines them.",
      "The project compares two approaches. A bag-of-words ranker knows which words are present, while a positional index knows how they are arranged. I wrote the positional index, phrase and proximity search, and the combined ranking.",
    ],
    features: [
      ["Ranked search", "Vector space model with lnc.ltc weighting and cosine similarity."],
      ["Exact phrases", "Positional intersection. Terms must sit at consecutive positions."],
      ["Proximity", "Queries such as cotton WITHIN/3 shirt, with the matching positions returned."],
      ["Smart search", "Cosine score with bonuses for a phrase match and for a small window."],
    ],
    flow: {
      stages: [
        [["Text pipeline", "Fold, tokenise, stop words, stem"]],
        [
          ["Inverted index", "Term frequencies"],
          ["Positional index", "Every occurrence"],
        ],
        [
          ["Cosine", "lnc.ltc"],
          ["Phrase and window", "Arrangement of terms"],
        ],
        [["Smart ranking", "Weighted sum, top 10"]],
      ],
    },
    internals: [
      {
        title: "The combined score",
        text: [
          "The smallest window containing all the query terms is found from the positional index. Adjacent words score highest, and a document that scatters them keeps only its cosine score and a small bonus.",
        ],
        code: `net(q, d) = cosine(q, d)
          + 0.50 * exact_phrase(q, d)
          + 0.30 / smallest_window(q, d)`,
      },
      {
        title: "Two queries that show why it matters",
        text: [
          "“Cotton shirt” fills a plain ranker’s top results with T-shirts, whose descriptions also contain both words. Smart search puts the five real cotton shirts first.",
          "“Festive wear” returns nothing from the plain ranker, because both words appear in all 100 documents and carry no weight. The positional index still finds the ten sarees that use the exact phrase.",
        ],
      },
    ],
    tables: [
      {
        title: "Mean precision over 10 queries",
        head: ["Metric", "Plain ranking", "Smart search"],
        rows: [
          ["Precision at 5", "0.92", "1.00"],
          ["Precision at 10", "0.90", "0.90"],
          ["Precision at 5 for “cotton shirt”", "0.20", "1.00"],
        ],
        strong: 2,
        note: "A result counts as relevant when its product category matches the garment in the query.",
      },
    ],
    start: {
      code: `git clone https://github.com/Information-Retrieveal/Clothing-Search-Engine.git
cd Clothing-Search-Engine
pip install nltk
python src/app.py`,
    },
    layout: [
      ["src/positional_index.py", "Positions of every term"],
      ["src/phrase_search.py", "Phrase and proximity search"],
      ["src/smart_search.py", "The combined ranking"],
      ["src/vsm.py", "Vector space ranking"],
      ["tests", "Ranking, positional and smart search tests"],
    ],
  },
};
