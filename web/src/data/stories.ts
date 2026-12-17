import type { Story } from "./types";

/** Interactive stories curated from resume history — not bullet dumps. */
export const stories: Story[] = [
  {
    id: "jira-ai-fields",
    title: "AI Suggested Fields",
    company: "Atlassian",
    period: "2025 – Present",
    theme: "AI",
    hook: "What if Jira filled itself — safely?",
    problem:
      "Issue creation is slow and incomplete. Teams leave labels, parents, and priority blank. Shipping AI suggestions without guardrails risks noisy, wrong recommendations at tenant scale.",
    approach: [
      "Shadow-tested predictions across 40+ experiments on a 250M+ session base before any user-facing launch",
      "Shipped proactive Jira AI Suggestions and reused the same field prediction + re-ranking in the reactive Jira Triage Agent",
      "Set per-field launch thresholds from analytics — accuracy first, then full rollout across AI-enabled tenants",
    ],
    outcome:
      "Proactive AI Suggestions at ~80% acceptance, ~23% faster time to create, and ~25pp higher field completion; reactive Jira Triage Agent at ~90% acceptance. Internal patent application in progress on the prediction + shadow decision system.",
    metrics: [
      { value: "80%", label: "acceptance · proactive Suggestions" },
      { value: "23%", label: "faster time to create" },
      { value: "25pp", label: "higher field completion" },
      { value: "90%", label: "acceptance · reactive Triage" },
    ],
    stack: ["Re-ranking", "LLM", "Analytics", "Jira"],
  },
  {
    id: "rovo-chat-savings",
    title: "Rovo Chat Efficiency",
    company: "Atlassian",
    period: "2025 – Present",
    theme: "AI",
    hook: "Fewer tokens. Faster answers. $231K back every year.",
    problem:
      "In an agentic chat product, inefficient tool use and orchestration add both token cost and response latency.",
    approach: [
      "Improved the tools available to the agent",
      "Optimized agentic-loop orchestration to use tokens more efficiently",
    ],
    outcome: "Saved $231K/year on Rovo Chat while cutting latency 12%.",
    metrics: [
      { value: "$231K", label: "annual savings" },
      { value: "12%", label: "lower latency" },
    ],
    stack: ["Agents", "LLM", "Tool Use"],
  },
  {
    id: "uber-genai-validation",
    title: "GenAI Content Validation",
    company: "Uber",
    period: "2024 – 2025",
    theme: "AI",
    hook: "Cut marketing defects without lighting money on fire.",
    problem:
      "Brand, legal, image, and contextual checks on marketing templates were expensive and error-prone. Critical defects sat around 6% with runaway LLM spend.",
    approach: [
      "Hybrid RAG platform across Brand / Legal / Image / Contextual validation paths",
      "Benched 10+ architectures with a custom eval pipeline; redesigned for cost + false-positive tradeoffs",
      "Daily prompt eval harness over 3.5K+ labeled points with feedback loops",
    ],
    outcome:
      "Critical defects 6% → 1% on 150K+ templates; 86% LLM cost cut and 17pp fewer false positives. Talked the system at Uber GenAI Meetup 2025.",
    metrics: [
      { value: "150K+", label: "templates" },
      { value: "6%→1%", label: "defects" },
      { value: "86%", label: "cost cut" },
      { value: "17pp", label: "FP improvement" },
    ],
    stack: ["RAG", "LLM Evals", "LangChain", "Python"],
  },
  {
    id: "go-translation-lib",
    title: "300K QPS Translation Library",
    company: "Uber",
    period: "2023 – 2024",
    theme: "Systems",
    hook: "One library. Eight weeks saved per client.",
    problem:
      "Every service reinvented real-time translation plumbing — slow onboarding, duplicated bugs, inconsistent latency.",
    approach: [
      "Designed a shared Go Fx library for real-time translation serving",
      "Tuned for sub-10ms path under extreme QPS",
      "Zero-downtime MySQL migration cut legacy DB pain for dependents",
    ],
    outcome:
      "300K QPS at sub-10ms; ~8 weeks of client work eliminated per adoption. API p99 for related endpoints dropped from 10s → 0.5s via pagination.",
    metrics: [
      { value: "300K", label: "QPS" },
      { value: "<10ms", label: "latency" },
      { value: "8+ wks", label: "saved / client" },
      { value: "3×", label: "lower DB latency" },
    ],
    stack: ["Golang", "GoFx", "MySQL", "gRPC"],
  },
  {
    id: "notification-platform",
    title: "Self-serve Notification Platform",
    company: "Atlassian",
    period: "2025 – Present",
    theme: "Platform",
    hook: "Rollout visibility for 100+ teams — without pager chaos.",
    problem:
      "Feature-flag and experiment changes were invisible outside owning teams. Alerts were fragmented, hard-coded, and noisy.",
    approach: [
      "Config-driven, self-serve notifications inside the Feature Flag service",
      "Replaced one-off team alerts with a shared platform model",
      "Paired with root-cause work that crushed alert noise",
    ],
    outcome:
      "Adopted by 100+ teams, ~40K monthly notifications. Alert noise down ~98% with better observability dashboards.",
    metrics: [
      { value: "100+", label: "teams" },
      { value: "40K", label: "notifs / mo" },
      { value: "98%", label: "noise cut" },
    ],
    stack: ["Feature Flags", "Config APIs", "Observability"],
  },
  {
    id: "dos-agent",
    title: "Developer-on-Support Agent",
    company: "Atlassian",
    period: "2026",
    theme: "AI",
    hook: "Hackathon → funded production in one leap.",
    problem:
      "Engineers on support drowned in noisy signals. Triage was manual and slow.",
    approach: [
      "Agentic DoS workflow from hackathon prototype",
      "Won People's Choice at AI Accelerathon — secured funding to productionize",
      "Embedded into on-call / support loops",
    ],
    outcome:
      "1,000+ daily invocations across engineer workflows. Prototype-to-product path that leadership funded.",
    metrics: [
      { value: "1K+", label: "daily uses" },
      { value: "1st", label: "People's Choice" },
    ],
    stack: ["Agents", "LLM", "On-call"],
  },
  {
    id: "archival-savings",
    title: "Data Archival Pipelines",
    company: "Uber",
    period: "2024 – 2025",
    theme: "Systems",
    hook: "Half a million dollars in quiet infrastructure.",
    problem:
      "Hot storage and archival paths were burning budget without clear ownership of the consumer path.",
    approach: [
      "gRPC Kafka consumer for archival pipelines",
      "Hardened handlers for reliability at volume",
    ],
    outcome: "Contributed to ~$500K annual cost savings (earlier stage of the same work tracked ~$200K).",
    metrics: [{ value: "$500K", label: "annual savings" }],
    stack: ["Kafka", "gRPC", "Golang"],
  },
  {
    id: "lane-detection",
    title: "Lane Boundary Detection",
    company: "BITS · Research",
    period: "2021",
    theme: "Research",
    hook: "ERFNet, remixed for lanes.",
    problem:
      "Off-the-shelf semantic segmentation wasn't tuned for lane boundary detection or dataset labeling workflows.",
    approach: [
      "Implemented and adapted ERFNet (TensorFlow v2) for lane segmentation",
      "Built OpenCV annotator for labels, overlays, and synthetic validation",
    ],
    outcome:
      "End-to-end research pipeline: model + tooling for autonomous-driving lane labeling and prediction checks.",
    metrics: [
      { value: "ERFNet", label: "architecture" },
      { value: "TF2", label: "stack" },
    ],
    stack: ["TensorFlow", "OpenCV", "C++", "Python"],
  },
  {
    id: "skip-connections",
    title: "Skip Connections in MLPs",
    company: "BITS · Research",
    period: "2021",
    theme: "Research",
    hook: "How far can you skip before accuracy climbs?",
    problem:
      "Deep MLPs degrade; skip-connection recipes (Add vs Concat) and depth interactions weren't clear under BN/Dropout.",
    approach: [
      "Ablations on MNIST & CIFAR-10 for Add vs Concat skips",
      "Varied layers skipped, skip count, BatchNorm, and Dropout",
    ],
    outcome:
      "Found that skipping more layers improved accuracy for deeper nets under the studied setups.",
    metrics: [
      { value: "2", label: "datasets" },
      { value: "Add/Concat", label: "variants" },
    ],
    stack: ["PyTorch", "Deep Learning"],
  },
  {
    id: "nlp-annotation",
    title: "NLP Annotation Platform",
    company: "GFactors",
    period: "2021 – 2022",
    theme: "Platform",
    hook: "Label text. Train models. Ship inference.",
    problem:
      "NLP training needed span-level tagging, sentiment, and online inference — without a fragmented toolchain.",
    approach: [
      "Full-stack annotation UI (sentence spans, tags, sentiment)",
      "MongoDB + PostgreSQL APIs; Dockerized NER / classification / sentiment workers",
      "NLP recommender (TF, Sklearn, spaCy, Flask)",
    ],
    outcome:
      "Annotation → model → containerized inference loop used for training data and online predictions.",
    metrics: [
      { value: "3", label: "model types" },
      { value: "Docker", label: "inference" },
    ],
    stack: ["Flask", "spaCy", "MongoDB", "PostgreSQL", "Docker"],
  },
  {
    id: "malicious-urls",
    title: "Malicious URL Detection",
    company: "Infosys Summer of Ideas",
    period: "2020",
    theme: "Leadership",
    hook: "800 of 200,000 — then the finals.",
    problem:
      "Detect malicious URLs under ideathon constraints; ship something measurable, not a notebook.",
    approach: [
      "Compared RF, NB, SVM, Trees, KNN, XGBoost",
      "Led the team to finals; shipped Flask demo",
    ],
    outcome: "94% test accuracy, 7.96% FNR on the launched model site.",
    metrics: [
      { value: "800/200K", label: "selected" },
      { value: "94%", label: "accuracy" },
      { value: "7.96%", label: "FNR" },
    ],
    stack: ["Sklearn", "Flask", "XGBoost"],
  },
];

export const themes = ["All", "AI", "Systems", "Platform", "Research", "Leadership"] as const;
