"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "../section-heading";
import { experience } from "@/lib/profile";

export function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading number="02" title="Experience" />
        <ol className="relative border-l border-[color:var(--border)] ml-3 space-y-12">
          {experience.map((item, i) => (
            <motion.li
              key={item.company + item.period}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="pl-8 relative"
            >
              <span className="absolute -left-[7px] top-2 size-3 rounded-full bg-[color:var(--accent)] ring-4 ring-background" />
              <div className="font-mono text-xs text-[color:var(--accent)] mb-1">
                {item.period} · {item.location}
              </div>
              <h3 className="text-lg font-semibold">
                {item.role}{" "}
                <span className="text-[color:var(--muted)] font-normal">
                  @ {item.company}
                </span>
              </h3>
              <ul className="mt-3 space-y-2 max-w-2xl text-[color:var(--muted)] leading-relaxed">
                {item.highlights.map((h, j) => (
                  <li key={j} className="relative pl-5">
                    <span className="absolute left-0 top-2.5 size-1.5 rounded-full bg-[color:var(--accent)]/70" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 text-xs font-mono rounded border border-[color:var(--border)] text-[color:var(--muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
