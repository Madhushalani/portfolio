"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="section-shell">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="eyebrow"
      >
        Projects
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="section-heading mt-4"
      >
        Things I&rsquo;ve built
      </motion.h2>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="group glass glass-hover flex flex-col overflow-hidden rounded-2xl"
          >
            <div className="relative flex h-40 items-center justify-center overflow-hidden border-b border-line/70 bg-panel2">
              {project.image ? (
                <div className="absolute inset-0">
                  <Image
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <svg
                  className="opacity-40 transition-transform duration-500 group-hover:scale-110"
                  width="140"
                  height="36"
                  viewBox="0 0 140 36"
                  fill="none"
                >
                  <path
                    d="M0 18 H44 L52 4 L62 32 L70 12 L78 18 H140"
                    stroke="#34E8C4"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
              <span className="absolute bottom-3 right-3 font-mono text-[10px] uppercase tracking-widest text-ink-faint">
                Preview
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-base font-medium text-ink">{project.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 font-mono text-xs text-ink-muted transition-colors hover:border-pulse/60 hover:text-pulse"
                >
                  <Github size={14} /> Code
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-pulse/10 px-4 py-2 font-mono text-xs text-pulse transition-colors hover:bg-pulse/20"
                >
                  <ExternalLink size={14} /> Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
