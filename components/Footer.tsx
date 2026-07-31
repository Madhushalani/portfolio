import { Facebook, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative border-t border-line/70 md:pl-6 lg:pl-10">
      <div className="section-shell !py-14">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-lg font-semibold text-ink">
              Madhushalani Ramasamy <span className="text-pulse">.</span>
            </p>
            <p className="mt-2 max-w-xs text-sm text-ink-muted">{profile.title}</p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="rounded-full border border-line p-3 text-ink-muted transition-colors hover:border-pulse/60 hover:text-pulse"
            >
              <Mail size={16} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-full border border-line p-3 text-ink-muted transition-colors hover:border-pulse/60 hover:text-pulse"
            >
              <Github size={16} />
            </a>
            <a
              href={profile.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="rounded-full border border-line p-3 text-ink-muted transition-colors hover:border-pulse/60 hover:text-pulse"
            >
              <Instagram size={16} />
            </a>
            <a
              href={profile.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="rounded-full border border-line p-3 text-ink-muted transition-colors hover:border-pulse/60 hover:text-pulse"
            >
              <Facebook size={16} />
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-line p-3 text-ink-muted transition-colors hover:border-pulse/60 hover:text-pulse"
            >
              <Linkedin size={16} />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-line/70 pt-6 text-xs text-ink-faint sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p className="font-mono">Built with Next.js, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
