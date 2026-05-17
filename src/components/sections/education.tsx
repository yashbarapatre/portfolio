"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { SectionHeading } from "../section-heading";
import { education } from "@/lib/profile";

export function Education() {
  return (
    <section id="education" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading number="03" title="Education" />
        <div className="grid md:grid-cols-2 gap-5">
          {education.map((e, i) => (
            <motion.div
              key={e.school}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 hover:border-[color:var(--accent)]/60 transition"
            >
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-md border border-[color:var(--border)] bg-background">
                  <GraduationCap className="size-5 text-[color:var(--accent)]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-mono text-xs text-[color:var(--accent)] mb-1">
                    {e.period} · {e.location}
                  </div>
                  <h3 className="text-base font-semibold">{e.school}</h3>
                  <p className="mt-1 text-sm text-[color:var(--muted)]">
                    {e.degree}
                    {e.detail ? ` · ${e.detail}` : ""}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
