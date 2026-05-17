"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/brand-icons";
import { SectionHeading } from "../section-heading";
import { projects } from "@/lib/profile";

export function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading number="05" title="Featured Projects" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="group relative rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 overflow-hidden hover:border-[color:var(--accent)]/60 transition"
            >
              <div
                className={`absolute inset-x-0 -top-24 h-40 bg-gradient-to-br ${p.accent} opacity-50 blur-3xl pointer-events-none group-hover:opacity-80 transition-opacity`}
              />
              <div className="relative flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">
                    {p.title}
                  </h3>
                  <div className="font-mono text-xs text-[color:var(--accent)] mt-1">
                    {p.period}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[color:var(--muted)]">
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${p.title} repository`}
                    className="hover:text-foreground transition"
                  >
                    <GithubIcon className="size-4" />
                  </a>
                  {p.href ? (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${p.title} live demo`}
                      className="hover:text-foreground transition"
                    >
                      <ArrowUpRight className="size-4" />
                    </a>
                  ) : null}
                </div>
              </div>

              <p className="relative mt-3 text-sm text-[color:var(--muted)] leading-relaxed">
                {p.description}
              </p>

              <div className="relative mt-5 flex flex-wrap gap-2">
                {p.stack.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 text-xs font-mono rounded border border-[color:var(--border)] text-[color:var(--muted)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
