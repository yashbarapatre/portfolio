"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "../section-heading";
import { profile } from "@/lib/profile";

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading number="01" title="About" />
        <div className="grid md:grid-cols-3 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2 space-y-5 text-[color:var(--muted)] leading-relaxed"
          >
            {profile.about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 font-mono text-sm"
          >
            <div className="space-y-3">
              <Row k="location" v={profile.location} />
              <Row k="role" v={profile.role} />
              <Row k="experience" v={`${profile.yearsOfExperience}+ years`} />
              <Row k="status" v="building @ eBay" accent />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Row({
  k,
  v,
  accent,
}: {
  k: string;
  v: string;
  accent?: boolean;
}) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-[color:var(--muted)]">{k}</span>
      <span className={accent ? "text-[color:var(--accent)]" : "text-foreground"}>
        {v}
      </span>
    </div>
  );
}
