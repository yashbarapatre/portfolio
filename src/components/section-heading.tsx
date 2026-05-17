"use client";

import { motion } from "framer-motion";

export function SectionHeading({
  number,
  title,
}: {
  number: string;
  title: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      className="flex items-center gap-4 mb-10"
    >
      <span className="font-mono text-sm text-[color:var(--accent)]">
        {number}.
      </span>
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
        {title}
      </h2>
      <div className="flex-1 h-px bg-[color:var(--border)]" />
    </motion.div>
  );
}
