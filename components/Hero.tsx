"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 md:pl-6 lg:pl-10"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-grid-fade opacity-60"
      />
      <div
        aria-hidden
        className="absolute -left-32 top-1/3 h-72 w-72 rounded-full bg-pulse/20 blur-[110px]"
      />
      <div
        aria-hidden
        className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-signal/10 blur-[120px]"
      />

      <div className="section-shell relative grid items-center gap-16 !py-0 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="eyebrow">Health ICT &middot; Web Development</span>

          <h1 className="mt-5 font-display text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>

          <p className="mt-5 max-w-xl font-body text-base text-ink-muted sm:text-lg">
            {profile.title}
          </p>

          <p className="mt-6 max-w-xl font-body text-sm leading-relaxed text-ink-muted/90 sm:text-base">
            {profile.tagline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn-primary">
              View Projects <ArrowRight size={16} />
            </a>
            <a href={profile.cvPath} download className="btn-ghost">
              Download CV <Download size={16} />
            </a>
            <a href="#contact" className="btn-ghost">
              Contact Me <Mail size={16} />
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-10 gap-y-4 font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">
            <span>Gampaha Wickramarachchi University</span>
            <span className="text-pulse">2020/2021 &mdash; Present</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="animate-floatY">
            <div className="glass glass-hover relative aspect-[4/5] w-full overflow-hidden rounded-[28px] p-3">
              <div className="relative h-full w-full overflow-hidden rounded-[20px] border border-line/60 bg-panel2">
                <Image
                  src="/images/profile.jpg"
                  alt={`${profile.name} profile photo`}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep/80 via-transparent to-transparent" />
              </div>

              <svg
                className="pointer-events-none absolute bottom-6 left-6 right-6 opacity-70"
                viewBox="0 0 300 40"
                fill="none"
              >
                <path
                  d="M0 20 H100 L112 4 L128 36 L140 12 L152 20 H300"
                  stroke="#34E8C4"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="glass absolute -left-6 bottom-8 hidden w-44 rounded-2xl p-4 sm:block"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
              Status
            </p>
            <p className="mt-1 flex items-center gap-2 font-mono text-xs text-pulse">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pulse opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-pulse" />
              </span>
              Open to Internships
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="glass absolute -right-4 top-6 rounded-2xl px-4 py-3"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
              Focus
            </p>
            <p className="mt-1 font-body text-xs font-medium text-ink">Health &times; Technology</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
