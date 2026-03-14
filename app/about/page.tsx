import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { Section } from "../../components/Section";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Section className="pt-20 md:pt-24 space-y-8">
          <div className="space-y-4">
            <p className="font-script text-xl text-secondary">
              A bit of context behind the work.
            </p>
            <h1 className="font-heading text-3xl md:text-4xl tracking-[0.2em] uppercase">
              About the person behind the pixels
            </h1>
            <p className="max-w-2xl text-sm md:text-base text-accent/80 leading-relaxed">
              This is a placeholder introduction. Imagine a concise story about
              how curiosity, design, and technology intersect in this person&apos;s
              life. It touches on what they value, how they work, and the types
              of problems they enjoy solving.
            </p>
            <p className="max-w-2xl text-sm md:text-base text-accent/80 leading-relaxed">
              The details can include a mix of professional milestones, personal
              interests, and guiding principles—everything that adds texture to
              the projects on this site and the ideas shared in the newsletter.
            </p>
          </div>
        </Section>

        <Section className="border-y border-secondary/20 bg-primary/70 space-y-8">
          <div className="space-y-2">
            <h2 className="font-heading text-2xl md:text-3xl tracking-[0.2em] uppercase">
              Skills &amp; Focus Areas
            </h2>
            <p className="max-w-2xl text-sm md:text-base text-accent/80 leading-relaxed">
              A snapshot of the tools, disciplines, and themes that currently
              shape the work.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-secondary/25 bg-primary/90 p-6 shadow-soft space-y-3">
              <h3 className="font-heading text-lg tracking-[0.2em] uppercase">
                Design
              </h3>
              <ul className="space-y-2 text-sm text-accent/80">
                <li>Interface &amp; interaction design</li>
                <li>Design systems &amp; component libraries</li>
                <li>Visual storytelling &amp; art direction</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-secondary/25 bg-primary/90 p-6 shadow-soft space-y-3">
              <h3 className="font-heading text-lg tracking-[0.2em] uppercase">
                Front-End
              </h3>
              <ul className="space-y-2 text-sm text-accent/80">
                <li>Next.js &amp; modern React</li>
                <li>Clean, component-based architectures</li>
                <li>Responsive, accessible experiences</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-secondary/25 bg-primary/90 p-6 shadow-soft space-y-3">
              <h3 className="font-heading text-lg tracking-[0.2em] uppercase">
                Strategy
              </h3>
              <ul className="space-y-2 text-sm text-accent/80">
                <li>Product thinking &amp; roadmap shaping</li>
                <li>Content &amp; narrative framing</li>
                <li>Experimentation &amp; learning loops</li>
              </ul>
            </div>
          </div>
        </Section>

        <Section className="space-y-8">
          <div className="space-y-2">
            <h2 className="font-heading text-2xl md:text-3xl tracking-[0.2em] uppercase">
              Journey &amp; Milestones
            </h2>
            <p className="max-w-2xl text-sm md:text-base text-accent/80 leading-relaxed">
              A simple, high-level timeline of how things evolved. All entries
              are placeholders you can later replace with real dates and
              stories.
            </p>
          </div>
          <div className="relative border-l border-secondary/30 pl-6 space-y-8">
            <div className="absolute left-0 top-1 h-4 w-4 -translate-x-1/2 rounded-full border border-secondary bg-primary" />
            <div className="space-y-1">
              <p className="text-[0.7rem] uppercase tracking-[0.3em] text-secondary/80">
                YEAR • FOUNDATION
              </p>
              <h3 className="font-heading text-lg tracking-[0.18em] uppercase">
                First steps into design &amp; code
              </h3>
              <p className="text-sm text-accent/80 leading-relaxed">
                A placeholder story about tinkering with early projects, learning
                the basics, and realizing that the web is a powerful medium for
                expression and problem-solving.
              </p>
            </div>

            <div className="relative space-y-1">
              <div className="absolute -left-[1.45rem] top-1 h-3 w-3 rounded-full border border-secondary bg-primary" />
              <p className="text-[0.7rem] uppercase tracking-[0.3em] text-secondary/80">
                YEAR • CRAFT
              </p>
              <h3 className="font-heading text-lg tracking-[0.18em] uppercase">
                Building things for real people
              </h3>
              <p className="text-sm text-accent/80 leading-relaxed">
                A placeholder about shipping products, collaborating with others,
                and learning how to balance ambition with clarity, constraints,
                and timelines.
              </p>
            </div>

            <div className="relative space-y-1">
              <div className="absolute -left-[1.45rem] top-1 h-3 w-3 rounded-full border border-secondary bg-primary" />
              <p className="text-[0.7rem] uppercase tracking-[0.3em] text-secondary/80">
                YEAR • EXPLORATION
              </p>
              <h3 className="font-heading text-lg tracking-[0.18em] uppercase">
                Learning in public
              </h3>
              <p className="text-sm text-accent/80 leading-relaxed">
                A placeholder about sharing work, writing, and ideas more
                openly—using this portfolio and newsletter as a home base for
                those explorations.
              </p>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}

