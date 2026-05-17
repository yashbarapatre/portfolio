import { profile } from "@/lib/profile";

export function Footer() {
  return (
    <footer className="border-t border-[color:var(--border)] py-8">
      <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[color:var(--muted)]">
        <span>
          © {new Date().getFullYear()} {profile.name}. Built with Next.js,
          Tailwind, and Framer Motion.
        </span>
        <span>designed & developed in the open.</span>
      </div>
    </footer>
  );
}
