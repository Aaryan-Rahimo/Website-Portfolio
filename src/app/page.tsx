"use client";

import { useState } from "react";
import Image from "next/image";
import Grainient from "./components/Grainient";
import BubbleNav from "./components/BubbleNav";
import ProjectCard from "./components/ProjectCard";
import ProjectModal from "./components/ProjectModal";
import SkillPill from "./components/SkillPill";
import SocialIcon from "./components/SocialIcon";

const projects = [
  {
    title: "TwinTrim",
    image: "/assets/twintrim/hero.png",
    tag: "Hackathon · 2025",
    description:
      "TwinTrim is an AI-powered video editor that lets users edit footage using natural language commands or voice input through a chat interface. Built with Next.js, FastAPI, OpenRouter, ElevenLabs, and FFmpeg — all edits are previewed in real time.",
    tech: ["Next.js", "FastAPI", "OpenRouter", "ElevenLabs", "FFmpeg", "VideoDB"],
    images: [
      "/assets/twintrim/hero.png",
      "/assets/twintrim/worksapce.png",
    ],
    captions: [
      "Hero Page",
      "Video Editor Workspace",
    ],
    devpost: "https://devpost.com/software/twintrim",
    github: "https://github.com/Hadishtiaq64/DeltaHacks12",
  },
  {
    title: "Ploutos",
    image: "/assets/ploutos/hero.png",
    tag: "Hackathon · 2026",
    description:
      "Ploutos is a visual financial sandbox for business owners. Import CSV data, model revenue and expense flows on a React Flow canvas, and let AI automatically connect nodes, generate KPIs, and recommend expansion locations using Mapbox GL and live foot traffic data.",
    tech: ["Next.js", "React Flow", "FastAPI", "Gemini", "Auth0", "Mapbox"],
    images: [
      "/assets/ploutos/hero.png",
      "/assets/ploutos/sandbox.png",
      "/assets/ploutos/mapview1.png",
      "/assets/ploutos/mapview2.png",
    ],
    captions: [
      "Hero Page",
      "Financial Sandbox with Auto-node connection",
      "Mapbox location intelligence map",
      "Detailed map view of recommended expansion locations",
    ],
    devpost: "https://devpost.com/software/ploutos-r5gdhu",
    github: "https://github.com/DYoussef999/hack-canada",
  },
  {
    title: "UnClutter",
    image: "/assets/unclutter/hero.png",
    tag: "Hackathon · 2026 · \u{1F3C6} Best Use of Gemini API",
    description:
      "UnClutter is an AI-native email workspace that reorganizes Gmail into workflow-based smart groups using the Gemini API for semantic classification. Built with React, Node.js, Supabase, and Google OAuth — deployed on Vercel and Render.",
    tech: ["React", "Node.js", "Supabase", "Gemini API", "Google OAuth"],
    images: [
      "/assets/unclutter/hero.png",
      "/assets/unclutter/login.png",
      "/assets/unclutter/agenticfeature.png",
    ],
    captions: [
      "Hero Page",
      "Login Page Powered by Google OAuth",
      "Agentic Feature: AI-powered email organization",
    ],
    devpost: "https://devpost.com/software/unclutter-ljtwq4",
    github: "https://github.com/Osman-Raza/UnClutter",
  },
];

const skills = [
  "Python", "Java", "JavaScript", "TypeScript", "React", "Next.js",
  "Node.js", "FastAPI", "Supabase", "Git", "Figma", "Google Cloud",
  "Mapbox", "Auth0",
];

const experience = [
  { role: "Self-Employed Math Tutor", date: "July 2025 – Aug 2025" },
  { role: "Deputy Returning Officer, Elections Canada", date: "April 2025" },
];

export default function Home() {
  const [modalProject, setModalProject] = useState<(typeof projects)[number] | null>(null);

  return (
    <>
      {/* Grainient fixed background */}
      <div style={{ position: "fixed", inset: 0, zIndex: 0, width: "100vw", height: "100vh" }}>
        <Grainient
          color1="#000000"
          color2="#070a54"
          color3="#050410"
          timeSpeed={0.25}
          colorBalance={0}
          warpStrength={1}
          warpFrequency={5}
          warpSpeed={2}
          warpAmplitude={50}
          blendAngle={0}
          blendSoftness={0.05}
          rotationAmount={500}
          noiseScale={2}
          grainAmount={0.1}
          grainScale={2}
          grainAnimated={false}
          contrast={1.5}
          gamma={1}
          saturation={1}
          centerX={0}
          centerY={0}
          zoom={0.9}
        />
      </div>

      {/* Bubble navbar */}
      <BubbleNav />

      {/* Page content */}
      <div
        style={{ position: "relative", zIndex: 1 }}
        className="min-h-screen selection:bg-[#1e40af]/30"
      >
        <div className="mx-auto max-w-5xl px-5 pt-20 pb-12 sm:px-10 sm:pt-32 sm:pb-16">

          {/* ───── Hero ───── */}
          <section id="home" className="animate-fade-in-up stagger-1">
            <div className="flex flex-col-reverse items-center gap-6 sm:gap-10 sm:flex-row sm:items-center sm:justify-between">
              {/* Left column: name, bio, status, socials */}
              <div className="flex-1 text-center sm:text-left">
                <h1
                  className="font-normal text-white leading-[1.05]"
                  style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", fontFamily: "'Coolvetica', sans-serif" }}
                >
                  Aaryan Rahim
                </h1>

                <p className="mt-4 sm:mt-5 max-w-md text-sm sm:text-base leading-relaxed" style={{ color: "#aaa" }}>
                  First-year Computer Science student at McMaster University.
                  Building at the intersection of full-stack development and AI.
                  Previously won Best Use of Gemini API at GDG Macathon 2026.
                  Outside of code, I enjoy basketball, video games, design and 
                  photography.
                </p>

                <p className="mt-4 flex items-center gap-2 text-sm justify-center sm:justify-start" style={{ color: "#888" }}>
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                  </span>
                  Open to Summer 2026 internship opportunities.
                </p>

                {/* Social icons */}
                <div className="mt-6 flex items-center gap-5 justify-center sm:justify-start">
                  <SocialIcon href="https://github.com/Aaryan-Rahimo" label="GitHub">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                  </SocialIcon>
                  <SocialIcon href="https://x.com/aaryanrahimm" label="X / Twitter">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </SocialIcon>
                  <SocialIcon href="https://www.linkedin.com/in/aaryan-rahim/" label="LinkedIn">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </SocialIcon>
                  <SocialIcon href="mailto:aaryanrahim07@gmail.com" label="Email">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </SocialIcon>
                </div>
              </div>

              {/* Right column: profile photo */}
              <div className="flex-shrink-0 animate-fade-in-up stagger-2">
                <div
                  className="relative mx-auto sm:ml-auto sm:mr-0"
                  style={{ width: "clamp(140px, 25vw, 260px)", height: "clamp(140px, 25vw, 260px)" }}
                >
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{
                      border: "2px solid #1e40af",
                      boxShadow: "0 0 20px 4px rgba(30,64,175,0.3)",
                    }}
                  />
                  <Image
                    src="/assets/websitepfp.jpg"
                    alt="Aaryan Rahim"
                    fill
                    className="rounded-full object-cover"
                    priority
                    sizes="200px"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ───── Projects ───── */}
          <section id="projects" className="mt-16 sm:mt-28 animate-fade-in-up stagger-3">
            <h2 className="mb-6 sm:mb-10 text-lg sm:text-2xl font-normal uppercase tracking-[0.15em] sm:tracking-[0.2em] text-[var(--color-muted)]" style={{ fontFamily: "'Coolvetica', sans-serif" }}>
              Projects
            </h2>
            <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2">
              {projects.map((p) => (
                <ProjectCard
                  key={p.title}
                  title={p.title}
                  image={p.image}
                  tag={p.tag}
                  description={p.description.length > 100 ? p.description.slice(0, 100) + "..." : p.description}
                  tech={p.tech}
                  onClick={() => setModalProject(p)}
                />
              ))}
            </div>
          </section>

          {/* ───── Experience ───── */}
          <section id="experience" className="mt-16 sm:mt-28 animate-fade-in-up stagger-5">
            <h2 className="mb-6 sm:mb-10 text-lg sm:text-2xl font-normal uppercase tracking-[0.15em] sm:tracking-[0.2em] text-[var(--color-muted)]" style={{ fontFamily: "'Coolvetica', sans-serif" }}>
              Experience
            </h2>
            <div className="space-y-0 divide-y divide-[var(--color-card-border)]">
              {experience.map((e) => (
                <div
                  key={e.role}
                  className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center"
                >
                  <span className="text-sm text-white/90">{e.role}</span>
                  <span className="text-xs text-[var(--color-muted)]">{e.date}</span>
                </div>
              ))}
            </div>
          </section>

          {/* ───── Skills ───── */}
          <section className="mt-16 sm:mt-28 animate-fade-in-up stagger-6">
            <h2 className="mb-6 sm:mb-10 text-lg sm:text-2xl font-normal uppercase tracking-[0.15em] sm:tracking-[0.2em] text-[var(--color-muted)]" style={{ fontFamily: "'Coolvetica', sans-serif" }}>
              Skills
            </h2>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {skills.map((s) => (
                <SkillPill key={s} label={s} />
              ))}
            </div>
          </section>

          {/* ───── Footer ───── */}
          <footer className="mt-20 sm:mt-32 animate-fade-in-up stagger-7 border-t border-[var(--color-card-border)] pt-6 sm:pt-8 text-center">
            <p className="text-xs text-[var(--color-muted)]">
              Made with ❤️ by Aaryan Rahim &copy; 2026
            </p>
          </footer>
        </div>
      </div>

      {/* Modal */}
      {modalProject && (
        <ProjectModal
          project={modalProject}
          onClose={() => setModalProject(null)}
        />
      )}
    </>
  );
}
