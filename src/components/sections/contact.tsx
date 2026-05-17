"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { SectionHeading } from "../section-heading";
import { profile } from "@/lib/profile";

export function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <SectionHeading number="06" title="Get in Touch" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-[color:var(--muted)] text-lg leading-relaxed">
            I'm currently open to new opportunities, interesting collaborations,
            and good conversations. If you have something in mind — or just want
            to say hello — my inbox is the fastest way to reach me.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="mt-10 inline-flex items-center gap-3 px-6 py-3 rounded-md bg-[color:var(--accent)] text-white text-sm font-medium hover:opacity-90 transition glow"
          >
            <Mail className="size-4" />
            {profile.email}
          </a>

          <div className="mt-8 flex items-center justify-center gap-5 text-[color:var(--muted)]">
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}
