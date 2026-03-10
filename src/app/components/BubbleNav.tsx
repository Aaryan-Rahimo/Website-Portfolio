"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
];

export default function BubbleNav() {
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const sections = links.map((l) =>
      document.querySelector(l.href) as HTMLElement | null
    );

    const onScroll = () => {
      const scrollY = window.scrollY + 120;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i];
        if (el && el.offsetTop <= scrollY) {
          setActive(links[i].href);
          return;
        }
      }
      setActive("#home");
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-5 sm:gap-8 px-5 py-2.5 sm:px-8 sm:py-3.5 rounded-full"
      style={{
        background: "rgba(255,255,255,0.08)",
        backdropFilter: "blur(20px) saturate(200%)",
        WebkitBackdropFilter: "blur(20px) saturate(200%)",
        border: "1px solid rgba(255,255,255,0.15)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
      }}
    >
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          onClick={(e) => handleClick(e, link.href)}
          className="relative text-[13px] sm:text-[15px] no-underline transition-colors duration-200 pb-1.5"
          style={{
            fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
            fontWeight: active === link.href ? 600 : 400,
            color: active === link.href ? "#fff" : "#aaa",
            letterSpacing: "0.02em",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.color = "#fff";
          }}
          onMouseLeave={(e) => {
            if (active !== link.href) {
              (e.currentTarget as HTMLAnchorElement).style.color = "#aaa";
            }
          }}
        >
          {link.label}
          {active === link.href && (
            <span
              className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 sm:w-[5px] sm:h-[5px] rounded-full"
              style={{
                background: "#1e40af",
                boxShadow: "0 0 6px 2px rgba(30,64,175,0.5)",
              }}
            />
          )}
        </a>
      ))}
    </nav>
  );
}
