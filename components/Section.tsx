import { ReactNode } from "react";

type SectionProps = {
  id?: string;
  className?: string;
  children: ReactNode;
};

export function Section({ id, className = "", children }: SectionProps) {
  return (
    <section
      id={id}
      className={`w-full max-w-6xl mx-auto px-6 md:px-8 lg:px-10 py-16 md:py-20 ${className}`}
    >
      {children}
    </section>
  );
}

