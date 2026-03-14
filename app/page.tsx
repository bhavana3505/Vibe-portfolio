import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Section } from "../components/Section";
import { NewsletterForm } from "../components/NewsletterForm";
import { ProjectCard } from "../components/ProjectCard";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <Section className="pt-20 md:pt-24 flex flex-col-reverse gap-12 md:flex-row md:items-center">
          <div className="flex-1 space-y-6">
            <p className="font-script text-xl md:text-2xl text-secondary">
              Weekly notes from a curious builder.
            </p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl tracking-[0.15em] uppercase leading-snug">
              Hi, I&apos;m [Name]. <br />
              I build things, explore ideas,
              <br />
              and share what I learn.
            </h1>
            <p className="max-w-xl text-sm md:text-base text-accent/80 leading-relaxed">
              This is a space for experiments, deep dives, and honest
              reflections on building products, exploring ideas, and learning
              in public. Everything here is a work in progress—by design.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-full border border-secondary bg-secondary px-6 py-3 text-xs md:text-sm font-semibold uppercase tracking-[0.25em] text-primary hover:bg-primary hover:text-secondary hover:border-secondary transition-colors"
              >
                View Featured Work
              </a>
              <a
                href="#newsletter"
                className="inline-flex items-center justify-center rounded-full border border-secondary/60 bg-primary px-6 py-3 text-xs md:text-sm font-semibold uppercase tracking-[0.25em] text-secondary hover:bg-secondary hover:text-primary transition-colors"
              >
                Get Weekly Notes
              </a>
            </div>
          </div>
          <div className="flex-1">
            <div className="relative mx-auto h-64 w-64 md:h-80 md:w-80 rounded-[2.5rem] border border-secondary/40 bg-gradient-to-br from-secondary/10 via-primary to-secondary/40 shadow-soft">
              <div className="absolute inset-4 rounded-[2rem] border border-secondary/40" />
              <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-2">
                <p className="text-xs uppercase tracking-[0.3em] text-accent/60">
                  Portfolio Snapshot
                </p>
                <p className="font-heading text-lg uppercase tracking-[0.2em] text-accent">
                  Crafted for clarity,
                  <br />
                  curiosity, and momentum.
                </p>
              </div>
            </div>
          </div>
        </Section>

        <Section className="border-y border-secondary/20 bg-primary/60">
          <div className="grid gap-10 md:grid-cols-[1.2fr,1fr] items-start">
            <div className="space-y-4">
              <h2 className="font-heading text-2xl md:text-3xl tracking-[0.2em] uppercase">
                Short Introduction
              </h2>
              <p className="text-sm md:text-base text-accent/80 leading-relaxed">
                I&apos;m a multidisciplinary maker who enjoys working across
                design, front-end development, and storytelling. I care about
                building interfaces that feel intentional, thoughtful, and
                quietly opinionated—interfaces that get out of the way and let
                the work speak for itself.
              </p>
              <p className="text-sm md:text-base text-accent/80 leading-relaxed">
                This portfolio is a living archive of projects, experiments, and
                small bets. Some are polished. Others are rough edges and
                sketches. All of them are stepping stones toward better
                questions and more interesting answers.
              </p>
            </div>
            <div className="space-y-4 border border-secondary/25 rounded-3xl p-6 md:p-7 bg-primary/80 shadow-soft">
              <p className="font-script text-xl text-secondary">
                A place for people who like to think in public.
              </p>
              <p className="text-sm text-accent/75 leading-relaxed">
                Every week, I share a concise email with one idea, one
                experiment, and one recommendation. No noise. Just thoughtful
                signals for people building their own paths.
              </p>
              <a
                href="#newsletter"
                className="inline-flex items-center justify-center rounded-full border border-secondary/60 bg-primary px-5 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-secondary hover:bg-secondary hover:text-primary transition-colors"
              >
                Preview the newsletter
              </a>
            </div>
          </div>
        </Section>

        <Section id="projects" className="space-y-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-heading text-2xl md:text-3xl tracking-[0.2em] uppercase">
                Featured Projects
              </h2>
              <p className="mt-2 text-sm md:text-base text-accent/75 max-w-xl">
                A rotating selection of experiments, products, and prototypes.
                Each one is a snapshot of what I was curious about at the time.
              </p>
            </div>
            <a
              href="/projects"
              className="hidden md:inline-flex items-center justify-center rounded-full border border-secondary/60 bg-primary px-5 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-secondary hover:bg-secondary hover:text-primary transition-colors"
            >
              View All Projects
            </a>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <ProjectCard
              title="Signal Studio"
              description="A minimalist dashboard concept for tracking the small signals that shape long-term decisions."
              tech="Next.js, Tailwind CSS, Design Systems"
            />
            <ProjectCard
              title="Field Notes"
              description="A collection-style interface for capturing observations, sketches, and in-progress ideas."
              tech="React, UI Architecture, Prototyping"
            />
            <ProjectCard
              title="Night Shift"
              description="An experimental landing page built around motion, rhythm, and late-night creative energy."
              tech="Framer Motion, Visual Design, Storytelling"
            />
          </div>
        </Section>

        <Section id="newsletter" className="space-y-8">
          <div className="space-y-3">
            <p className="font-script text-xl text-secondary">
              A short letter, once a week.
            </p>
            <h2 className="font-heading text-2xl md:text-3xl tracking-[0.2em] uppercase">
              Subscribe to the newsletter
            </h2>
            <p className="max-w-xl text-sm md:text-base text-accent/80 leading-relaxed">
              Get one email every week with distilled lessons from building,
              writing, and exploring new ideas. No algorithms, no spam—just a
              quiet, thoughtful note in your inbox.
            </p>
          </div>
          <NewsletterForm />
        </Section>
      </main>

      <Footer />
    </div>
  );
}

