"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Facebook, Github, Instagram, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { profile } from "@/lib/data";
import Reference from "@/components/Reference";

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const contactItems = [
    { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone}` },
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: MapPin, label: "Location", value: profile.address, href: undefined },
    { icon: Github, label: "GitHub", value: "madhushalini-official", href: profile.github },
    {
      icon: Instagram,
      label: "Instagram",
      value: profile.instagram,
      href: profile.instagramUrl
    },
    {
      icon: Facebook,
      label: "Facebook",
      value: profile.facebook,
      href: profile.facebookUrl
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: profile.linkedin,
      href: profile.linkedinUrl
    }
  ];

  return (
    <section id="contact" className="section-shell">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="eyebrow"
      >
        Contact
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="section-heading mt-4"
      >
        Let&rsquo;s work together
      </motion.h2>

      <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col gap-4">
          {contactItems.map((item, i) => {
            const Icon = item.icon;
            const content = (
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="glass glass-hover flex items-center gap-4 rounded-xl px-5 py-4"
              >
                <div className="rounded-lg border border-line bg-panel2 p-2.5 text-pulse">
                  <Icon size={16} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-ink">{item.value}</p>
                </div>
              </motion.div>
            );
            return item.href ? (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                {content}
              </a>
            ) : (
              <div key={item.label}>{content}</div>
            );
          })}

          <Reference />
        </div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={onSubmit}
          className="glass rounded-2xl p-6 sm:p-8"
        >
          <div className="grid gap-5">
            <div>
              <label htmlFor="name" className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-faint">
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                value={form.name}
                onChange={onChange}
                placeholder="Your full name"
                className="mt-2 w-full rounded-lg border border-line bg-panel2 px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-pulse focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="email" className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-faint">
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                required
                value={form.email}
                onChange={onChange}
                placeholder="you@example.com"
                className="mt-2 w-full rounded-lg border border-line bg-panel2 px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-pulse focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="message" className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-faint">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={onChange}
                placeholder="Tell me about the opportunity or project..."
                className="mt-2 w-full resize-none rounded-lg border border-line bg-panel2 px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-pulse focus:outline-none"
              />
            </div>

            <button type="submit" disabled={status === "sending"} className="btn-primary justify-center">
              {status === "sending" ? "Sending..." : "Send Message"}
              <Send size={16} />
            </button>

            {status === "success" && (
              <p className="text-center font-mono text-xs text-pulse">
                Message sent — thank you for reaching out.
              </p>
            )}
            {status === "error" && (
              <p className="text-center font-mono text-xs text-signal">
                Something went wrong. Please email directly instead.
              </p>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  );
}
