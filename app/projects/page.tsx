import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { Section } from "../../components/Section";
import { ProjectCard } from "../../components/ProjectCard";

const projects = [
  {
    title: "Signal Studio",
    description:
      "A minimal, high-contrast interface for tracking small signals that influence long-term decisions.",
    tech: "Next.js, Tailwind CSS, Design Systems"
  },
  {
    title: "Field Notes",
    description:
      "A lightweight canvas for capturing observations, sketches, and in-progress thoughts.",
    tech: "React, Component Design, UX Writing"
  },
  {
    title: "Night Shift",
    description:
      "An atmospheric landing page concept inspired by late-night creative sessions.",
    tech: "Animations, Visual Design, Storytelling"
  },
  {
    title: "Atlas Board",
    description:
      "A planning board for mapping projects, themes, and seasons across the year.",
    tech: "Information Architecture, UI Strategy"
  },
  {
    title: "Loop Library",
    description:
      "A collection of reusable interface patterns focused on rhythm, pacing, and readability.",
    tech: "Design Systems, Pattern Libraries"
  },
  {
    title: "Studio Index",
    description:
      "A structured index page for surfacing deep dives, essays, and long-form explorations.",
    tech: "Content Design, Layout Systems"
  }
];

export default function ProjectsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Section className="pt-20 md:pt-24 space-y-6">
          <p className="font-script text-xl text-secondary">
            A snapshot of things built, explored, and refined.
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="space-y-3">
              <h1 className="font-heading text-3xl md:text-4xl tracking-[0.2em] uppercase">
                Projects &amp; Experiments
              </h1>
              <p className="max-w-2xl text-sm md:text-base text-accent/80 leading-relaxed">
                All projects here are placeholders. Swap them with real work
                whenever you&apos;re ready—case studies, prototypes, experiments,
                or anything else that represents how you think and build.
              </p>
            </div>
            <p className="max-w-sm text-xs md:text-sm text-accent/70 leading-relaxed">
              You can link each card to a live demo, GitHub repository, or
              in-depth case study once those are available.
            </p>
          </div>
        </Section>

        <Section className="pt-0 space-y-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard
                key={project.title}
                title={project.title}
                description={project.description}
                tech={project.tech}
                href="#"
              />
            ))}
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}

