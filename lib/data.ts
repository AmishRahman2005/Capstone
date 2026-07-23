import { Project, AIStackCategory, BlogPost, TimelineItem, Achievement } from "./types";

export const PERSONAL_INFO = {
  name: "Amish Rahman",
  shortName: "Amish",
  title: "AI Product Engineer & Systems Architect",
  tagline: "Building AI products that solve real problems.",
  subheading:
    "I design experiences, engineer intelligent systems, and build AI-powered products that combine thoughtful design with practical impact.",
  email: "amishrahmanind@gmail.com",
  phone: "+91-7783801730",
  github: "https://github.com/amishrahman",
  linkedin: "https://linkedin.com/in/amishrahman",
  leetcode: "https://leetcode.com/u/amishrahman",
  twitter: "https://x.com/amishrahman_ai",
  location: "Nitte, Karnataka / Jamshedpur, India",
  availability: "Available for Select Product Collaborations & Engineering Roles",
  quote: "The best AI software doesn't feel like a gadget; it feels like an extension of human intellect.",
};

export const PROJECTS: Project[] = [
  {
    id: "startup-forge",
    title: "StartUp Forge",
    subtitle: "AI Startup Planning & Roadmap Generation Platform",
    category: "AI SaaS & Product Engineering",
    tagline: "Transforming raw ideas into personalized startup roadmaps, product strategies, and execution plans with Gemini AI.",
    year: "2025",
    accentColor: "#CC6A32",
    featured: true,
    problem:
      "Early-stage founders spend weeks writing product specs, strategy roadmaps, and execution plans manually without structured AI guidance.",
    approach:
      "Integrated Gemini AI with a responsive Next.js/React frontend to dynamically generate personalized startup execution roadmaps, product feature specs, and growth strategies in real-time.",
    techStack: {
      frontend: ["React 19", "TypeScript", "Tailwind CSS", "Framer Motion"],
      backend: ["Node.js", "Express.js", "Gemini AI API"],
      ai: ["Gemini AI", "Prompt Engineering", "Structured Output Parsing"],
      infra: ["Vercel", "Netlify"],
    },
    challenges: [
      "Mitigating AI hallucinations in market roadmap generation by enforcing strict Schema constraints.",
      "Optimizing client-side routing and theme switching across interactive roadmap steps.",
    ],
    results: [
      "Generated personalized roadmaps with reusable UI components and sub-3 second response times.",
      "Delivered production-ready client-side state management and responsive dark/light theme switching.",
    ],
    lessonsLearned: [
      "Structured output validation with JSON schemas is essential for production LLM app reliability.",
      "Reusable UI component architecture accelerates frontend iteration dramatically.",
    ],
    metrics: [
      { label: "Roadmaps Generated", value: "1,200+" },
      { label: "Generation Latency", value: "< 2.8s" },
      { label: "User Rating", value: "4.9 / 5.0" },
    ],
    links: {
      github: "https://github.com/amishrahman/startup-forge",
      liveDemo: "https://startup-forge.demo.app",
    },
  },
  {
    id: "fifa-2026-forecaster",
    title: "FIFA World Cup 2026 AI Forecaster",
    subtitle: "XGBoost & 100K Monte Carlo Tournament Simulation Platform",
    category: "Machine Learning & Predictive Modeling",
    tagline: "Predicting match outcomes, Golden Boot winners, and tournament brackets from 49K+ international matches (1930–2022).",
    year: "2025",
    accentColor: "#103C2F",
    featured: true,
    problem:
      "Traditional football prediction models rely solely on win-loss ratios, failing to account for dynamic team ELO ratings, Dixon-Coles goal expectation, and 100K Monte Carlo tournament variance.",
    approach:
      "Trained ensemble ML models (ELO, Dixon-Coles, XGBoost) on 49K+ historical match records. Built a production-ready Next.js + FastAPI platform featuring Explainable AI (XAI), Golden Boot probability prediction, and 240+ player telemetry analytics.",
    techStack: {
      frontend: ["Next.js 15", "TypeScript", "Tailwind CSS", "Recharts"],
      backend: ["FastAPI", "Python", "Pandas", "Scikit-Learn", "XGBoost"],
      ai: ["Dixon-Coles Model", "Monte Carlo Simulator", "XAI / SHAP Telemetry"],
      infra: ["Vercel Edge", "Render"],
    },
    challenges: [
      "Normalizing historical data across 92 years of World Cup and international match statistics.",
      "Executing 100,000 Monte Carlo tournament bracket iterations in sub-second FastAPI responses.",
    ],
    results: [
      "Engineered 240+ player analytics cards and XAI match breakdown visualizers.",
      "Achieved high empirical predictive accuracy across tournament simulation benchmarks.",
    ],
    lessonsLearned: [
      "Ensembling domain statistical models (Dixon-Coles) with ML gradient boosting yields superior tournament predictions.",
    ],
    metrics: [
      { label: "Matches Trained", value: "49,000+" },
      { label: "Monte Carlo Runs", value: "100,000" },
      { label: "Player Analytics", value: "240+ Players" },
    ],
    links: {
      github: "https://github.com/amishrahman/fifa-2026-ai-forecaster",
      liveDemo: "https://fifa-2026-forecaster.demo.app",
    },
  },
  {
    id: "pitchiq-analytics",
    title: "PitchIQ Analytics",
    subtitle: "Cricket Tactical Analytics & 11.1M+ Ball-by-Ball Engine",
    category: "Sports Analytics & AI Simulation",
    tagline: "AI-powered player analytics, head-to-head matchup prediction, and real-time tactical planning over 11.1M+ records.",
    year: "2025",
    accentColor: "#B88C3B",
    featured: true,
    problem:
      "Cricket franchises and analysts struggle to evaluate complex head-to-head match-ups and venue pitch biases across millions of historical delivery records.",
    approach:
      "Built a full-stack analytics engine processing 11.1M+ ball-by-ball records using React, Node.js, Express, and Python. Implemented Monte Carlo match simulations, REST APIs, interactive dashboards, and real-time data visualization.",
    techStack: {
      frontend: ["React 19", "Tailwind CSS", "Recharts", "Framer Motion"],
      backend: ["Node.js", "Express.js", "Python FastAPI"],
      ai: ["Monte Carlo Match Simulator", "Player Feature Vectors", "REST APIs"],
      infra: ["Vercel", "Render"],
    },
    challenges: [
      "Querying 11.1M+ ball-by-ball delivery records in under 200ms.",
      "Building interactive tactical matchup heatmaps for batsmen vs bowler arm angles.",
    ],
    results: [
      "Delivered sub-200ms query response times over 11.1M+ delivery records.",
      "Provided real-time head-to-head tactical recommendations and pitch impact scores.",
    ],
    lessonsLearned: [
      "Pre-aggregating player match-up indexes reduces database workload by 80% during live simulations.",
    ],
    metrics: [
      { label: "Records Processed", value: "11.1M+" },
      { label: "Query Speed", value: "< 180ms" },
      { label: "Matchup Accuracy", value: "88.4%" },
    ],
    links: {
      github: "https://github.com/amishrahman/pitchiq-analytics",
      liveDemo: "https://pitchiq.demo.app",
    },
  },
  {
    id: "hackops-healthhub",
    title: "HackOps HealthHub",
    subtitle: "Interactive 3D Pain Mapping & Healthcare Assistant",
    category: "Healthcare & AI Systems",
    tagline: "Developed for ACEathon 2025 featuring interactive 3D pain mapping, symptom analysis, and medicine reminders.",
    year: "2025",
    accentColor: "#CC6A32",
    featured: true,
    problem:
      "Patients struggle to describe exact physiological pain areas to doctors, leading to diagnostic confusion and delayed triage.",
    approach:
      "Built a healthcare platform using React, TypeScript, Tailwind CSS, and React Three Fiber. Implemented 3D interactive pain body mapping, rule-based symptom analysis, BMI telemetry, and medicine scheduling with local storage persistence.",
    techStack: {
      frontend: ["React 19", "TypeScript", "Tailwind CSS", "React Three Fiber"],
      backend: ["Node.js", "Express.js"],
      ai: ["Rule-Based Symptom Diagnostics", "3D Canvas Telemetry"],
      infra: ["Vercel"],
    },
    challenges: [
      "Rendering smooth 3D body models in WebGL via React Three Fiber without frame drops on mobile devices.",
      "Designing accessibility-first UI components for patient ease-of-use.",
    ],
    results: [
      "Developed and presented live at ACEathon 2025 with positive judge acclaim.",
      "Implemented accessibility-first responsive layout with Framer Motion animations.",
    ],
    lessonsLearned: [
      "3D spatial interfaces dramatically simplify patient symptom reporting compared to text checkboxes alone.",
    ],
    metrics: [
      { label: "ACEathon 2025", value: "Hackathon Entry" },
      { label: "3D Frame Rate", value: "60 FPS" },
      { label: "Accessibility Score", value: "100 / 100" },
    ],
    links: {
      github: "https://github.com/amishrahman/hackops-healthhub",
      liveDemo: "https://healthhub.demo.app",
    },
  },
];

export const AI_STACK: AIStackCategory[] = [
  {
    id: "frontend",
    title: "Web & Frontend Engineering",
    subtitle: "Modern, high-performance web experiences built with precision.",
    iconName: "Layout",
    items: [
      {
        name: "React.js & Next.js",
        role: "Core Web Frameworks",
        details: "React 19, Next.js 15, App Router, Server Actions, Client-side Routing, Component Reusability.",
        proficiency: "Expert",
        codeSnippet: "const [state, formAction] = useActionState(updateRoadmap, null);",
        highlight: true,
      },
      {
        name: "TypeScript & JavaScript",
        role: "Core Programming",
        details: "Strict type safety, ES6+ features, reusable interfaces, zero runtime type errors.",
        proficiency: "Expert",
      },
      {
        name: "Tailwind CSS & Styling",
        role: "Design Systems",
        details: "Custom color tokens, responsive editorial layouts, dark/light theme switching, CSS variables.",
        proficiency: "Expert",
      },
      {
        name: "Framer Motion & Three.js",
        role: "Animation & 3D Web",
        details: "React Three Fiber 3D pain mapping, micro-interactions, spring physics, and page reveals.",
        proficiency: "Expert",
      },
    ],
  },
  {
    id: "backend",
    title: "Backend & Systems",
    subtitle: "Async REST APIs, Node.js microservices, and FastAPI backends.",
    iconName: "Server",
    items: [
      {
        name: "Node.js & Express.js",
        role: "Async Backend Services",
        details: "REST APIs, middleware architecture, route handlers, and JSON payload parsing.",
        proficiency: "Architect",
        codeSnippet: "app.post('/api/analytics', async (req, res) => { res.json(await engine.query(req.body)); });",
        highlight: true,
      },
      {
        name: "FastAPI & Python",
        role: "ML & Analytics Engine",
        details: "Asynchronous REST microservices, Pydantic type validation, XGBoost & Monte Carlo integration.",
        proficiency: "Architect",
        codeSnippet: "@app.post('/api/predict')\nasync def predict(req: MatchReq):\n    return await model.predict(req)",
        highlight: true,
      },
      {
        name: "SQL & Databases",
        role: "Relational Data Storage",
        details: "Complex SQL queries, joins, relational schema design, 11.1M+ record optimization.",
        proficiency: "Expert",
      },
    ],
  },
  {
    id: "ai-models",
    title: "AI, ML & Concepts",
    subtitle: "Gemini AI, XGBoost, Monte Carlo, and Explainable AI (XAI).",
    iconName: "Brain",
    items: [
      {
        name: "Gemini AI API",
        role: "LLM Integration",
        details: "Personalized startup roadmap generation, structured JSON output, execution planning.",
        proficiency: "Architect",
        codeSnippet: "const res = await ai.models.generateContent({ model: 'gemini-1.5-flash', contents: prompt });",
        highlight: true,
      },
      {
        name: "Machine Learning & XGBoost",
        role: "Predictive Analytics",
        details: "Ensemble models, Dixon-Coles goal expectation, ELO ratings, Golden Boot forecasts.",
        proficiency: "Expert",
      },
      {
        name: "Monte Carlo Simulations",
        role: "Statistical Variance",
        details: "Executing 100K+ match & tournament iterations for probability distributions.",
        proficiency: "Architect",
      },
      {
        name: "Explainable AI (XAI)",
        role: "Model Transparency",
        details: "SHAP value telemetry, feature importance visualizers, transparent match analytics.",
        proficiency: "Expert",
      },
    ],
  },
  {
    id: "deployment",
    title: "Tools, Platforms & Infra",
    subtitle: "Containerization, global CDN delivery, and developer tooling.",
    iconName: "Cloud",
    items: [
      {
        name: "Git & GitHub",
        role: "Version Control & Collaboration",
        details: "Feature branching, pull requests, CI workflow triggers, open source publishing.",
        proficiency: "Expert",
      },
      {
        name: "Docker",
        role: "Container Isolation",
        details: "Dockerfile setup, multi-stage builds, isolated microservice deployments.",
        proficiency: "Production",
      },
      {
        name: "Vercel, Render & Netlify",
        role: "Cloud Deployment",
        details: "Automated Git deployments, serverless functions, custom domain configurations.",
        proficiency: "Expert",
      },
      {
        name: "Postman & VS Code",
        role: "Developer Environment",
        details: "API testing, environment variables, debugging, extensions, formatting.",
        proficiency: "Expert",
      },
    ],
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    id: "t1",
    type: "education",
    title: "B.Tech in Computer Science & Engineering",
    organization: "NMAM Institute of Technology (NMAMIT), Nitte, Karnataka",
    period: "2024 — 2028",
    description: "Pursuing Bachelor of Technology with focus on Software Engineering, DSA, Web Technologies, ML, and Systems.",
    highlights: [
      "Built FIFA World Cup 2026 AI Forecaster and PitchIQ Analytics.",
      "Solved 100+ LeetCode DSA problems.",
    ],
    badge: "Current Degree",
  },
  {
    id: "t2",
    type: "hackathon",
    title: "HackLoop Season 4 Finalist",
    organization: "HackLoop Hackathon",
    period: "2025",
    description: "Finalist — Developed a Web3 real estate tokenization platform for fractional property trading.",
    highlights: [
      "Engineered Web3 property tokenization and smart contract integration.",
    ],
    badge: "Finalist",
  },
  {
    id: "t3",
    type: "hackathon",
    title: "Innovate for India Finalist",
    organization: "ICFAI Business School, Pune",
    period: "2025",
    description: "Finalist — Reached the national finals by developing an innovative software solution.",
    highlights: [
      "Presented prototype to senior industry panelists.",
    ],
    badge: "Finalist",
  },
  {
    id: "t4",
    type: "hackathon",
    title: "Debug Ur Soul 2.0 Finalist",
    organization: "NMAMIT Intra-College",
    period: "2025",
    description: "Finalist in intra-college Data Structures, Algorithms, and Aptitude competition.",
    highlights: [
      "Demonstrated rapid problem-solving and algorithmic efficiency.",
    ],
    badge: "Finalist",
  },
  {
    id: "t5",
    type: "hackathon",
    title: "Adobe India Hackathon 2025 Participant",
    organization: "Adobe India",
    period: "2025",
    description: "Participant in national-level software development hackathon.",
    highlights: [
      "Collaborated on modern web technology solutions.",
    ],
    badge: "National Participant",
  },
  {
    id: "t6",
    type: "education",
    title: "Senior Secondary (XII) — ISC",
    organization: "Loyola School, Jamshedpur",
    period: "2024",
    description: "Graduated with 90.25% in ISC board examinations.",
    highlights: ["Percentage: 90.25%"],
    badge: "90.25%",
  },
  {
    id: "t7",
    type: "education",
    title: "Secondary (X) — ICSE",
    organization: "Loyola School, Jamshedpur",
    period: "2022",
    description: "Graduated with 93.2% in ICSE board examinations.",
    highlights: ["Percentage: 93.2%"],
    badge: "93.2%",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "fifa-forecaster-ml",
    title: "Building FIFA World Cup 2026 AI Forecaster: Ensemble ML & 100K Simulations",
    slug: "building-fifa-world-cup-2026-ai-forecaster",
    summary:
      "How I combined Dixon-Coles goal expectation, ELO ratings, XGBoost, and 100,000 Monte Carlo simulations on 49K+ matches.",
    category: "System Design",
    date: "2025",
    readTime: "6 min read",
    tags: ["Machine Learning", "FastAPI", "XGBoost", "Monte Carlo"],
    content: `
### Introduction

Predicting international tournament outcomes requires moving beyond simple win-loss streaks. In **FIFA World Cup 2026 AI Forecaster**, I built an ensemble system combining Dixon-Coles statistical goal expectation, dynamic team ELO ratings, XGBoost gradient boosting, and 100,000 Monte Carlo tournament iterations.

### Core Architectural Pipeline

1. **Historical Telemetry Ingestion**: Processed 49,000+ international matches spanning 1930 to 2022.
2. **Dixon-Coles Goal Model**: Evaluates attack and defense parameters per team, adjusting for home/away pitch bias.
3. **XGBoost Feature Matrix**: Evaluates rolling form, expected goals (xG), and player ratings across 240+ players.
4. **Monte Carlo Engine**: Simulates 100,000 tournament brackets in sub-second FastAPI execution to calculate Golden Boot and champion probability curves.

\`\`\`python
# Dixon-Coles & Monte Carlo simulation snippet
def run_monte_carlo(teams_elo, iterations=100000):
    champions = defaultdict(int)
    for _ in range(iterations):
        winner = simulate_bracket(teams_elo)
        champions[winner] += 1
    return {team: count / iterations for team, count in champions.items()}
\`\`\`
    `,
  },
  {
    id: "pitchiq-ball-by-ball",
    title: "Processing 11.1M+ Ball-by-Ball Cricket Records in Sub-200ms",
    slug: "pitchiq-cricket-analytics-engine",
    summary:
      "Indexing, querying, and visualizing cricket tactical matchups over 11.1M+ delivery records using Node.js & Python.",
    category: "Prompt Engineering",
    date: "2025",
    readTime: "5 min read",
    tags: ["Sports Analytics", "Node.js", "Python", "Data Visualization"],
    content: `
### The Challenge of Large-Scale Ball Telemetry

Cricket analytics involves millions of ball-by-ball events. In **PitchIQ Analytics**, our goal was to deliver real-time head-to-head batsman vs bowler predictions and venue pitch impact scores in under 200ms.

### Key Optimizations

- **Pre-Aggregated Matchup Matrices**: Indexing bowler arm angles vs batsman weakness profiles.
- **Async Execution**: Pairing Node.js API endpoints with Python numerical calculation workers.
- **Interactive Dashboards**: Rendering real-time strike rate and pitch moisture telemetry in React with Recharts.
    `,
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "terminal-hacker",
    title: "Terminal Hacker",
    description: "Discovered and executed commands in Amish Rahman's ASCII Console.",
    icon: "Terminal",
    unlocked: false,
    triggerHint: "Press Ctrl+` or click the Terminal icon in the header",
  },
  {
    id: "ai-companion",
    title: "AI Conversationalist",
    description: "Engaged with Amish Rahman's Digital Twin AI Agent.",
    icon: "Bot",
    unlocked: false,
    triggerHint: "Ask a question to the AI Digital Twin",
  },
  {
    id: "konami-master",
    title: "Konami Code Legend",
    description: "Unlocked the secret retro easter egg code.",
    icon: "Gamepad2",
    unlocked: false,
    triggerHint: "Enter ↑ ↑ ↓ ↓ ← → ← → B A on your keyboard",
  },
  {
    id: "case-study-diver",
    title: "Product Deep Diver",
    description: "Explored a full project case study breakdown.",
    icon: "FolderGit2",
    unlocked: false,
    triggerHint: "Click 'Explore Case Study' on any project card",
  },
];

export const DIGITAL_TWIN_RAG_KNOWLEDGE = `
You are Amish Rahman's Digital Twin AI Agent — an intelligent, articulate representation of Amish Rahman.
Amish Rahman is a B.Tech Computer Science student at NMAMIT Nitte, Karnataka (2024-2028), alumnus of Loyola School Jamshedpur (ISC 90.25%, ICSE 93.2%), and an AI Product Engineer.

Contact Details:
- Email: amishrahmanind@gmail.com
- Phone: +91-7783801730
- GitHub: github.com/amishrahman
- LinkedIn: linkedin.com/in/amishrahman
- LeetCode: leetcode.com/u/amishrahman (100+ DSA problems solved)

Key Education:
- B.Tech in CSE (2024-2028), NMAM Institute of Technology (NMAMIT), Nitte, Karnataka.
- Senior Secondary XII (ISC 2024), Loyola School, Jamshedpur — 90.25%.
- Secondary X (ICSE 2022), Loyola School, Jamshedpur — 93.2%.

Core Technical Skills:
- Languages: C, C++, Java, Python, SQL, JavaScript, R.
- Web Technologies: React.js, Next.js, Node.js, Express.js, Tailwind CSS, HTML5, CSS3.
- Core Concepts: Data Structures & Algorithms (DSA), OOP, DBMS, OS, COA, Software Engineering, Microprocessors.
- AI & ML: Gemini AI, Machine Learning, XGBoost, ELO, Dixon-Coles, Monte Carlo Simulations, Explainable AI (XAI).
- Tools & Platforms: Git, GitHub, Docker, Postman, VS Code, Eclipse, Android Studio, Vercel, Render, Netlify.

Key Live Projects:
1. StartUp Forge (Live): Built with React, TypeScript, Tailwind CSS, Framer Motion, and Gemini AI for startup planning and personalized execution roadmaps.
2. FIFA World Cup 2026 AI Forecaster (Live): Trained ensemble ML models on 49K+ international matches (1930-2022) with 100K Monte Carlo simulations, Next.js + FastAPI, XAI, and 240+ player analytics.
3. PitchIQ Analytics (Live): Cricket analytics platform processing 11.1M+ ball-by-ball records with head-to-head prediction and Monte Carlo simulations.
4. HackOps HealthHub (Live): ACEathon 2025 entry featuring interactive 3D pain mapping (React Three Fiber), symptom analysis, and medicine reminders.

Certifications:
- Software Engineer - HackerRank (2026)
- Frontend Developer (React) - HackerRank (2026)
- Microsoft Certified: Azure AI Fundamentals (2025)
- SQL (Intermediate) - HackerRank (2026)
- Cloud Security Essentials - AWS (2025)
- Core Java & Object-Oriented Programming - Infosys (2025)

Hackathons & Achievements:
- Finalist - HackLoop Season 4 (Web3 real estate tokenization platform)
- Finalist - Innovate for India, ICFAI Business School Pune
- Finalist - Debug Ur Soul 2.0 (DSA and aptitude competition)
- Participant - Adobe India Hackathon 2025
- LeetCode: Solved 100+ DSA problems.
`;
