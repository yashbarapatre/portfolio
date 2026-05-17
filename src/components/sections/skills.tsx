"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "../section-heading";
import { skills } from "@/lib/profile";

export function Skills() {
  const groups = Object.entries(skills);

  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading number="04" title="Skills & Tools" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {groups.map(([group, items], i) => (
            <motion.div
              key={group}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 hover:border-[color:var(--accent)]/60 transition"
            >
              <div className="font-mono text-xs text-[color:var(--accent)] mb-3">
                {group.toLowerCase()}
              </div>
              <ul className="space-y-1.5 text-sm">
                {items.map((s) => (
                  <li key={s} className="text-foreground/90">
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
