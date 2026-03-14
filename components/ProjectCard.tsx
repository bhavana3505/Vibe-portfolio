type ProjectCardProps = {
  title: string;
  description: string;
  tech: string;
  href?: string;
};

export function ProjectCard({ title, description, tech, href }: ProjectCardProps) {
  const Tag = href ? "a" : "div";

  return (
    <Tag
      href={href}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-secondary/30 bg-primary/40 shadow-soft hover:-translate-y-2 hover:shadow-[0_22px_60px_rgba(15,23,42,0.9)] transition-all duration-300"
    >
      <div className="aspect-video w-full bg-gradient-to-br from-secondary/10 via-primary to-secondary/30" />
      <div className="flex flex-1 flex-col gap-4 px-6 py-6 md:px-7 md:py-7">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-heading text-xl tracking-[0.2em] uppercase text-accent">
            {title}
          </h3>
          <span className="rounded-full border border-secondary/40 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-secondary">
            Case Study
          </span>
        </div>
        <p className="text-sm md:text-base text-accent/80 leading-relaxed">
          {description}
        </p>
        <div className="mt-2 flex flex-wrap gap-2 text-[0.7rem] uppercase tracking-[0.2em] text-accent/70">
          {tech.split(",").map((item) => (
            <span
              key={item.trim()}
              className="rounded-full border border-secondary/40 px-3 py-1 bg-primary"
            >
              {item.trim()}
            </span>
          ))}
        </div>
        {href && (
          <div className="mt-4 flex items-center justify-between pt-2 text-xs font-semibold uppercase tracking-[0.25em] text-secondary group-hover:text-accent">
            <span>View Project</span>
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </div>
        )}
      </div>
    </Tag>
  );
}

