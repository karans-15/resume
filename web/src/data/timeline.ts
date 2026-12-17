import type { TimelineEvent } from "./types";

/**
 * Consistent shape for every entry:
 *   title  → "{Org} · {Role}"
 *   detail → short highlights joined with ·
 * Order: newest first.
 */
export const timeline: TimelineEvent[] = [
  {
    id: "atlassian",
    year: "2025–now",
    title: "Atlassian · Software Engineer II",
    detail: "Jira AI Suggested Fields · notifications · DoS agent",
    org: "atlassian",
  },
  {
    id: "uber-seii",
    year: "2024–25",
    title: "Uber · Software Engineer II",
    detail: "GenAI content validation · 86% cost cut · Meetup talk",
    org: "uber",
  },
  {
    id: "uber-sei",
    year: "2023–24",
    title: "Uber · Software Engineer I",
    detail: "300K QPS Go library · MySQL migration · API p99",
    org: "uber",
  },
  {
    id: "uber-intern",
    year: "2022–23",
    title: "Uber · Software Engineering Intern",
    detail: "Full-stack · dashboards · APIs · onboarding UX",
    org: "uber",
  },
  {
    id: "gfactors",
    year: "2021–22",
    title: "GFactors · Full-stack Intern",
    detail: "NLP annotation platform · Dockerized inference",
    org: "gfactors",
  },
  {
    id: "jar",
    year: "2021–22",
    title: "Jar · Data Science Intern",
    detail: "SMS user profiling · analytics dashboard",
    org: "jar",
  },
  {
    id: "research",
    year: "2021",
    title: "BITS Pilani, Goa · Research",
    detail: "Lane boundary detection · skip-connection MLPs",
    org: "bits",
  },
  {
    id: "waves",
    year: "2020–21",
    title: "BITS Pilani, Goa · Events Head, Waves",
    detail: "Campus cultural fest leadership",
    org: "bits",
  },
  {
    id: "infosys",
    year: "2020",
    title: "Infosys Summer of Ideas · Team Lead",
    detail: "Malicious URL detection · finalist team",
    org: "infosys",
  },
  {
    id: "william",
    year: "2020",
    title: "William O'Neil · Front-end Intern",
    detail: "Responsive UI · site improvements",
    org: "william",
  },
  {
    id: "bits-start",
    year: "2018",
    title: "BITS Pilani, Goa · Dual Degree",
    detail: "B.E. Computer Science · M.Sc. Chemistry · MCN & INSPIRE",
    org: "bits",
  },
];
