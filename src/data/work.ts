export type Link = { label: string; href: string };
export type Bar = { label: string; value: number; ours?: boolean };

export type Work = {
  slug: string;
  kind: "research" | "project";
  name: string;
  year: string;
  /** One sentence: what it is. */
  line: string;
  /** The strongest fact about it, for lists. */
  boast: string;
  /** Research pages only. Projects are written up in details.ts. */
  body?: string[];
  results?: [string, string][];
  bars?: { title: string; unit: string; items: Bar[]; note?: string };
  images?: { src: string; alt: string; w: number; h: number }[];
  /** A recording, shown first on the page in place of the first image. */
  video?: { src: string; poster: string; w: number; h: number; label: string; note: string };
  built?: string;
  team?: string;
  status?: string;
  journey?: { when: string; title: string; text: string }[];
  next?: string[];
  links: Link[];
};

/** Biggest first. Lists, the canvas and previous/next follow this order. */
export const work: Work[] = [
  {
    slug: "foa",
    kind: "research",
    name: "Fleet-Orthogonal Adaptation",
    year: "2026",
    line: "Protects adaptive intrusion detection systems from data poisoning attacks.",
    boast: "4× fewer compromises than the next best",
    body: [
      "An intrusion detector on a home or office network has to keep learning, because normal traffic changes over time. That learning is also its weak point. A patient attacker can shift the traffic a little at a time until the detector accepts an attack as normal. Detectors that stop learning when something looks suspicious have the opposite problem: an attacker can trip them on purpose and leave them frozen.",
      "FOA runs on the gateway, which already sees the traffic of every device. It uses the other devices as a second witness. If devices from other vendors see the same change, the change is applied. Whatever is specific to one device passes through a budget tied to a slowly moving reference. Over any window of time, an attacker can move a detector only by a fixed distance plus a fixed rate, however old the device is.",
      "We tested it on the N-BaIoT dataset with real Mirai and BASHLITE traffic, on 40 weeks of real network drift from CESNET, and on an ESP32 gateway serving five boards. The devices themselves run nothing new.",
      "It has limits. A device that carries most of its own malicious traffic still compromises FOA in 36% of runs. A method with a perfect human labeller does better, especially on infected devices, but needs about 4,000 labels per run.",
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
        title: "The research gap",
        text: "We reviewed 28 papers on intrusion detection for small IoT devices. They pointed to one gap: a detector that keeps learning can be trained by an attacker to accept an attack as normal.",
      },
      {
        when: "September 2026",
        title: "Threat-Orthogonal Adaptation",
        text: "Our first method, Threat-Orthogonal Adaptation, refused to learn in the direction of a known attack. It was secure, but it had to know the attack in advance, which a real device never does. A version without that knowledge failed when the attack hid inside normal change.",
      },
      {
        when: "October 2026",
        title: "Fleet-Orthogonal Adaptation",
        text: "The solution was to use the rest of the fleet as evidence. A change seen by several devices is learned, and a change seen by only one is limited by a budget. We developed this into Fleet-Orthogonal Adaptation, with a simulator, proofs and a first paper.",
      },
      {
        when: "November 2026",
        title: "Hardware testing",
        text: "On three ESP8266 boards, with no attacker present, the detectors narrowed their model of normal traffic until almost everything raised an alarm, a fault that thousands of simulated runs had not shown. We reproduced the fault in simulation and added a lower bound on that model.",
      },
      {
        when: "December 2026",
        title: "Second version",
        text: "In the first version, a device with a long quiet period accumulated budget that an attacker could use. The second version ties the budget to a slowly moving reference, so it cannot accumulate. We moved the method to an ESP32 gateway, ran it with five boards, and compared it with defences published in 2024.",
      },
    ],
    next: [
      "FOA is in active development. The next steps are longer runs on devices that have been learning for a long time, evidence shared between gateways, and faster recovery after a sudden change across the whole network.",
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
    line: "Reinforcement learning to allocate mobile network resources along a drone’s route.",
    boast: "Approved undergraduate research",
    body: [
      "Drones place unusual demands on a mobile network. From the air they can see many base stations at once, so they pick up interference from all of them and are handed from one cell to the next as they move. The network usually reacts after the signal has already dropped.",
      "Most drones fly a route that is planned in advance. This project measures how much that knowledge improves the network. If the network knows the path, it can set aside radio resources in the next cell before the drone gets there.",
      "The plan is to train a reinforcement learning agent that takes the upcoming flight path into account when it allocates radio resources. It is designed for O-RAN, the open radio access network architecture, where control software like this can be added to the network. We will then compare it with allocation that does not know the path.",
      "The project was approved in October 2026 under Shiv Nadar University’s Opportunities for Undergraduate Research scheme. The work is under way and there are no results to report yet.",
    ],
    team: "With Shankar Ghosh, Shiv Nadar University",
    links: [],
  },
  {
    slug: "invoice-ai",
    kind: "project",
    name: "Invoice AI",
    year: "2026",
    line: "Reads confidential GST invoices with small language models that run on-site.",
    boast: "Deployed, with 95.0% accuracy",
    bars: {
      title: "Field accuracy on the same benchmark",
      unit: "%",
      items: [
        { label: "Local models, Azure for scans", value: 95.0, ours: true },
        { label: "Local models only", value: 90.5, ours: true },
        { label: "Azure and rules only", value: 81.4 },
        { label: "First version", value: 27.7 },
      ],
      note: "Measured on a fixed benchmark set, separately from the invoices processed in use. Azure is Azure Document Intelligence, Microsoft’s paid document service. The final pipeline calls it only for scans that the earlier steps cannot settle.",
    },
    team: "Shiv Nadar Foundation (HCL Group). The code is private.",
    links: [],
  },
  {
    slug: "graphite",
    kind: "project",
    name: "Graphite",
    year: "2026",
    line: "Investigates bank fraud with a graph-trained model and an AI agent.",
    boast: "AUC 0.946 on 100,420 unseen transactions",
    bars: {
      title: "Accuracy on the same 100 unseen alerts",
      unit: "%",
      items: [
        { label: "Graphite 2", value: 87, ours: true },
        { label: "Always say legitimate", value: 75 },
        { label: "Graph memory, no model", value: 72 },
        { label: "First version", value: 58 },
      ],
      note: "Drawn at random from October alerts, a month the model had never seen. 25 were fraud and 75 were not.",
    },
    images: [{ src: "/img/graphite.webp", alt: "A closed case in Graphite’s first interface, with the evidence graph and the verdict", w: 1600, h: 900 }],
    links: [{ label: "Code", href: "https://github.com/rishitkam/graphite" }],
  },
  {
    slug: "smart-grid",
    kind: "project",
    name: "Power Grid Manager",
    year: "2026",
    line: "Plans power cuts that India’s transmission network can survive.",
    boast: "Unsafe failures down from 26.8 to 4.9 a day",
    bars: {
      title: "Unsafe single failures per day, average over 60 recorded days",
      unit: "",
      items: [
        { label: "Even cuts", value: 26.8 },
        { label: "Strongest-grid plan", value: 4.9, ours: true },
      ],
      note: "Lower is better. An unsafe failure is one line or transformer whose loss would push another past 120% of its rating. Both plans cut the same number of megawatts, and the second also moves generation between plants.",
    },
    images: [
      { src: "/img/grid-console.webp", alt: "The console, with line loading across India and four plans to compare", w: 1280, h: 800 },
      { src: "/img/grid-evidence.webp", alt: "The evidence page, with unsafe failures for each tested day", w: 1280, h: 800 },
    ],
    team: "Began as a team hackathon project. I rebuilt it on real grid data.",
    links: [{ label: "Code", href: "https://github.com/rishitkam/smart-grid-system" }],
  },
  {
    slug: "cyclops",
    kind: "project",
    name: "Cyclops",
    year: "2026",
    line: "Finds cyberattacks while seeing only one side of the traffic.",
    boast: "Rebuilt 438.1 of 439.3 GB of hidden traffic",
    bars: {
      title: "Hidden traffic over 13 recorded days at a university, in GB",
      unit: "",
      items: [
        { label: "Really sent", value: 439.3 },
        { label: "Worked out", value: 438.1, ours: true },
      ],
      note: "Each side of every conversation was hidden in turn and estimated from the other. Errors in both directions partly cancel in a total, so the stricter measure is per connection: half were right to within 0.1%, and 91% to within 10%.",
    },
    images: [
      { src: "/img/cyclops-cover.webp", alt: "Half of a real capture is hidden, rebuilt, and compared with what was really sent", w: 2000, h: 1250 },
      { src: "/img/cyclops-watch.webp", alt: "The console with one alert, a ranking of machines to check first, and a list of what it could not see", w: 2000, h: 1250 },
      { src: "/img/cyclops-results.webp", alt: "The field results page of the console", w: 2000, h: 1250 },
    ],
    team: "Team project. I built the detection engine.",
    links: [{ label: "Code", href: "https://github.com/rishitkam/CYCLOPS" }],
  },
  {
    slug: "project-register",
    kind: "project",
    name: "Project Register",
    year: "2026",
    line: "Project and budget management with on-premise AI for purchase orders.",
    boast: "128 of 135 unseen fields right, no cloud",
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
    links: [{ label: "Code", href: "https://github.com/rishitkam/Self-Hosted-Project-Register-Local-PO-AI" }],
  },
  {
    slug: "phonesense",
    kind: "project",
    name: "PhoneSense",
    year: "2026",
    line: "Product search with reviewer trust modelling against fake reviews.",
    boast: "575,816 reviews, 663 passing tests",
    results: [
      ["Phones", "7,166"],
      ["Reviews", "575,816"],
      ["Best nDCG@10, keyword search with filters", "0.693"],
    ],
    team: "With Dhrithi Shashibushan and Palleti Viraja",
    links: [{ label: "Code", href: "https://github.com/Dhrithi-sh/PhoneSense" }],
  },
  {
    slug: "linden",
    kind: "project",
    name: "Linden",
    year: "2026",
    line: "A voice agent that books clinic appointments on a live call.",
    boast: "Replies in 1.5 to 2 seconds",
    results: [
      ["Time to respond", "1.5 to 2 s"],
      ["Speech to text", "about 0.5 s"],
      ["First word from the model", "0.7 to 1 s"],
      ["Text to speech", "about 0.2 s"],
    ],
    video: {
      src: "/video/linden-call.mp4",
      poster: "/video/linden-call.webp",
      w: 1280,
      h: 720,
      label: "A live call with Linden: booking an appointment, then cancelling it",
      note: "A real call, 3 minutes with sound.",
    },
    images: [
      { src: "/img/linden.webp", alt: "Linden clinic dashboard with doctors, open slots and appointments", w: 1600, h: 900 },
      { src: "/img/linden-call.webp", alt: "A booking arriving on the dashboard during a call", w: 1600, h: 900 },
    ],
    links: [{ label: "Code", href: "https://github.com/rishitkam/lindenclinic-voiceagent" }],
  },
  {
    slug: "dhvani",
    kind: "project",
    name: "Dhvani",
    year: "2026",
    line: "Hindi news search that understands Hindi, Hinglish and English.",
    boast: "Learning to rank, MAP 0.69 to 0.81",
    results: [
      ["Articles", "5,000"],
      ["Precision at 10 with BM25", "0.677"],
      ["English queries, before and after learned translation", "0.49 to 0.58"],
      ["MAP, before and after learning to rank", "0.69 to 0.81"],
    ],
    team: "With Dhrithi Shashibushan, Palleti Viraja and Riya",
    links: [{ label: "Code", href: "https://github.com/InformationRetrieval-Mid/Dhvani-lingual" }],
  },
  {
    slug: "alma",
    kind: "project",
    name: "Alma",
    year: "2026",
    line: "Plans study paths with a prerequisite graph and an optimiser.",
    boast: "0 ordering mistakes in 54 plans",
    results: [
      ["Courses", "1,214"],
      ["Prerequisite violations across 54 test cases", "0"],
      ["Study time against the theoretical best, median", "1.25×"],
    ],
    team: "Team project",
    links: [{ label: "Code", href: "https://github.com/rishitkam/Learning-Path-FInder" }],
  },
  {
    slug: "enterprise-rag",
    kind: "project",
    name: "Enterprise RAG",
    year: "2026",
    line: "Company document search with access permissions enforced in retrieval.",
    boast: "Access control inside retrieval",
    team: "Shiv Nadar Foundation (HCL Group). The code is private.",
    links: [],
  },
  {
    slug: "shl-recommender",
    kind: "project",
    name: "SHL Recommender",
    year: "2026",
    line: "Recommends hiring assessments through a conversation with the recruiter.",
    boast: "Searches 377 real assessments",
    results: [["Assessments in the catalogue", "377"]],
    links: [{ label: "Code", href: "https://github.com/rishitkam/shl-rishit" }],
  },
  {
    slug: "deadlock-gnn",
    kind: "project",
    name: "Deadlock GNN",
    year: "2026",
    line: "Detects operating system deadlocks with a graph neural network.",
    boast: "Relational GNN with exact checks",
    links: [{ label: "Code", href: "https://github.com/rishitkam/DeadlockPredictionUsingGNN" }],
  },
  {
    slug: "synapse",
    kind: "project",
    name: "Synapse",
    year: "2026",
    line: "Builds a searchable knowledge graph from personal notes.",
    boast: "Knowledge graph built by an LLM",
    links: [{ label: "Code", href: "https://github.com/rishitkam/Dependency-Graph-Productivity-Engine" }],
  },
  {
    slug: "policy-analyzer",
    kind: "project",
    name: "Policy Analyzer",
    year: "2025",
    line: "Analyses privacy policies for risk and compliance with four AI agents.",
    boast: "Risk, compliance and reputation in parallel",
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
    line: "A clothing search engine written from scratch in Python.",
    boast: "Precision at 5 from 0.92 to 1.00",
    team: "With Palleti Viraja",
    links: [{ label: "Code", href: "https://github.com/Information-Retrieveal/Clothing-Search-Engine" }],
  },
];

export const hrefFor = (w: Work) => `/${w.kind === "research" ? "research" : "projects"}/${w.slug}`;
export const bySlug = (slug: string) => work.find((w) => w.slug === slug);

export const me = {
  name: "Rishit Kamboj",
  title: "I research AI and ship it.",
  email: "kambojrishit@gmail.com",
  github: "https://github.com/rishitkam",
  linkedin: "https://www.linkedin.com/in/rishit-k-a89327270/",
};
