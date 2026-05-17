"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function NavBar() {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md bg-background/70 border-b border-[color:var(--border)]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <a
          href="#top"
          className="font-mono text-sm tracking-tight hover:text-[color:var(--accent)] transition-colors"
        >
          <span className="text-[color:var(--accent)]">$</span> ~/portfolio
        </a>

        <div className="hidden md:flex items-center gap-7 text-sm">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[color:var(--muted)] hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          onClick={toggle}
          aria-label="Toggle theme"
          className="p-2 rounded-md border border-[color:var(--border)] hover:border-[color:var(--accent)] transition-colors"
        >
          {theme === "dark" ? (
            <Sun className="size-4" />
          ) : (
            <Moon className="size-4" />
          )}
        </button>
      </nav>
    </header>
  );
}
