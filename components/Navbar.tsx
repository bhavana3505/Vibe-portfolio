import Link from "next/link";

const navLinkBase =
  "text-sm md:text-base tracking-wide uppercase hover:text-secondary transition-colors";

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-secondary/20 bg-primary/95 backdrop-blur">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 md:px-8 lg:px-10 py-4">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="h-8 w-8 rounded-full border border-secondary flex items-center justify-center text-xs font-heading tracking-[0.25em] group-hover:bg-secondary group-hover:text-primary transition-colors">
            VP
          </div>
          <span className="font-heading text-lg tracking-[0.25em] uppercase">
            Name Here
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className={navLinkBase}>
            Home
          </Link>
          <Link href="/about" className={navLinkBase}>
            About
          </Link>
          <Link href="/projects" className={navLinkBase}>
            Projects
          </Link>
          <Link
            href="#newsletter"
            scroll={true}
            className="ml-4 rounded-full border border-secondary bg-secondary/10 px-4 py-2 text-xs md:text-sm font-semibold tracking-[0.2em] uppercase hover:bg-secondary hover:text-primary transition-colors"
          >
            Newsletter
          </Link>
        </div>
        <div className="md:hidden flex items-center gap-3">
          <Link
            href="#newsletter"
            scroll={true}
            className="rounded-full border border-secondary bg-secondary/10 px-4 py-2 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-secondary hover:text-primary transition-colors"
          >
            Join
          </Link>
        </div>
      </nav>
    </header>
  );
}

