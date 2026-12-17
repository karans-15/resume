import type { Metric } from "./types";

export const impactMetrics: Metric[] = [
  { value: "$231K", label: "Saved per year", context: "Rovo Chat", storyId: "rovo-chat-savings" },
  {
    value: "80%",
    label: "AI Suggestions acceptance",
    context: "Proactive · Jira",
    storyId: "jira-ai-fields",
  },
  {
    value: "90%",
    label: "Triage Agent acceptance",
    context: "Reactive · Jira",
    storyId: "jira-ai-fields",
  },
  { value: "86%", label: "LLM cost cut", context: "Uber GenAI", storyId: "uber-genai-validation" },
  { value: "300K", label: "QPS", context: "Go translation lib", storyId: "go-translation-lib" },
  { value: "$500K", label: "Archival savings", context: "Kafka pipelines", storyId: "archival-savings" },
  { value: "100+", label: "Teams on notifs", context: "Feature flags", storyId: "notification-platform" },
  { value: "1K+", label: "Daily agent uses", context: "DoS agent", storyId: "dos-agent" },
];
