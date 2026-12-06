"use client";

import { ExternalLink, Code2, Lock } from "lucide-react";
import { SectionHeading, Badge } from "@/components/ui/badge";
import Image from "next/image";
import { motion } from "framer-motion";

type AccentColor = "accent" | "secondary" | "tertiary" | "quaternary";

type Project = {
  id: string;
  number: string;
  name: string;
  category: string;
  highlights: string[];
  techStack: string[];
  previewImage: string;
  previewUrl: string;
  liveUrl: string;
  githubUrl: string;
  accentColor: AccentColor;
};

const PROJECTS: Project[] = [
  {
    id: "planex",
    number: "01",
    name: "Planex",
    category: "Full-Stack · LLM Pipeline",
    highlights: [
      "Built a 4-stage LLM pipeline (Groq, Gemini) for requirements, DB schema, API spec and folders; Zod-validated.",
      "Moved generation into BullMQ workers; the API returns a job ID in 33ms instead of blocking 10.7s on the LLM call.",
      "Added a two-tier Redis cache; hits return in 29ms vs 10.7s cold, about 360x faster (p50).",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "BullMQ",
      "Groq",
      "Gemini",
    ],
    previewImage: "/Images/planex.png",
    previewUrl: "planex-one.vercel.app",
    liveUrl: "https://planex-one.vercel.app",
    githubUrl: "https://github.com/parag0811/planex",
    accentColor: "accent",
  },
  {
    id: "quick-split",
    number: "02",
    name: "Quick Split",
    category: "Full-Stack · WebSockets · AI",
    highlights: [
      "Built a real-time expense-splitting app: members join rooms via NextAuth and balances update live over WebSockets.",
      "Used Groq to turn plain-language messages into expense splits via a REST endpoint with flexible split modes.",
      "Served anomaly detection (AUC 0.71) and settlement risk (AUC 0.69) models via FastAPI, both k-fold validated.",
    ],
    techStack: [
      "Next.js",
      "JavaScript",
      "Node.js",
      "MongoDB",
      "WebSockets",
      "FastAPI",
      "Groq",
    ],
    previewImage: "/Images/qs.png",
    previewUrl: "quick-split-gamma.vercel.app",
    liveUrl: "https://quick-split-gamma.vercel.app",
    githubUrl: "https://github.com/parag0811/Quick-Split",
    accentColor: "quaternary",
  },
  {
    id: "campus-vibe",
    number: "03",
    name: "Campus Vibe",
    category: "Full-Stack · Cloud Storage",
    highlights: [
      "Built a centralized college event platform with student RSVPs and organizer publishing dashboards.",
      "Integrated Brevo API to automate dynamic RSVP confirmation emails and event notifications.",
      "Built a secure image upload pipeline using AWS S3 pre-signed URLs for event posters.",
    ],
    techStack: [
      "Next.js",
      "Express.js",
      "MongoDB",
      "AWS S3",
      "Brevo",
      "Tailwind CSS",
    ],
    previewImage: "/Images/cv.png",
    previewUrl: "campus-vibe-lyart.vercel.app",
    liveUrl: "https://campus-vibe-lyart.vercel.app",
    githubUrl: "https://github.com/parag0811/Campus-Vibe-",
    accentColor: "secondary",
  },
];

const dotMap: Record<AccentColor, string> = {
  accent: "bg-accent",
  secondary: "bg-secondary",
  tertiary: "bg-tertiary",
  quaternary: "bg-quaternary",
};

export function Projects() {
  return (
    <section
      id="projects"
      className="border-b-2 border-foreground bg-muted/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="My Work"
          eyebrowColor="secondary"
          title="Featured Projects"
          description="Production-grade full-stack platforms and AI-powered systems I've built and deployed."
        />

        {/* Quick jump navigation */}
        <nav className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {PROJECTS.map((project) => (
            <a
              key={project.id}
              href={`#${project.id}`}
              className="inline-flex items-center gap-2 rounded-full border-2 border-foreground/15 bg-card px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 hover:border-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/40"
            >
              <span className="font-mono text-[11px] text-muted-foreground">
                {project.number}
              </span>
              <span>{project.name}</span>
            </a>
          ))}
        </nav>

        <div className="mt-12 space-y-8 sm:space-y-10">
          {PROJECTS.map((project, index) => {
            const isReversed = index % 2 === 1;

            return (
              <motion.article
                key={project.id}
                id={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-[var(--radius-lg)] border-2 border-foreground bg-card p-6 shadow-[var(--shadow-pop)] transition-shadow duration-300 sm:p-7"
              >
                <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-9">
                  {/* Preview */}
                  <div
                    className={[
                      "lg:col-span-5",
                      isReversed ? "lg:order-2" : "lg:order-1",
                    ].join(" ")}
                  >
                    <div className="group overflow-hidden rounded-[var(--radius-md)] border-2 border-foreground bg-card">
                      <div className="flex items-center gap-2 border-b-2 border-foreground/10 bg-muted px-3 py-2">
                        <Lock
                          size={11}
                          className="shrink-0 text-muted-foreground"
                        />
                        <span className="truncate font-mono text-[11px] text-muted-foreground">
                          {project.previewUrl}
                        </span>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.name}`}
                          className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-card hover:text-foreground focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/40"
                        >
                          <ExternalLink size={12} strokeWidth={2.2} />
                        </a>
                      </div>

                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted/60">
                        <Image
                          src={project.previewImage}
                          alt={`${project.name} preview`}
                          fill
                          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          sizes="(max-width: 1024px) 100vw, 40vw"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Details */}
                  <div
                    className={[
                      "flex flex-col lg:col-span-7",
                      isReversed ? "lg:order-1" : "lg:order-2",
                    ].join(" ")}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-muted-foreground">
                        {project.number}
                      </span>
                      <Badge
                        color={project.accentColor}
                        className="px-2.5 py-0.5 text-[10px]"
                      >
                        {project.category}
                      </Badge>
                      <span className="ml-auto inline-flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground">
                        <span className="h-1.5 w-1.5 rounded-full bg-quaternary" />
                        Live
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-2xl font-extrabold tracking-tight text-foreground">
                      {project.name}
                    </h3>

                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-foreground/80">
                      {project.highlights.map((bullet, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span
                            className={[
                              "mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full",
                              dotMap[project.accentColor],
                            ].join(" ")}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap items-center gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-foreground/15 bg-muted/60 px-2.5 py-0.5 text-[11px] font-semibold text-foreground/90 transition-colors hover:border-foreground/40"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border-2 border-foreground bg-accent px-4 py-2 text-xs font-bold text-accent-foreground shadow-[var(--shadow-pop)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-pop-hover)] active:translate-y-0 active:shadow-[var(--shadow-pop-active)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/40"
                      >
                        Live Demo
                        <ExternalLink size={12} strokeWidth={2.4} />
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border-2 border-foreground/15 px-3.5 py-2 text-xs font-bold transition-colors duration-200 hover:border-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/40"
                      >
                        <Code2 size={13} strokeWidth={2.4} />
                        GitHub
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
