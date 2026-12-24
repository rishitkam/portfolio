export type Link = { label: string; href: string };
export type Bar = { label: string; value: number; ours?: boolean };

export type Work = {
  slug: string;
  kind: "research" | "project";
  name: string;
  year: string;
  /** One sentence: what it is. */
  line: string;
  body: string[];
  results?: [string, string][];
  bars?: { title: string; unit: string; items: Bar[] };
  images?: { src: string; alt: string; w: number; h: number }[];
  built?: string;
  team?: string;
  status?: string;
  journey?: { when: string; title: string; text: string }[];
  next?: string[];
  links: Link[];
};

export const work: Work[] = [
  {
    slug: "foa",
    kind: "research",
    name: "Fleet-Orthogonal Adaptation",
    year: "2026",
    line: "An update rule that lets IoT intrusion detectors keep learning without letting an attacker teach them the wrong thing.",
    body: [
      "An intrusion detector on a home or office network has to keep learning, because normal traffic changes over time. That learning is also its weak point. A patient attacker can shift the traffic a little at a time until the detector accepts an attack as normal. Detectors that stop learning when something looks suspicious have the opposite problem: an attacker can trip them on purpose and leave them frozen.",
      "FOA runs on the gateway, which already sees the traffic of every device. It uses the other devices as a second witness. If devices from other vendors see the same change, the change is applied. Whatever is specific to one device passes through a budget tied to a slowly moving reference. Over any window of time, an attacker can move a detector only by a fixed distance plus a fixed rate, however old the device is.",
      "We tested it on the N-BaIoT dataset with real Mirai and BASHLITE traffic, on 40 weeks of real network drift from CESNET, and on an ESP32 gateway serving five boards. The devices themselves run nothing new.",
      "It has limits. A device that carries most of its own malicious traffic still beats FOA in 36% of runs. A method with a perfect human labeller does better, especially on infected devices, but needs about 4,000 labels per run.",
    ],
    bars: {
      title: "Attacked runs where the detector was compromised, under strong drift",
      unit: "%",
      items: [
        { label: "FOA", value: 1.9, ours: true },
        { label: "Adaptive NAD", value: 8.3 },
        { label: "BALANCE", value: 18.2 },
        { label: "Mateen", value: 27.9 },
        { label: "WARDEN", value: 36.1 },
        { label: "MedBN", value: 38.8 },
        { label: "RTTAD", value: 43.1 },
      ],
    },
    results: [
      ["False alarms in the same runs", "0.8%"],
      ["Compromised when a botnet holds all 8 peers", "0%"],
      ["Cost on the ESP32 gateway, per device per 10 s cycle", "1.4 to 1.6 ms"],
      ["Labels needed", "None"],
    ],
    status: "In active development",
    journey: [
      {
        when: "September 2026",
        title: "The question",
        text: "We started with a topic, intrusion detection on small IoT devices, and read 28 papers. They pointed to one gap: a detector that keeps learning can be taught that an attack is normal.",
      },
      {
        when: "September 2026",
        title: "First attempt",
        text: "Our first method, Threat-Orthogonal Adaptation, refused to learn in the direction of a known attack. It was safe, but it had to know the attack in advance, which a real device never does. A version without that knowledge failed when the attack hid inside normal change.",
      },
      {
        when: "October 2026",
        title: "Asking the neighbours",
        text: "The idea that worked was a second witness. If other devices see the same change, learn it. If only one does, ration it. That became Fleet-Orthogonal Adaptation, with a simulator, proofs and a first paper.",
      },
      {
        when: "November 2026",
        title: "Real boards broke it",
        text: "On three ESP8266 boards, with no attacker present, the detectors shrank their idea of normal until almost everything raised an alarm. Thousands of simulated runs had missed it. We reproduced the fault in simulation and added a floor that normal can never shrink below.",
      },
      {
        when: "December 2026",
        title: "Version two",
        text: "In the first version, a device that had been quiet for a long time built up room for an attacker to use. Version two ties that room to a slowly moving reference, so it never builds up. We moved the method to an ESP32 gateway, ran it with five boards, and compared it with defences published in 2024.",
      },
    ],
    next: [
      "We are taking FOA forward, and it is still under development. Next come longer runs on devices that have been learning for a long time, gateways that share what they see with each other, and faster recovery after a sudden change across the whole network.",
    ],
    built: "Python, C, ESP32, ESP8266",
    team: "With Farhan Naik, supervised by Dr. Karnish Nasrin Ahmed Tapadar, Shiv Nadar University",
    links: [
      {
        label: "Paper",
        href: "https://github.com/IOT-snu/foa-fleet-orthogonal-adaptation/blob/main/report/G04_FOA_Report.pdf",
      },
      { label: "Code", href: "https://github.com/IOT-snu/foa-fleet-orthogonal-adaptation" },
      { label: "Working repository", href: "https://github.com/IOT-snu/brainstorming" },
    ],
  },
  {
    slug: "uav-oran",
    kind: "research",
    name: "Flight-path-aware radio for drones",
    year: "2026",
    line: "If the network already knows where a drone is going to fly, can it keep the connection better?",
    body: [
      "A drone on a mobile network is a difficult user. From the air it can see many base stations at once, so it picks up interference from all of them and is handed from one cell to the next as it moves. The network usually reacts after the signal has already dropped.",
      "Most drones fly a route that is planned in advance. We want to find out how much that knowledge is worth. If the network knows the path, it can set aside radio resources in the next cell before the drone gets there.",
      "The plan is to train a reinforcement learning agent that takes the upcoming flight path into account when it decides how to share out radio resources. It is designed for O-RAN, the open radio access network architecture, where control software like this can be added to the network. We will then compare it with allocation that does not know the path.",
      "The project was approved in October 2026 under Shiv Nadar University’s Opportunities for Undergraduate Research scheme. The work is under way and there are no results to report yet.",
    ],
    team: "With Shankar Ghosh, Shiv Nadar University",
    links: [],
  },
  {
    slug: "project-register",
    kind: "project",
    name: "Project Register",
    year: "2026",
    line: "Projects, budgets, invoices and purchase orders in one place, with an AI reader that never leaves the company network.",
    body: [
      "A consulting company typically keeps its projects in an old CRM and a set of Excel lists, and types in every purchase order by hand from a PDF. This app replaces that. It assigns project numbers, splits budgets across years, flags late invoices, and reads purchase orders with a small language model on the company’s own computer.",
      "The model only copies values. Code checks each one against the PDF and a person confirms the order before it is saved. Six separate layers protect against prompt injection. One of them draws the page and removes any text a person could not see, which stops instructions hidden in white text.",
      "I built it for the GIZ AI Innovation Challenge 2027. The companies and amounts in the screenshots are invented.",
    ],
    results: [
      ["Fields read correctly on 15 unseen orders", "128 of 135"],
      ["Model", "4B, on a laptop"],
      ["Automated tests", "481"],
      ["Interface", "English and German"],
    ],
    images: [
      { src: "/img/register.webp", alt: "Project Register overview with overdue invoices and yearly budgets", w: 1600, h: 941 },
      { src: "/img/register-read.webp", alt: "A purchase order next to the values the model read from it", w: 1600, h: 1058 },
    ],
    built: "Python, FastAPI, SQLite, Ollama, Qwen3, Docker",
    links: [{ label: "Code", href: "https://github.com/rishitkam/Self-Hosted-Project-Register-Local-PO-AI" }],
  },
  {
    slug: "linden",
    kind: "project",
    name: "Linden",
    year: "2026",
    line: "A voice receptionist for a doctor’s clinic. Call it, ask for a doctor, and book or cancel an appointment.",
    body: [
      "You call from the browser and talk to Asha. She checks the schedule, reads your phone number back to you, and books or cancels once you confirm. The clinic’s dashboard updates while the call is still going.",
      "The voice runs on ElevenLabs for both speech to text and text to speech, with Pipecat handling the conversation. In an early live call the language model miscounted the digits of a phone number, so I moved the counting into code. The same goes for confirming the number and preventing double bookings.",
    ],
    results: [
      ["Time to respond", "1.5 to 2 s"],
      ["Speech to text", "about 0.5 s"],
      ["First word from the model", "0.7 to 1 s"],
      ["Text to speech", "about 0.2 s"],
    ],
    images: [
      { src: "/img/linden.webp", alt: "Linden clinic dashboard with doctors, open slots and appointments", w: 1600, h: 900 },
      { src: "/img/linden-call.webp", alt: "A booking arriving on the dashboard during a call", w: 1600, h: 900 },
    ],
    built: "Python, Pipecat, WebRTC, ElevenLabs, GPT-4.1 mini, FastAPI, SQLite, React, TypeScript",
    links: [{ label: "Code", href: "https://github.com/rishitkam/lindenclinic-voiceagent" }],
  },
  {
    slug: "phonesense",
    kind: "project",
    name: "PhoneSense",
    year: "2026",
    line: "A smartphone search engine that asks whether reviewer trust can hold up against fake reviews.",
    body: [
      "Type something like “phone under $300 with good battery and 5G” and get a ranked list. It covers 7,166 phones and 575,816 reviews, and combines keyword search, neural search and graph ranking.",
      "I built the graph and trust side: PageRank over phones that share reviewers, a model of how reliable each reviewer is, and a simulator that attacks the rankings with fake reviews. Trust helped against small attacks. When fake bad reviews equal to 5% of a phone’s real ones were added, 91% of the targeted phones kept a better rank than with a plain average. Against large attacks, or attackers who first behave well to earn trust, the advantage went away.",
    ],
    results: [
      ["Phones", "7,166"],
      ["Reviews", "575,816"],
      ["Best nDCG@10, keyword search with filters", "0.693"],
    ],
    built: "Python, BM25, dense retrieval, PageRank, Streamlit",
    team: "With Dhrithi Shashibushan and Palleti Viraja",
    links: [{ label: "Code", href: "https://github.com/Dhrithi-sh/PhoneSense" }],
  },
  {
    slug: "dhvani",
    kind: "project",
    name: "Dhvani",
    year: "2026",
    line: "A search engine for Hindi news that works in Hindi, Hinglish or English, however you spell it.",
    body: [
      "One person types भूकंप के झटके, another types bhukamp ke jhatke, and a third types earthquake tremors. They want the same articles, and most search engines treat them as three different searches. Dhvani, Hindi for sound, matches words by how they sound and translates English with a dictionary it learned from its own news corpus.",
      "We crawled the 5,000 articles ourselves from five national newspapers and labelled 1,245 results by hand to measure it. I worked on ranking, translation, evaluation and the app.",
    ],
    results: [
      ["Articles", "5,000"],
      ["Precision at 10 with BM25", "0.677"],
      ["English queries, before and after learned translation", "0.49 to 0.58"],
      ["MAP, before and after learning to rank", "0.69 to 0.81"],
    ],
    built: "Python, BM25, e5 embeddings, learning to rank, Streamlit",
    team: "With Dhrithi Shashibushan, Palleti Viraja and Riya",
    links: [{ label: "Code", href: "https://github.com/InformationRetrieval-Mid/Dhvani-lingual" }],
  },
  {
    slug: "orderknot",
    kind: "project",
    name: "OrderKnot",
    year: "2026",
    line: "Students on campus combine their delivery orders to reach the free-delivery minimum together.",
    body: [
      "You post what is in your cart and how much more you need. OrderKnot finds someone whose order fits yours, on Blinkit, Zomato or Swiggy, so neither of you pays for filler items.",
      "Orders appear live, expire on their own, and only show contact details once someone joins. Sign-in is limited to university accounts, and the database enforces that as well as the interface.",
    ],
    images: [{ src: "/img/orderknot.webp", alt: "OrderKnot, split the delivery on campus", w: 1200, h: 630 }],
    built: "JavaScript, Firebase, Firestore, installable web app",
    links: [
      { label: "Open the app", href: "https://orderknot-snu.web.app/" },
      { label: "Code", href: "https://github.com/rishitkam/orderup-snu" },
    ],
  },
  {
    slug: "graphite",
    kind: "project",
    name: "Graphite",
    year: "2026",
    line: "An agent that investigates bank fraud by following connections in a graph.",
    body: [
      "Graphite takes an alert, explores the cards, devices and past cases around it, and proposes what the bank should do. A fixed set of policy rules makes the final decision, so nothing written inside a transaction can talk the model into moving money.",
      "I spent much of the work on testing it fairly. The obvious way to evaluate this data leaks the answer in several places, and I closed each one. With the leaks closed, searching past case notes scored below chance, while the agent reached 75.6%. The strongest result came from graph memory with no language model at all, at 85.7%.",
    ],
    bars: {
      title: "Accuracy on 168 held-out cases",
      unit: "%",
      items: [
        { label: "Graph memory, no model", value: 85.7 },
        { label: "Graphite agent", value: 75.6, ours: true },
        { label: "GraphRAG", value: 73.8 },
        { label: "Plain RAG", value: 44.0 },
      ],
    },
    images: [{ src: "/img/graphite.webp", alt: "A closed Graphite case with the evidence graph and the verdict", w: 1600, h: 900 }],
    built: "Python, TigerGraph, GSQL, gpt-oss-120b, FastAPI",
    links: [{ label: "Code", href: "https://github.com/rishitkam/graphite" }],
  },
  {
    slug: "cyclops",
    kind: "project",
    name: "Cyclops",
    year: "2026",
    line: "Network threat detection for places where you can only see one side of the conversation.",
    body: [
      "Some critical networks are monitored through a data diode, hardware that copies traffic one way and allows nothing back. Most detectors quietly assume they can see both directions. Cyclops estimates the missing half from clues in the half it can see, and says how certain it is.",
      "We built it for Smart India Hackathon 2026. It detected the threat in all eight real attack captures we tried, including a Cobalt Strike beacon.",
    ],
    results: [
      ["Real attack captures detected", "8 of 8"],
      ["Macro F1 on simulated traffic", "0.967"],
      ["False alarms on 90 benign scenarios", "0"],
      ["AUC for generated domain names", "0.970"],
    ],
    images: [{ src: "/img/cyclops.webp", alt: "Cyclops monitoring console with observed and inferred traffic", w: 1600, h: 1000 }],
    built: "Python, NumPy, FastAPI, Docker",
    team: "Team project",
    links: [{ label: "Code", href: "https://github.com/Pranav4012/-CYCLOPS" }],
  },
  {
    slug: "alma",
    kind: "project",
    name: "Alma",
    year: "2026",
    line: "Say what you want to learn and how many hours a week you have. It returns a route through real courses.",
    body: [
      "A language model asked for a study plan will invent courses and put them in the wrong order. In Alma the model only reads what you wrote and explains the result. The plan itself comes from a prerequisite graph of 91 skills and an optimiser choosing from 1,214 real courses.",
      "That makes the plan repeatable, and it cannot recommend a course that does not exist. If your deadline is not realistic, it shows you the arithmetic.",
    ],
    results: [
      ["Courses", "1,214"],
      ["Prerequisite violations across 54 test cases", "0"],
      ["Study time against the theoretical best, median", "1.25×"],
    ],
    built: "Python, FastAPI, Next.js, greedy set cover",
    team: "Team project",
    links: [{ label: "Code", href: "https://github.com/rishitkam/Learning-Path-FInder" }],
  },
  {
    slug: "invoice-ai",
    kind: "project",
    name: "Invoice AI",
    year: "2026",
    line: "Reads Indian GST invoices on local 7B models, so confidential financial data never goes to a cloud language model.",
    body: [
      "I built this during my internship at Shiv Nadar Foundation. It extracts 12 fields from each invoice. The cheap and certain methods go first: signed QR codes, the text in the PDF, and checksum rules. A local language model handles what is left, and heavier tools are used only when a field is still unresolved.",
      "Every value is checked against the document and marked as verified, unverified, rejected, absent or unavailable, so a value the document does not support is flagged. Accuracy started at 27.7% and finished at 95.0%.",
    ],
    bars: {
      title: "Field accuracy on the same 20 invoices",
      unit: "%",
      items: [
        { label: "Final pipeline", value: 95.0, ours: true },
        { label: "No cloud service at all", value: 90.5 },
        { label: "Cloud service and rules only", value: 81.4 },
        { label: "First version", value: 27.7 },
      ],
    },
    built: "Qwen 2.5 7B, Qwen 2.5-VL, Ollama, FastAPI, PyMuPDF, Azure Document Intelligence",
    team: "Shiv Nadar Foundation. The code is private.",
    links: [],
  },
  {
    slug: "enterprise-rag",
    kind: "project",
    name: "Enterprise RAG",
    year: "2026",
    line: "Search across an organisation’s documents that only returns what you are allowed to read.",
    body: [
      "The second system from my internship at Shiv Nadar Foundation. It takes in documents, indexes them, and searches by meaning. People sign in with their work account, and access by person, department and organisation is checked at the moment of retrieval.",
      "The back end was finished. It was not connected to Microsoft Teams before the internship ended, so it was never deployed.",
    ],
    built: "FastAPI, vector search, single sign-on",
    team: "Shiv Nadar Foundation. The code is private.",
    links: [],
  },
  {
    slug: "shl-recommender",
    kind: "project",
    name: "SHL Recommender",
    year: "2026",
    line: "Recruiters describe a role in conversation and get a shortlist of real assessments.",
    body: [
      "It asks a question or two when the request is vague, then recommends between one and ten tests from a catalogue of 377. Search combines meaning and keywords, and a second model reorders the results.",
      "Every recommendation is checked against the catalogue in code before it is returned, so it cannot suggest a test that does not exist.",
    ],
    results: [["Assessments in the catalogue", "377"]],
    built: "Python, FastAPI, sentence-transformers, Docker",
    links: [{ label: "Code", href: "https://github.com/rishitkam/shl-rishit" }],
  },
  {
    slug: "smart-grid",
    kind: "project",
    name: "Power Grid Manager",
    year: "2026",
    line: "When a grid runs short, it proposes three ways to cut power and asks an operator to approve the risky ones.",
    body: [
      "During a heatwave or a disaster, demand can exceed supply and someone has to decide where the power goes off. Four agents assess the grid, demand and disaster risk. An optimiser then produces three plans: the least disruption, industry first, or rotating across homes. Critical infrastructure stays on.",
      "When the risk is high, it waits for an operator to decide. Every decision is recorded, and a plan is ready in under five seconds.",
    ],
    built: "Python, FastAPI, LangGraph, OR-Tools, scikit-learn, MongoDB, React",
    team: "Team project",
    links: [{ label: "Code", href: "https://github.com/Lowkirkinuely/smart-grid-system" }],
  },
  {
    slug: "deadlock-gnn",
    kind: "project",
    name: "Deadlock GNN",
    year: "2026",
    line: "A graph neural network that recognises when processes in an operating system are stuck waiting on each other.",
    body: [
      "Processes and the resources they hold or request form a graph. The project generates these graphs, labels them with the classical algorithms, and trains a relational graph network to recognise deadlock.",
      "The network’s answer is then combined with the classical check. The code also includes a Shapley value method for estimating which processes drove a prediction.",
    ],
    built: "Python, PyTorch Geometric, Streamlit",
    links: [{ label: "Code", href: "https://github.com/rishitkam/DeadlockPredictionUsingGNN" }],
  },
  {
    slug: "synapse",
    kind: "project",
    name: "Synapse",
    year: "2026",
    line: "A second brain. Every note becomes a point in a graph, linked to the notes it relates to.",
    body: [
      "Write a note, press Analyze, and Synapse pulls out its concepts, summarises it, and finds which of your other notes it connects to. You can explore the result as a map, or ask questions and get answers drawn from everything you have written.",
      "Weak links are dropped, so the map shows real relationships and not just shared words.",
    ],
    built: "Python, Flask, SQLite, React, D3, Claude API",
    links: [{ label: "Code", href: "https://github.com/rishitkam/Dependency-Graph-Productivity-Engine" }],
  },
  {
    slug: "policy-analyzer",
    kind: "project",
    name: "Policy Analyzer",
    year: "2025",
    line: "Reads a privacy policy and tells you what you are agreeing to.",
    body: [
      "Paste in a policy or upload the PDF. Four agents work at the same time on data collection, risk, compliance and the company’s reputation, and return one short report in plain language.",
      "You can then ask follow-up questions, which it answers from the document or from a web search.",
    ],
    built: "Python, LangGraph, FAISS, Gradio",
    links: [
      { label: "Code", href: "https://github.com/rishitkam/capstone-project" },
      {
        label: "Video",
        href: "https://drive.google.com/file/d/1_RxLU6FhcVcMcVFr5-KyAi5QHV9yN6rE/view",
      },
    ],
  },
  {
    slug: "clothing-search",
    kind: "project",
    name: "Clothing Search",
    year: "2026",
    line: "A small search engine for clothes, written from scratch in Python.",
    body: [
      "It ranks 100 product descriptions by relevance and supports exact phrases and words that appear near each other. A third mode combines the two, so a search for cotton shirt puts shirts above T-shirts.",
      "I wrote the positional index, the phrase and proximity search, and the combined ranking.",
    ],
    built: "Python",
    team: "With Palleti Viraja",
    links: [{ label: "Code", href: "https://github.com/Information-Retrieveal/Clothing-Search-Engine" }],
  },
];

export const hrefFor = (w: Work) => `/${w.kind === "research" ? "research" : "projects"}/${w.slug}`;
export const bySlug = (slug: string) => work.find((w) => w.slug === slug);

export const me = {
  name: "Rishit Kamboj",
  title: "AI researcher who also builds projects",
  email: "kambojrishit@gmail.com",
  github: "https://github.com/rishitkam",
  linkedin: "https://www.linkedin.com/in/rishit-k-a89327270/",
};
