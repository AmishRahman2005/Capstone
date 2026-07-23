import { GoogleGenerativeAI } from "@google/generative-ai";
import { DIGITAL_TWIN_RAG_KNOWLEDGE, PROJECTS, AI_STACK, PERSONAL_INFO } from "./data";
import { ChatCitation } from "./types";

export interface AgentResponse {
  content: string;
  citations: ChatCitation[];
}

export async function queryDigitalTwin(
  userQuery: string,
  attachedFileName?: string
): Promise<AgentResponse> {
  const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || process.env.GEMINI_API_KEY;

  if (apiKey) {
    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

      const prompt = `
${DIGITAL_TWIN_RAG_KNOWLEDGE}

${attachedFileName ? `[User uploaded document context: ${attachedFileName}]` : ""}

User Question: ${userQuery}

Instructions: Answer as Amish Rahman's Digital Twin AI Agent. Be helpful, concise, articulate, and ground your answer strictly in Amish Rahman's resume, background, and achievements. Format output using clean markdown with code blocks where helpful.
      `;

      const result = await model.generateContent(prompt);
      const responseText = result.response.text();

      return {
        content: responseText,
        citations: [
          { title: "Amish Rahman Grounded Resume Base", source: "RAG Engine" },
          { title: "Project Portfolio & Achievements", source: "Amish Rahman Core Dataset" },
        ],
      };
    } catch (err) {
      console.warn("Gemini API call fell back to local RAG engine:", err);
    }
  }

  // Fallback Intelligent RAG Engine
  const queryLower = userQuery.toLowerCase();
  let content = "";
  const citations: ChatCitation[] = [];

  if (queryLower.includes("cover letter") || queryLower.includes("generate a cover letter")) {
    content = `### Custom AI-Engineered Cover Letter

**To:** Hiring Team & Technical Leadership  
**Subject:** Application for Software Engineer / AI Product Engineer Role  

Dear Hiring Team,

I am writing to express my strong interest in joining your engineering team. As a B.Tech Computer Science student at NMAMIT Nitte and an AI Product Engineer, I bridge the gap between machine learning pipelines and high-craft web software.

#### Key Highlights & Proven Experience:
- **StartUp Forge (Live)**: Engineered an AI startup planning platform using React, TypeScript, Tailwind CSS, Framer Motion, and Gemini AI for personalized execution roadmaps.
- **FIFA World Cup 2026 AI Forecaster (Live)**: Built an ensemble ML platform (ELO, Dixon-Coles, XGBoost) with 100K Monte Carlo simulations trained on 49K+ international matches (1930–2022).
- **PitchIQ Analytics & HackOps HealthHub (Live)**: Processed 11.1M+ ball-by-ball records for cricket analytics and built 3D interactive pain mapping (React Three Fiber) for ACEathon 2025.
- **Certifications & Achievements**: Microsoft Azure AI Fundamentals, AWS Cloud Security, HackerRank Software Engineer & Frontend Developer, Infosys Java, and 100+ LeetCode problems solved.

My core technical stack includes **C++, Java, Python, SQL, JavaScript, React.js, Next.js 15, Node.js, Express.js, FastAPI, and Gemini AI**.

I would welcome the opportunity to discuss how my technical skills and product mindset can contribute directly to your team's upcoming goals.

Warm regards,  
**Amish Rahman**  
*AI Product Engineer & CS Student (NMAMIT)*  
📧 ${PERSONAL_INFO.email} | 📞 ${PERSONAL_INFO.phone} | 🐙 [GitHub](${PERSONAL_INFO.github}) | 💼 [LinkedIn](${PERSONAL_INFO.linkedin})
`;
    citations.push(
      { title: "Amish Rahman Resume & Credentials", source: "Official Resume" },
      { title: "Live Projects & Certifications", source: "StartUp Forge & FIFA Forecaster" }
    );
  } else if (queryLower.includes("fifa") || queryLower.includes("fifa forecaster") || queryLower.includes("predictor")) {
    const project = PROJECTS.find((p) => p.id === "fifa-2026-forecaster");
    content = `### FIFA World Cup 2026 AI Forecaster — Technical Breakdown

**FIFA World Cup 2026 AI Forecaster** is an ensemble ML platform that combines Dixon-Coles goal expectation, team ELO ratings, XGBoost, and 100,000 Monte Carlo simulations.

#### 1. Core Dataset & Architecture
- **Data Engineering**: Processed 49,000+ international matches spanning 1930 to 2022.
- **Ensemble Models**: ELO ratings, Dixon-Coles goal expectancy, and XGBoost gradient boosting.
- **Monte Carlo Engine**: Runs 100,000 tournament simulations per execution.
- **Tech Stack**: Next.js 15, FastAPI, Python, Scikit-Learn, Recharts.

#### 2. Key Features
- **Explainable AI (XAI)**: Visualizes model feature importance and match decision telemetry.
- **Golden Boot Prediction**: Forecasts top scorer probabilities across 240+ player telemetry cards.
- **Interactive Bracket Simulator**: Real-time tournament outcome updates.

\`\`\`python
# Dixon-Coles & Monte Carlo simulation snippet
def run_tournament_sim(teams_elo, iterations=100000):
    champions = defaultdict(int)
    for _ in range(iterations):
        winner = simulate_bracket(teams_elo)
        champions[winner] += 1
    return {team: count / iterations for team, count in champions.items()}
\`\`\`
`;
    citations.push(
      { title: "FIFA World Cup 2026 AI Forecaster", source: "Live Project Dataset" },
      { title: "49K+ International Matches", source: "ML Architecture Specs" }
    );
  } else if (queryLower.includes("technology") || queryLower.includes("technologies") || queryLower.includes("stack") || queryLower.includes("skills")) {
    content = `### Amish Rahman's Technical Skills Matrix

Amish Rahman operates proficiently across languages, web frameworks, ML algorithms, and system engineering tools:

#### 1. Programming Languages
- **Languages**: C, C++, Java, Python, SQL, JavaScript, R.

#### 2. Web Technologies
- **Frontend & Full-Stack**: HTML5, CSS3, React.js, Next.js 15, Node.js, Express.js, Tailwind CSS, Framer Motion, React Three Fiber.

#### 3. Core CS Subjects & Concepts
- Data Structures & Algorithms (DSA), Object-Oriented Programming (OOP), DBMS, OS, Computer Organization & Architecture (COA), Microprocessors.
- Machine Learning, REST APIs, Monte Carlo Simulation, Explainable AI (XAI), Data Visualization.

#### 4. Tools & Cloud Platforms
- Git, GitHub, Docker, Postman, VS Code, Eclipse, Android Studio, Vercel, Render, Netlify.

#### 5. Certified Qualifications
- HackerRank Software Engineer & Frontend Developer (React)
- Microsoft Certified: Azure AI Fundamentals
- AWS Cloud Security Essentials & Infosys Core Java
`;
    citations.push(
      { title: "Amish Rahman Technical Skills", source: "Resume Matrix" }
    );
  } else if (queryLower.includes("project") || queryLower.includes("built") || queryLower.includes("work")) {
    content = `### Live Projects Built by Amish Rahman

1. **StartUp Forge (Live)**: AI startup planning platform built with React, TypeScript, Tailwind CSS, Framer Motion, and Gemini AI for personalized execution roadmaps.
2. **FIFA World Cup 2026 AI Forecaster (Live)**: Trained ensemble ML models on 49K+ international matches (1930–2022) with 100K Monte Carlo simulations, Next.js + FastAPI, XAI, and 240+ player analytics.
3. **PitchIQ Analytics (Live)**: Cricket analytics platform built with React, Node.js, Express, and Python processing 11.1M+ ball-by-ball records.
4. **HackOps HealthHub (Live)**: Developed for ACEathon 2025 using React, TypeScript, Tailwind CSS, and React Three Fiber for interactive 3D pain mapping.
`;
    citations.push(
      { title: "Live Portfolio Projects", source: "Amish Rahman Projects" }
    );
  } else if (queryLower.includes("education") || queryLower.includes("college") || queryLower.includes("school")) {
    content = `### Amish Rahman's Educational Background

- **Bachelor of Technology in Computer Science and Engineering** (2024–2028)  
  *NMAM Institute of Technology (NMAMIT), Nitte, Karnataka*  
  Focus on Software Engineering, DSA, ML, Web Technologies, and Systems.

- **Senior Secondary (XII) — ISC** (2024)  
  *Loyola School, Jamshedpur* — **90.25%**

- **Secondary (X) — ICSE** (2022)  
  *Loyola School, Jamshedpur* — **93.2%**
`;
    citations.push(
      { title: "Academic Records", source: "Amish Rahman Resume" }
    );
  } else {
    content = `### Hello! I am Amish Rahman's Digital Twin AI Agent

I am grounded in Amish Rahman's exact resume, education (NMAMIT Nitte), live projects, and technical skills.

#### What I can answer for you:
- **Live Projects**: Ask about *StartUp Forge*, *FIFA World Cup 2026 AI Forecaster*, *PitchIQ Analytics*, or *HackOps HealthHub*.
- **Technical Stack**: Inquire about *C++, Java, Python, React.js, Next.js, Node.js, FastAPI, or Gemini AI*.
- **Certifications & Achievements**: Ask about *Microsoft Azure AI Fundamentals, HackerRank Software Engineer, HackLoop Finalist, or 100+ LeetCode solved*.
- **Document & Outreach**: Ask me to *"Generate a cover letter for me"* or *"How can I contact Amish?"*.

How can I assist your inquiry today?
`;
    citations.push(
      { title: "Amish Rahman Digital Twin Core", source: "Resume RAG Engine" }
    );
  }

  return { content, citations };
}
