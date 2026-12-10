// Single source of truth for every piece of copy on the site.
// Edit text here and the whole portfolio (and the AI assistant's knowledge) updates.

export const profile = {
  name: 'Abdul Ghufran',
  first: 'Abdul',
  last: 'Ghufran',
  role: 'AI engineer who ships agentic systems end to end',
  location: 'Islamabad, Pakistan',
  timezone: 'Asia/Karachi',
  email: 'abdulghufran114@gmail.com',
  phone: '+92 328 142 8073',
  github: 'https://github.com/Abdul-Ghufran',
  linkedin: 'https://www.linkedin.com/in/abdul-ghufran-77b8a82a8',
  whatsapp: 'https://wa.me/923281428073',
  medium: 'https://medium.com/@abdulghufran114',
  huggingface: 'https://huggingface.co/Abdul-Ghufran',
  resume: '/Abdul-Ghufran-Resume.pdf',
  intro:
    'I design multi-agent systems, fine-tune models and wrap them in full-stack products people can actually use: from LangGraph copilots and voice-to-workflow engines to computer vision for sport.',
  roles: [
    'agentic AI systems',
    'multi-agent pipelines',
    'fine-tuned LLMs',
    'computer vision systems',
    'full-stack products',
    'workflow automations',
  ],
  about: [
    'I study Computer Science at FAST-NUCES Islamabad and graduate in 2027. Most of what I build sits where language models meet real software: agents that plan and call tools, retrieval that has to be correct, and the interfaces and backends that make it usable.',
    'I have shipped automation for paying clients, built the orchestration core of an AI workflow product, fine-tuned adapters with QLoRA, and taught a vision pipeline to follow a badminton shuttle. Before all of that I learned to program by writing games in C++ and Assembly, which is still where my obsession with performance comes from.',
  ],
  facts: [
    { k: '3', v: 'engineering roles across AI, automation and full stack' },
    { k: '60%', v: 'LLM inference cost cut at PromptoFlow' },
    { k: '7', v: 'AI systems built, from agents to computer vision' },
    { k: "'27", v: 'BS Computer Science, FAST-NUCES' },
  ],
}

export type Experience = {
  company: string
  title: string
  period: string
  place: string
  points: string[]
  stack: string[]
}

export const experience: Experience[] = [
  {
    company: 'PromptoFlow (P2F), NIC',
    title: 'Senior Full Stack AI Engineer',
    period: 'Jun 2026 – Aug 2026',
    place: 'Islamabad',
    points: [
      'Designed the agentic orchestration core of an AI workflow-automation product: autonomous follow-up and clarification loops, tool-grounded system prompts and schema-validated automatic node configuration.',
      'Cut workflow setup time by 40% while supporting 5+ concurrent client integrations.',
      'Reduced LLM inference cost by 60% with model-tier routing and prompt caching across a multi-model Groq pipeline; led planning for LoRA fine-tuning and self-hosted inference on GCP.',
    ],
    stack: ['NestJS', 'React', 'PostgreSQL', 'Redis', 'Groq', 'RAG', 'GCP'],
  },
  {
    company: 'AI GENMAT',
    title: 'Junior AI/ML Engineer Intern',
    period: 'Jul 2025 – Aug 2025',
    place: 'Remote',
    points: [
      'Built and optimized ML models end to end (preprocessing, training, evaluation) for 3+ real-world use cases.',
      'Architected and deployed multi-agent systems in 2+ production pipelines, measurably improving accuracy and output reliability.',
    ],
    stack: ['Python', 'PyTorch', 'TensorFlow', 'LangGraph', 'scikit-learn'],
  },
  {
    company: 'AI Data House (ADH)',
    title: 'Junior AI Automation & Software Engineer',
    period: 'Jun 2025 – Jul 2025',
    place: 'Islamabad',
    points: [
      'Built automation workflows for 3+ client projects in n8n and Make.com, removing an estimated 60% of manual operations work.',
      'Contributed to 2+ MERN web apps on Supabase and PostgreSQL with LLM-powered features.',
    ],
    stack: ['n8n', 'Make.com', 'MongoDB', 'Express', 'React', 'Node.js', 'Supabase'],
  },
]

export type Visual =
  | 'workflow'
  | 'agents'
  | 'clinic'
  | 'quiz'
  | 'phone-social'
  | 'phone-pill'
  | 'gym'
  | 'arcade'
  | 'badminton'
  | 'legal'
  | 'tickets'
  | 'konnect'

export type Project = {
  slug: string
  name: string
  tagline: string
  year: string
  category: 'AI systems' | 'Apps' | 'Games'
  visual: Visual
  accent: string
  summary: string
  highlights: string[]
  stack: string[]
  links: { label: string; href: string }[]
  note?: string
}

const gh = (r: string) => `https://github.com/${r}`

export const projects: Project[] = [
  {
    slug: 'badmintoniq',
    name: 'BadmintonIQ',
    tagline: 'AI opponent profiling for badminton coaches',
    year: '2026',
    category: 'AI systems',
    visual: 'badminton',
    accent: '#7CF2C9',
    summary:
      'My final year project. A coach uploads professional BWF singles matches of a recurring opponent; the system tracks both players and the shuttle, builds a tactical profile across matches, detects how their strategy shifts over time and writes a pre-match game plan with weak points and a scenario playbook.',
    highlights: [
      'YOLOv8 + ByteTrack player tracking and TrackNetV3 shuttle tracking',
      'Opponent profiles that persist and evolve across matches',
      'FastAPI + PostgreSQL backend with a background worker, React + Vite coach app',
    ],
    stack: ['Python', 'YOLOv8', 'ByteTrack', 'TrackNetV3', 'OpenCV', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Docker'],
    links: [{ label: 'Repository', href: gh('BadmintonIQ/badmintoniq') }],
    note: 'Final year project at FAST-NUCES, built with a team of three.',
  },
  {
    slug: 'promptoflow',
    name: 'PromptoFlow',
    tagline: 'Say what you want automated. Get a running workflow.',
    year: '2026',
    category: 'AI systems',
    visual: 'workflow',
    accent: '#8B93FF',
    summary:
      'An agentic orchestration layer that turns natural language and voice prompts into fully executable, n8n-style automation workflows. I built the pipeline end to end: NestJS backend, a React workflow canvas and dual-mode voice input.',
    highlights: [
      'Cost-optimized LLM routing across Groq-hosted models plus Redis caching: 60% cheaper inference at the same quality',
      'Voice input via Groq Whisper with a Web Speech API fallback',
      'Clarification loops and schema-validated node configuration; roadmap into LoRA fine-tuning and self-hosted vLLM on GCP',
    ],
    stack: ['React', 'NestJS', 'PostgreSQL', 'Redis', 'RAG', 'Groq', 'Whisper', 'TypeScript'],
    links: [],
    note: 'Commercial product, source is private.',
  },
  {
    slug: 'gigbid',
    name: 'GigBid',
    tagline: 'A multi-agent copilot for freelancers',
    year: '2026',
    category: 'AI systems',
    visual: 'agents',
    accent: '#FFB86B',
    summary:
      'GigBid finds freelance jobs, flags scams and prompt-injection traps, and drafts proposals where every claim links to real portfolio evidence. A team of LangGraph agents reads, judges and drafts; nothing reaches a client until the freelancer approves it.',
    highlights: [
      'Scout, Job Analyst, Risk Assessor and Fit Matcher agents running in parallel',
      'Writer → claim verifier → critic → compliance guard loop, with human approval that survives restarts',
      'Three custom MCP servers (one installable with uvx), Postgres checkpointing and public Langfuse traces',
    ],
    stack: ['Python', 'LangGraph', 'MCP', 'RAG', 'FastAPI', 'PostgreSQL', 'Langfuse', 'Groq', 'TypeScript', 'Docker'],
    links: [
      { label: 'Repository', href: gh('Abdul-Ghufran/gigbid') },
      { label: 'Demo video', href: 'https://youtu.be/pMQluUse11M' },
      {
        label: 'Write-up on Medium',
        href: 'https://medium.com/@abdulghufran114/better-retrieval-made-my-simulated-clients-reply-less-and-that-was-the-most-useful-bug-i-found-921cc1e0cede',
      },
    ],
  },
  {
    slug: 'qanoonarena',
    name: 'QanoonArena',
    tagline: 'A legal assistant that remembers and cites',
    year: '2026',
    category: 'AI systems',
    visual: 'legal',
    accent: '#C9A7FF',
    summary:
      'A LangGraph legal chatbot over a corpus of law documents with temporal graph memory and a runtime citation checker that drops anything it cannot ground. I fine-tuned a QLoRA adapter on Kaggle T4 GPUs and published it on Hugging Face.',
    highlights: [
      'Temporal knowledge-graph memory with read/write nodes and corrections',
      'Citation checker that normalizes references and removes ungrounded claims',
      'QLoRA SFT adapter, Phoenix tracing, regression tests in CI',
    ],
    stack: ['Python', 'LangGraph', 'QLoRA', 'PEFT', 'Hugging Face', 'Arize Phoenix', 'Kaggle GPUs'],
    links: [
      { label: 'Repository', href: gh('Abdul-Ghufran/qanoonarena-G15') },
      { label: 'Adapter on Hugging Face', href: 'https://huggingface.co/Abdul-Ghufran/qanoonarena-G15-A1' },
    ],
  },
  {
    slug: 'ai-hospital',
    name: 'AI-Hospital',
    tagline: 'A simulated clinic run by LLM agents',
    year: '2026',
    category: 'AI systems',
    visual: 'clinic',
    accent: '#FF8FA3',
    summary:
      'A re-implementation of the MedAgentSim paper: a doctor agent has to diagnose a patient agent through multi-turn conversation, ordering exams from a measurement agent, and is judged against MedQA and NEJM cases.',
    highlights: [
      'Doctor, patient, measurement and judge agents with pluggable providers (Groq, Ollama, vLLM)',
      'Triage, safety review and verified memory, switchable from config',
      'Benchmarks with 95% confidence intervals, plus a mode where you play the doctor',
    ],
    stack: ['Python', 'Multi-agent', 'Groq', 'Ollama', 'vLLM', 'Pydantic', 'pytest', 'LaTeX'],
    links: [{ label: 'Repository', href: gh('Abdul-Ghufran/AI-Hospital') }],
  },
  {
    slug: 'tickettriage',
    name: 'TicketTriage',
    tagline: 'A bounded agent for support queues',
    year: '2026',
    category: 'AI systems',
    visual: 'tickets',
    accent: '#6BD6FF',
    summary:
      'An agent that classifies, prioritizes and routes support tickets in a sandboxed database. It asks for missing information, proposes a first response and refuses actions outside its authority.',
    highlights: [
      'Typed tools with explicit authority boundaries',
      'Handles untrusted user text safely',
      'FastAPI service with an interface and OpenAPI docs, Dockerized',
    ],
    stack: ['Python', 'FastAPI', 'LLM agents', 'Docker'],
    links: [{ label: 'Repository', href: gh('Abdul-Ghufran/ticket-triage-agent') }],
  },
  {
    slug: 'quizgen',
    name: 'Quiz Generation System',
    tagline: 'Reading comprehension to MCQs, automatically',
    year: '2025',
    category: 'AI systems',
    visual: 'quiz',
    accent: '#FFE27A',
    summary:
      'An NLP pipeline on the RACE dataset that extracts key concepts from a passage, generates questions, verifies answers, writes plausible distractors and ranks hints, all behind a Streamlit quiz with live analytics.',
    highlights: [
      'Answer verification and question generation (Model A), distractor and hint generation (Model B)',
      'Logistic Regression, SVM, K-Means and Label Propagation baselines',
      'Progressive hints with a gated answer reveal',
    ],
    stack: ['Python', 'scikit-learn', 'TF-IDF', 'Transformers', 'Streamlit', 'Pandas'],
    links: [{ label: 'Repository', href: gh('Abdul-Ghufran/AI-project') }],
  },
  {
    slug: 'socially',
    name: 'Socially',
    tagline: 'An Instagram-style social app for Android',
    year: '2025',
    category: 'Apps',
    visual: 'phone-social',
    accent: '#FF7AC6',
    summary:
      'A full social network on Android: feed, stories, likes, comments, follows and push notifications, backed by a PHP REST API and Firebase Cloud Messaging.',
    highlights: ['Kotlin client with a PHP + MySQL REST backend', 'Real-time notifications with FCM', 'Built as a business-ready product, not a mock'],
    stack: ['Kotlin', 'Android', 'PHP', 'MySQL', 'Firebase', 'FCM', 'REST'],
    links: [{ label: 'Repository', href: gh('Abdul-Ghufran/Socially-Android-App') }],
  },
  {
    slug: 'pillpal',
    name: 'PillPal',
    tagline: 'Medicine reminders that actually get noticed',
    year: '2025',
    category: 'Apps',
    visual: 'phone-pill',
    accent: '#7CF2C9',
    summary:
      'An Android medicine tracker with schedules, dose reminders and prescription photos, backed by a Node.js API and a MySQL database hosted on Railway.',
    highlights: ['Kotlin app with scheduled notifications', 'Node.js + Express API with image uploads', 'MySQL on Railway'],
    stack: ['Kotlin', 'Android', 'Node.js', 'Express', 'MySQL', 'Railway', 'Firebase'],
    links: [{ label: 'Repository', href: gh('Abdul-Ghufran/PillPal') }],
  },
  {
    slug: 'gym',
    name: 'Gym & Fitness Tracker',
    tagline: 'Membership and training, on the desktop',
    year: '2026',
    category: 'Apps',
    visual: 'gym',
    accent: '#FF9F6B',
    summary:
      'A JavaFX desktop system for running a gym: memberships, plans, attendance and workout progress, designed with the full software-engineering process from requirements to UML.',
    highlights: ['JavaFX with a layered architecture', 'Membership plans, attendance and progress tracking', 'Requirements, UML and testing done by the book'],
    stack: ['Java', 'JavaFX', 'CSS', 'UML', 'Scrum'],
    links: [{ label: 'Repository', href: gh('Abdul-Ghufran/SE-JavaFX-Gym-Application') }],
  },
  {
    slug: 'fastkonnect',
    name: 'FASTKonnect',
    tagline: 'A social network for FAST students',
    year: '2025',
    category: 'Apps',
    visual: 'konnect',
    accent: '#8B93FF',
    summary:
      'A JavaFX social media app for students with posts, friend requests, messaging and notifications, built on a repository-pattern architecture with Maven.',
    highlights: ['Friend requests, direct messages and notifications', 'Repository pattern over a relational store', 'Maven build with JUnit tests'],
    stack: ['Java', 'JavaFX', 'FXML', 'Maven', 'JUnit'],
    links: [{ label: 'Repository', href: gh('fsdev87/FASTKonnect') }],
  },
  {
    slug: 'arcade',
    name: 'The C++ Arcade',
    tagline: 'Four games built from scratch in C++ and SFML',
    year: '2024 – 2026',
    category: 'Games',
    visual: 'arcade',
    accent: '#FF5C7A',
    summary:
      'Before agents, there were sprites. I built a collection of complete games in C++ with SFML: rendering loops, collision, physics, save files, menus, sound and hand-rolled data structures, with no engine doing the work for me.',
    highlights: [
      'GameBoy: an OOP console that boots into Snake, Wordle and Hangman with player profiles and high scores',
      'Xonix: territory capture with an AVL tree, min-heap leaderboard, priority-queue matchmaking and hash tables, all without STL',
      'Plants vs Zombies: a full OOP remake with UML-designed class hierarchies',
      'Centipede: the arcade classic with splitting segments, fleas, scorpions and spiders',
    ],
    stack: ['C++', 'SFML', 'OOP', 'Data Structures', 'Game loops', 'File I/O'],
    links: [
      { label: 'GameBoy', href: gh('Abdul-Ghufran/GameBoy_OOP-project') },
      { label: 'Xonix', href: gh('Abdul-Ghufran/Xonix-Game') },
      { label: 'Plants vs Zombies', href: gh('Abdul-Ghufran/Plants-vs-Zombies-in-SFML') },
      { label: 'Centipede', href: gh('Abdul-Ghufran/Centipede-game_project') },
    ],
  },
]

export type SkillGroup = { name: string; items: string[] }

export const skills: SkillGroup[] = [
  {
    name: 'AI & machine learning',
    items: [
      'LangGraph', 'LangChain', 'Multi-agent systems', 'MCP', 'RAG', 'LLMs', 'Prompt engineering', 'QLoRA', 'LoRA', 'PEFT',
      'Hugging Face', 'Transformers', 'PyTorch', 'TensorFlow', 'scikit-learn', 'OpenCV', 'YOLOv8', 'ByteTrack', 'TrackNetV3',
      'NLP', 'Computer vision', 'Whisper', 'Groq', 'Ollama', 'vLLM', 'Langfuse', 'Arize Phoenix', 'Pandas', 'NumPy', 'Jupyter',
    ],
  },
  {
    name: 'Languages',
    items: ['Python', 'TypeScript', 'JavaScript', 'C++', 'Kotlin', 'Java', 'PHP', 'x86 Assembly', 'SQL', 'HTML', 'CSS'],
  },
  {
    name: 'Frontend & mobile',
    items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Three.js', 'GSAP', 'Streamlit', 'Android', 'Jetpack', 'Flutter', 'JavaFX'],
  },
  {
    name: 'Backend & data',
    items: ['Node.js', 'Express', 'NestJS', 'FastAPI', 'REST APIs', 'PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Supabase', 'Firebase', 'Pydantic'],
  },
  {
    name: 'Automation, cloud & tools',
    items: ['n8n', 'Make.com', 'Docker', 'GCP', 'Vercel', 'Railway', 'Render', 'Git', 'GitHub Actions', 'Linux', 'Android Studio', 'SFML', 'Maven', 'Scrum'],
  },
]

export const certifications = [
  { name: 'Python for Everybody Specialization', by: 'University of Michigan', href: 'https://www.coursera.org/account/accomplishments/specialization/1D0YAKU13AIS' },
  { name: 'Retrieving, Processing and Visualizing Data with Python', by: 'University of Michigan', href: 'https://www.coursera.org/account/accomplishments/verify/B2Z23Y8S5SYZ' },
  { name: 'Using Databases with Python', by: 'University of Michigan', href: 'https://www.coursera.org/account/accomplishments/verify/MO2EMTYMBAKA' },
  { name: 'Using Python to Access Web Data', by: 'University of Michigan', href: 'https://www.coursera.org/account/accomplishments/verify/GAOL0TE5KSFB' },
  { name: 'Python Data Structures', by: 'University of Michigan', href: 'https://www.coursera.org/account/accomplishments/verify/UF2S6YZ7EDCS' },
  { name: 'Programming for Everybody', by: 'University of Michigan', href: 'https://www.coursera.org/account/accomplishments/verify/IFF0U7GQIYBL' },
  { name: 'EF SET English, C1 Advanced', by: 'EF SET', href: 'https://cert.efset.org/en/RVh6CB' },
]
