"use client";

import { useCallback, useState } from "react";
import { AwardsList, EducationList } from "@/components/EducationAwards";
import { CareerTimeline } from "@/components/CareerTimeline";
import { ExperienceList } from "@/components/ExperienceList";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { ImpactMetrics } from "@/components/ImpactMetrics";
import { Nav } from "@/components/Nav";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Section } from "@/components/Section";
import { SkillsGrid } from "@/components/SkillsGrid";
import { StoryExplorer } from "@/components/StoryExplorer";
import { awards } from "@/data/awards";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

export function HomeClient() {
  const [storyId, setStoryId] = useState("jira-ai-fields");
  const [storyKey, setStoryKey] = useState(0);

  const jumpToStory = useCallback((id: string) => {
    setStoryId(id);
    setStoryKey((k) => k + 1);
    document.getElementById("stories")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <>
      <Nav />
      <Hero />

      <div className="mx-auto max-w-4xl space-y-24 px-6 pb-24">
        <Section
          id="impact"
          title="Impact"
          subtitle="Click a metric to open its story."
        >
          <ImpactMetrics onSelect={jumpToStory} />
        </Section>

        <Section
          id="stories"
          title="Stories"
          subtitle="Filter by theme. Step through problem → approach → outcome."
        >
          <StoryExplorer key={storyKey} initialId={storyId} />
        </Section>

        <Section id="timeline" title="Path" subtitle="Now → 2018, condensed.">
          <CareerTimeline />
        </Section>

        <Section
          id="experience"
          title="Roles"
          subtitle="Company filter · expand for bullets."
        >
          <ExperienceList jobs={experience} />
        </Section>

        <Section id="skills" title="Stack">
          <SkillsGrid categories={skills} />
        </Section>

        <Section
          id="projects"
          title="Archives"
          subtitle="Earlier research & builds from campus resumes."
        >
          <ProjectGrid projects={projects} />
        </Section>

        <Section id="education" title="Education">
          <EducationList items={education} />
        </Section>

        <Section id="awards" title="Recognition">
          <AwardsList items={awards} />
        </Section>

        <Footer />
      </div>
    </>
  );
}
