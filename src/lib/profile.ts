export const profile = {
  name: "Yash Barapatre",
  initials: "YB",
  role: "Backend Engineer · GenAI Builder",
  roles: [
    "Backend Engineer",
    "Agentic Systems Builder",
    "RAG & LLM Developer",
    "Distributed Systems Engineer",
  ],
  location: "San Jose, CA",
  yearsOfExperience: 5,
  tagline:
    "Backend engineer with 4+ years shipping production microservices, plus hands-on builder experience with LLM-powered agentic systems and RAG on Google Cloud.",
  about: [
    "I'm a backend engineer at eBay, where I've spent the last ~5 years building the systems behind some of the world's most active marketplace flows — including a dynamic buyer-fee model that drove a 1% net market-share lift in the UK and a mechanism that cut unpaid items by up to 97% on agreed-offer transactions.",
    "Outside of the marketplace, I build LLM-powered agentic systems and RAG pipelines on Google Cloud — taking complex systems from prototype to launch. I care about reliability, clarity, and the kind of design choices that hold up at scale.",
    "I hold an MS in Computer Science (Machine Learning specialization) from Rutgers and a B.Tech in Computer Engineering from VJTI, Mumbai. Founder's mindset, builder's hands.",
  ],
  email: "yashbarapatre97@gmail.com",
  phone: "+1 (908) 720-1002",
  resumeUrl: "/resume.pdf",
  socials: {
    github: "https://github.com/yashbarapatre",
    linkedin: "https://www.linkedin.com/in/yashbarapatre/",
  },
};

export const experience = [
  {
    company: "eBay Inc.",
    role: "Software Engineer 3 (promoted from SE 2)",
    period: "Jul 2021 — Present",
    location: "San Jose, CA",
    highlights: [
      "Architected the backend transition to a dynamic buyer-fee model in the UK market — a strategic pivot that reversed a declining trend and drove a 1% net market-share lift post-launch.",
      "Built integrations across pricing, offer, and checkout microservices, designing RESTful APIs and event-driven contracts that bridged legacy data silos with high-traffic upstream flows.",
      "Developed a real-time gross-price calculator for the counteroffer flow, letting sellers instantly see the buyer's total and lifting seller offer-conversion rates.",
      "Designed a new mechanism that reduced the unpaid-item rate by up to 97% on transactions where a buyer and seller agree on an offer amount.",
      "Built observability into production services with Prometheus + Grafana dashboards, partnering with SRE on alerts and failure tracing to keep high-traffic microservices stable.",
      "Earlier as SE 2: engineered a custom HTTP mocking library and parallelized CI/CD pipelines — cutting test flakiness from ~70% to ~5% and improving release speed by 35%.",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "REST",
      "Event-Driven",
      "Kubernetes",
      "GCP",
      "Prometheus",
      "Grafana",
    ],
  },
];

export const education = [
  {
    school: "Rutgers University",
    location: "New Brunswick, NJ",
    degree: "M.S. in Computer Science",
    detail: "Machine Learning Specialization",
    period: "Sept 2019 — May 2021",
  },
  {
    school: "Veermata Jijabai Technological Institute (VJTI)",
    location: "Mumbai, India",
    degree: "B.Tech in Computer Engineering",
    detail: "",
    period: "Aug 2015 — May 2019",
  },
];

export const skills = {
  Languages: ["Python", "Java", "TypeScript", "JavaScript", "SQL"],
  "AI / GenAI": [
    "LLM Application Dev",
    "Agentic Pipelines",
    "RAG",
    "Text-to-SQL",
    "Prompt Engineering",
    "Anthropic Claude",
    "OpenAI",
    "Snowflake Cortex",
    "Vertex AI",
  ],
  "Frameworks & DBs": [
    "FastAPI",
    "Spring Boot",
    "Node.js",
    "Next.js",
    "React.js",
    "PostgreSQL",
    "MySQL",
    "Snowflake",
  ],
  "Cloud & Tools": [
    "GCP (Cloud Run, Secret Manager)",
    "Docker",
    "Kubernetes",
    "Jenkins",
    "Maven",
    "Git",
    "Claude Code",
  ],
  Architecture: [
    "Microservices",
    "Distributed Systems",
    "System Design",
    "RESTful APIs",
    "Event-Driven Architecture",
    "CI/CD",
  ],
};

export const projects = [
  {
    title: "Census Chat",
    description:
      "Data-grounded AI chat agent. FastAPI backend that proxies natural-language queries through Snowflake Cortex to generate and execute SQL, with a Next.js frontend. Deployed on Cloud Run.",
    stack: ["FastAPI", "Snowflake Cortex", "Next.js", "GCP Cloud Run"],
    period: "2026",
    href: "https://census-chat-fe-81078424665.us-west2.run.app/",
    repo: "https://github.com/yashbarapatre/census-chat",
    accent: "from-indigo-500/40 to-fuchsia-500/30",
  },
  {
    title: "Text Classification with LSTMs",
    description:
      "Bi-directional LSTM model classifying BBC News articles into 5 categories. GloVe word embeddings, tokenization, and padded sequences feed an embedding → BiLSTM → softmax pipeline. Achieved 95% validation accuracy.",
    stack: ["Python", "Keras", "BiLSTM", "GloVe"],
    period: "2019",
    href: "",
    repo: "https://github.com/yashbarapatre/Text-classification",
    accent: "from-emerald-500/40 to-cyan-500/30",
  },
  {
    title: "P300 Speller — Brain-Computer Interface",
    description:
      "Real-time BCI for communicating with subjects suffering from neurological disorders. Captured EEG signals from the occipital lobe while a flashing 6×6 character grid appeared in a Tkinter GUI; trained an ANN to predict the subject's intended character one at a time.",
    stack: ["Python", "Keras", "Tkinter", "EEG"],
    period: "Sept 2018 — May 2019",
    href: "",
    repo: "https://github.com/yashbarapatre",
    accent: "from-amber-500/40 to-rose-500/30",
  },
  {
    title: "AI Maze Runner",
    description:
      "Comparative implementation of 5 search and AI algorithms for solving maze-running problems, exploring trade-offs between completeness, optimality, and runtime.",
    stack: ["Python", "AI Search", "Algorithms"],
    period: "2019",
    href: "",
    repo: "https://github.com/yashbarapatre/AIMazeRunner",
    accent: "from-sky-500/40 to-indigo-500/30",
  },
  {
    title: "Real-time Chat Application",
    description:
      "Room-based real-time chat on a client-server architecture. Socket.io for broadcasting and event handling between server and clients, with MongoDB-backed persistence for messages and rooms.",
    stack: ["Node.js", "Socket.io", "Express", "MongoDB"],
    period: "May 2020 — Jun 2020",
    href: "",
    repo: "https://github.com/yashbarapatre",
    accent: "from-fuchsia-500/40 to-pink-500/30",
  },
];
