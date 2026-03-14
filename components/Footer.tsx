import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-secondary/20 mt-16">
      <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-10 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-accent/70">
        <p className="tracking-wide">
          © {new Date().getFullYear()} Your Name. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <Link
            href="#"
            className="hover:text-secondary transition-colors"
          >
            Twitter
          </Link>
          <Link
            href="#"
            className="hover:text-secondary transition-colors"
          >
            LinkedIn
          </Link>
          <Link
            href="#"
            className="hover:text-secondary transition-colors"
          >
            GitHub
          </Link>
          <Link
            href="mailto:hello@example.com"
            className="hover:text-secondary transition-colors"
          >
            Email
          </Link>
        </div>
      </div>
    </footer>
  );
}

