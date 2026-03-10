"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

interface ProjectData {
  title: string;
  tag: string;
  description: string;
  tech: string[];
  images: string[];
  captions: string[];
  devpost: string;
  github: string;
}

interface ProjectModalProps {
  project: ProjectData;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [idx, setIdx] = useState(0);

  const prev = useCallback(() => {
    setIdx((i) => (i === 0 ? project.images.length - 1 : i - 1));
  }, [project.images.length]);

  const next = useCallback(() => {
    setIdx((i) => (i === project.images.length - 1 ? 0 : i + 1));
  }, [project.images.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, prev, next]);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-0 sm:p-6"
      style={{
        background: "rgba(0,0,0,0.85)",
        backdropFilter: "blur(8px)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-scroll w-full sm:max-w-[800px] max-h-[95vh] sm:max-h-[90vh] overflow-y-auto relative rounded-t-2xl sm:rounded-2xl"
        style={{ background: "#0f0f0f" }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 bg-black/50 sm:bg-transparent border-none text-white cursor-pointer text-xl sm:text-2xl leading-none w-8 h-8 sm:w-auto sm:h-auto flex items-center justify-center rounded-full transition-colors duration-200 hover:text-[#1e40af]"
        >
          &times;
        </button>

        {/* Carousel */}
        <div className="relative">
          <div
            className="relative w-full overflow-hidden rounded-t-2xl sm:rounded-t-2xl"
            style={{
              aspectRatio: "16/10",
              background: "rgba(0,0,0,0.5)",
              padding: "clamp(6px, 2vw, 12px)",
            }}
          >
            <div className="relative w-full h-full rounded-lg sm:rounded-xl overflow-hidden">
              <Image
                src={project.images[idx]}
                alt={project.captions[idx] || project.title}
                fill
                className="object-contain rounded-lg sm:rounded-xl"
                sizes="(max-width: 640px) 100vw, 800px"
              />
            </div>
          </div>

          {/* Arrows */}
          {project.images.length > 1 && (
            <>
              <button
                onClick={prev}
                aria-label="Previous image"
                className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full border-none text-white cursor-pointer flex items-center justify-center text-base sm:text-lg transition-colors duration-200 hover:bg-white/20"
                style={{ background: "rgba(0,0,0,0.5)" }}
              >
                &#8249;
              </button>
              <button
                onClick={next}
                aria-label="Next image"
                className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full border-none text-white cursor-pointer flex items-center justify-center text-base sm:text-lg transition-colors duration-200 hover:bg-white/20"
                style={{ background: "rgba(0,0,0,0.5)" }}
              >
                &#8250;
              </button>
            </>
          )}

          {/* Caption */}
          {project.captions[idx] && (
            <p className="text-center text-xs sm:text-[13px] px-4 pt-2" style={{ color: "#888" }}>
              {project.captions[idx]}
            </p>
          )}

          {/* Dots */}
          {project.images.length > 1 && (
            <div className="flex justify-center gap-1.5 pt-2 pb-1">
              {project.images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  aria-label={`Image ${i + 1}`}
                  className="w-1.5 h-1.5 sm:w-[7px] sm:h-[7px] rounded-full border-none cursor-pointer transition-colors duration-200"
                  style={{
                    background: i === idx ? "#1e40af" : "rgba(255,255,255,0.2)",
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Project info */}
        <div className="px-4 pt-4 pb-5 sm:px-6 sm:pt-5 sm:pb-6">
          <h2
            style={{
              fontFamily: "'Coolvetica', sans-serif",
              color: "#fff",
              fontWeight: 400,
            }}
            className="text-xl sm:text-[28px] mb-3"
          >
            {project.title}
          </h2>

          {/* Tech pills */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full text-[11px] sm:text-xs"
                style={{
                  border: "1px solid #1e40af",
                  padding: "3px 10px",
                  color: "#93a8e0",
                  background: "transparent",
                }}
              >
                {t}
              </span>
            ))}
          </div>

          <p
            className="text-sm sm:text-[15px] leading-relaxed sm:leading-[1.7] mb-5 sm:mb-6"
            style={{
              fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
              color: "#ccc",
            }}
          >
            {project.description}
          </p>

          {/* Link buttons */}
          <div className="flex gap-2.5 sm:gap-3">
            <a
              href={project.devpost}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm text-white no-underline transition-colors duration-200 hover:!border-[#1e40af]"
              style={{
                background: "#1a1a1a",
                border: "1px solid #333",
              }}
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              Devpost
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm text-white no-underline transition-colors duration-200 hover:!border-[#1e40af]"
              style={{
                background: "#1a1a1a",
                border: "1px solid #333",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
