export interface Role {
  id: "ai" | "ml" | "fde";
  name: string;
  readiness: string;
  beforeYouApply: string[];
  projects: { title: string; detail: string }[];
  /** What 2026 interview loops test, from current interview guides. */
  loop: string[];
}

export const ROLES: Role[] = [
  {
    id: "ai",
    name: "AI Engineer",
    readiness:
      "Design an AI agent that is secure, measurable, observable, cost-efficient and able to recover from failures.",
    beforeYouApply: [
      "A tested, containerised backend API",
      "A RAG assistant with citations and retrieval metrics",
      "An agent with MCP tools and human approval",
      "An eval suite running in CI",
      "A deployed capstone with tracing and cost tracking",
    ],
    projects: [
      { title: "Production RAG assistant", detail: "Your own document corpus, hybrid search + reranking, citations, and a retrieval/answer eval set." },
      { title: "Customer-support agent", detail: "Tools for orders and refunds, MCP integration, human approval, retries and full tracing." },
      { title: "Multi-step cloud workflow", detail: "Deployed on Cloud Run with CI/CD, evals in CI, and latency + cost monitoring." },
    ],
    loop: [
      "Evals are the round most candidates fail: expect to design one for your own project.",
      "Workflow or agent? Be ready to argue for the simpler option.",
      "LLM depth: tokens, context, caching, structured output, tool calling across providers.",
      "Applied system design: RAG or an agent at scale, with cost and latency numbers.",
      "Behavioural: a production failure you owned, and build-vs-buy decisions.",
    ],
  },
  {
    id: "ml",
    name: "ML Engineer",
    readiness:
      "Explain how to go from raw data to a deployed model, including leakage prevention, evaluation, latency, monitoring and retraining.",
    beforeYouApply: [
      "One Kaggle competition entered with proper cross-validation",
      "A PyTorch model trained and one Hugging Face model fine-tuned",
      "A model served in Docker behind an API",
      "An automated pipeline with tracking, registry and drift checks",
      "Can do an ML system design interview end to end",
    ],
    projects: [
      { title: "Fraud detection with drift monitoring", detail: "Imbalanced classification, cost-aware threshold, served via API, with a drift report on new data." },
      { title: "Recommendation engine with an API", detail: "Candidate generation + ranking, offline metrics (recall@k), a FastAPI endpoint and a simple UI." },
      { title: "End-to-end training and deployment pipeline", detail: "MLflow tracking, registry, CI/CD to the cloud, automated retraining and rollback." },
    ],
    loop: [
      "Coding: usually one round, Python with arrays and strings (the DSA track).",
      "ML fundamentals: bias–variance, metrics for imbalanced data, leakage, regularisation.",
      "ML system design: features, training, serving latency, monitoring and retraining.",
      "Deep learning depth: training loops, attention, fine-tuning trade-offs.",
      "Project deep dive: defend the choices in one of your portfolio projects.",
    ],
  },
  {
    id: "fde",
    name: "Forward Deployed Engineer",
    readiness:
      "Take an ambiguous business request, ask the right questions, design a practical architecture, build a prototype and explain how you'd deliver it safely to production.",
    beforeYouApply: [
      "A Python API + TypeScript client with auth",
      "An AI workflow with measured accuracy",
      "A deployment in one cloud with least-privilege IAM",
      "A working CRM integration via OAuth",
      "One end-to-end case study written like a client delivery",
    ],
    projects: [
      { title: "Enterprise document automation", detail: "Invoices or contracts → structured data → pushed into a CRM, with accuracy metrics and human review." },
      { title: "AI support agent with approvals", detail: "Tools for tickets and orders, human-in-the-loop approvals, audit logs, deployed in a customer-like cloud." },
      { title: "Full customer implementation case study", detail: "Requirements, architecture diagram, security notes, deployment, UAT results and ROI, written up as a delivery report." },
    ],
    loop: [
      "Most loops run 5–7 steps over 3–6 weeks.",
      "Python coding plus a system design or architecture round.",
      "A customer-facing take-home or live customer simulation.",
      "A project deep dive under rapid follow-up questions.",
      "Technical communication and cross-functional collaboration are scored throughout.",
    ],
  },
];
