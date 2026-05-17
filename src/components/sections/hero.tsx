"use client";

import { motion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { useEffect, useState } from "react";
import { profile } from "@/lib/profile";

function useTypewriter(words: string[], speed = 80, pause = 1600) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[i % words.length];
    const delay = deleting ? speed / 2 : speed;

    const t = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) {
          setTimeout(() => setDeleting(true), pause);
        }
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next.length === 0) {
          setDeleting(false);
          setI((v) => v + 1);
        }
      }
    }, delay);

    return () => clearTimeout(t);
  }, [text, deleting, i, words, speed, pause]);

  return text;
}

export function Hero() {
  const typed = useTypewriter(profile.roles);

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg pointer-events-none" />

      <div className="mx-auto max-w-6xl px-6 w-full grid lg:grid-cols-5 gap-12 items-center relative">
        <div className="lg:col-span-3">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-sm text-[color:var(--accent)] mb-5"
          >
            Hi — my name is
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05]"
          >
            {profile.name}.
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold text-[color:var(--muted)] leading-[1.1]"
          >
            <span className="cursor-blink">{typed}</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-7 max-w-xl text-base sm:text-lg text-[color:var(--muted)] leading-relaxed"
          >
            {profile.tagline}{" "}
            <span className="text-foreground">
              {profile.yearsOfExperience}+ years
            </span>{" "}
            of experience building production software end-to-end.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[color:var(--accent)] text-white text-sm font-medium hover:opacity-90 transition glow"
            >
              See my work
              <ArrowDown className="size-4 group-hover:translate-y-0.5 transition-transform" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[color:var(--border)] text-sm font-medium hover:border-[color:var(--accent)] transition"
            >
              <Mail className="size-4" />
              Get in touch
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 flex items-center gap-5 text-[color:var(--muted)]"
          >
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hover:text-foreground transition"
            >
              <GithubIcon className="size-5" />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hover:text-foreground transition"
            >
              <LinkedinIcon className="size-5" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="lg:col-span-2 flex justify-center lg:justify-end"
        >
          <PhotoFrame />
        </motion.div>
      </div>
    </section>
  );
}

function PhotoFrame() {
  return (
    <div className="relative">
      <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-[color:var(--accent)]/40 to-fuchsia-500/20 blur-2xl opacity-60" />
      <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] overflow-hidden">
        {/* Drop your photo at /public/profile.jpg — it will appear here. */}
        <div
          className="w-full h-full bg-center bg-cover"
          style={{ backgroundImage: "url('/profile.jpg')" }}
        >
          <div className="w-full h-full flex items-center justify-center text-[color:var(--muted)] font-mono text-xs text-center px-4">
            <div className="opacity-70 select-none">
              <div className="text-4xl mb-2 text-foreground/60">
                {profile.initials}
              </div>
              add /public/profile.jpg
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-3 -right-3 px-3 py-1.5 rounded-md bg-background border border-[color:var(--border)] font-mono text-xs">
        <span className="text-[color:var(--accent)]">●</span> currently @ eBay
      </div>
    </div>
  );
}
