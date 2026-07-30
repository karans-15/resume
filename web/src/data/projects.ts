import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "lane-detection",
    title: "Lane Boundary Detection",
    period: "Aug – Nov 2021",
    summary: "ERFNet semantic segmentation adapted for autonomous-driving lanes, plus an OpenCV labeling tool.",
    bullets: [
      "TensorFlow v2 ERFNet — architecture + hyperparameter tuning for lane boundaries",
      "OpenCV annotator: overlays, synthetic checks, prediction validation",
    ],
    tags: ["Deep Learning", "CV"],
    stack: ["TensorFlow", "OpenCV", "Python", "C++"],
    status: "archive",
  },
  {
    slug: "skip-connections",
    title: "Skip Connections in MLPs",
    period: "Oct 2021",
    summary: "Ablation study of Add vs Concat skips on MNIST and CIFAR-10 under BN and Dropout.",
    bullets: [
      "Varied depth skipped and skip count",
      "Deeper nets gained accuracy with more aggressive skipping in the studied setups",
    ],
    tags: ["Deep Learning", "Research"],
    stack: ["PyTorch"],
    status: "archive",
  },
  {
    slug: "furniture-cart",
    title: "Furniture Shopping Cart",
    period: "Jun 2021",
    summary: "Netlify storefront with Contentful CMS data and localStorage persistence.",
    bullets: ["HTML/CSS/JS cart flows", "Live Contentful products retained across refresh"],
    tags: ["Frontend"],
    stack: ["JavaScript", "Contentful", "Netlify"],
    status: "archive",
  },
  {
    slug: "nlp-recommender",
    title: "NLP Recommender + Annotation",
    period: "2021 – 2022",
    summary: "GFactors stack: recommender, span tagging UI, and Dockerized NER / sentiment / classification.",
    bullets: ["Flask + spaCy + Sklearn recommender", "MongoDB/PostgreSQL APIs", "Online inference workers"],
    tags: ["NLP", "Full-stack"],
    stack: ["Flask", "Docker", "spaCy"],
    status: "archive",
  },
];
