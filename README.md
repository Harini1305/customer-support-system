# Lab 2: Conditional Branching for Dynamic Decisions

OmniRoute AI is a production-ready customer support message triage and routing system. It leverages a LangGraph workflow to classify the sentiment of incoming customer support requests and dynamically branch to custom agent nodes for response generation.

---

## 💼 Business Problem
Support desks receive hundreds of tickets daily, ranging from simple questions to billing disputes and high-priority bugs. Manually reviewing and sorting these requests creates substantial latency. 

**OmniRoute AI solves this by:**
1. Performing instant sentiment analysis on message ingestion.
2. Dynamically branching based on sentiment category:
   - **Positive Sentiment** $\rightarrow$ Appreciation Agent (builds loyalty and suggests offers).
   - **Neutral Inquiries** $\rightarrow$ Information Agent (provides direct answers and policy info).
   - **Negative Complaints** $\rightarrow$ Priority Escalation Agent (empathizes, drafts apologies, and tags tickets for human escalations).
3. Writing custom replies in real-time.

---

## ⚙️ Solution Architecture
The application runs on Next.js 15, orchestrating LangChain & LangGraph agents on the server, while providing an immersive glassmorphism SaaS dashboard for support staff.

### LangGraph Workflow Diagram

```mermaid
graph TD
    __start__([START]) --> sentimentAnalyzer[sentimentAnalyzer]
    
    sentimentAnalyzer -->|Positive| appreciationAgent[appreciationAgent]
    sentimentAnalyzer -->|Neutral| informationAgent[informationAgent]
    sentimentAnalyzer -->|Negative| escalationAgent[escalationAgent]
    
    appreciationAgent --> __end__([END])
    informationAgent --> __end__
    escalationAgent --> __end__
    
    style __start__ fill:#1e1b4b,stroke:#6366f1,stroke-width:2px,color:#c7d2fe
    style sentimentAnalyzer fill:#0f172a,stroke:#6366f1,stroke-width:2px,color:#fff
    style appreciationAgent fill:#064e3b,stroke:#10b981,stroke-width:2px,color:#a7f3d0
    style informationAgent fill:#1e3a8a,stroke:#3b82f6,stroke-width:2px,color:#bfdbfe
    style escalationAgent fill:#4c0519,stroke:#f43f5e,stroke-width:2px,color:#fecdd3
    style __end__ fill:#1e1b4b,stroke:#6366f1,stroke-width:2px,color:#c7d2fe
```

---

## 🚀 Installation & Setup

### 1. Clone & Install Dependencies
Navigate to the directory and run:
```bash
npm install
```

### 2. Environment Setup
Create a `.env` file in the root of the project using the structure from `.env.example`:
```env
OPENAI_API_KEY=your-openai-api-key

# LangSmith Tracing Configuration
LANGSMITH_API_KEY=your-langsmith-api-key
LANGSMITH_PROJECT=Customer-Support-Lab
LANGCHAIN_TRACING_V2=true
```
*(Do NOT configure `LANGCHAIN_API_KEY` - use `LANGSMITH_API_KEY` directly)*

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📊 LangSmith Configuration
This app fully integrates LangSmith trace logs. 

Once your credentials are added:
1. Every graph trigger (`graph.invoke`) logs execution trace graphs automatically.
2. Review node-by-node token consumption and execution latencies in the [LangSmith Console](https://smith.langchain.com).
3. The dashboard includes a quick link header to jump straight to your LangSmith project tracker.

---

## 🚀 Vercel Deployment
To host this repository on Vercel:
1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket).
2. Import the project into the [Vercel Dashboard](https://vercel.com).
3. Add the env variables defined in your `.env` file under **Project Settings** $\rightarrow$ **Environment Variables**.
4. Click **Deploy**. Vercel will build the Next.js App Router API routes and frontend pages dynamically.

---

## 🧪 Testing & Verification Guide
To verify the branching routing logic, run these tests on the dashboard ingestion form:

1. **Positive Scenario**
   - **Input:** *"Your service is amazing. Thank you for the quick delivery!"*
   - **Expectation:** Routes to **Appreciation Team**. The AI writes a warm letter thanking them and offering customer loyalty incentives.

2. **Neutral Scenario**
   - **Input:** *"What are your business hours during holiday season?"*
   - **Expectation:** Routes to **Customer Service Team**. The AI provides direct answers detailing typical working schedules.

3. **Negative Scenario**
   - **Input:** *"My order never arrived and I need a refund immediately!"*
   - **Expectation:** Routes to **Priority Escalation Team**. The AI writes a sincere apology, marks the ticket for human escalation, and states contact will be made within 1-2 hours.

---

## 🔮 Future Improvements
- **Live WebSocket streaming** of LangGraph intermediate token traces.
- **Support database integration** (e.g. Prisma + PostgreSQL) to record permanent ticket audits.
- **RAG (Retrieval-Augmented Generation)** node inside the `informationAgent` to parse dynamic PDF manual uploads and provide answers based on actual company policy documents.
