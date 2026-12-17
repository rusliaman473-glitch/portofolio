"use client";

import React, { useEffect, useRef } from "react";
import { Lightning } from "@phosphor-icons/react";

const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    const animateEls = sectionRef.current?.querySelectorAll(".fade-in-up, .section-tag, .section-title, .section-desc");
    animateEls?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const skillCategories = [
    {
      title: "Design Skills",
      items: ["UI Design", "UX Research", "Prototyping", "Design Systems"],
      delayClass: "",
    },
    {
      title: "Frontend Basics",
      items: ["HTML/CSS", "JavaScript", "Motion Design"],
      delayClass: "fade-delay-1",
    },
  ];

  const tools = [
    {
      name: "Figma",
      icon: (
        <svg viewBox="0 0 38 57" width="26" height="38" fill="none" aria-hidden="true">
          <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE" />
          <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" fill="#0ACF83" />
          <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
          <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E" />
          <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF" />
        </svg>
      ),
    },
    {
      name: "Adobe XD",
      icon: (
        <svg viewBox="0 0 40 40" width="36" height="36" fill="none" aria-hidden="true">
          <rect x="1" y="1" width="38" height="38" rx="9" fill="#470137" stroke="#FF61F6" strokeOpacity="0.35" strokeWidth="1.5" />
          <text
            x="20"
            y="21.5"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#FF61F6"
            fontSize="18"
            fontWeight="700"
            fontFamily="Outfit, Inter, sans-serif"
          >
            Xd
          </text>
        </svg>
      ),
    },
    {
      name: "Photoshop",
      icon: (
        <svg viewBox="0 0 40 40" width="36" height="36" fill="none" aria-hidden="true">
          <rect x="1" y="1" width="38" height="38" rx="9" fill="#001E36" stroke="#31A8FF" strokeOpacity="0.35" strokeWidth="1.5" />
          <text
            x="20"
            y="21.5"
            textAnchor="middle"
            dominantBaseline="central"
            fill="#31A8FF"
            fontSize="18"
            fontWeight="700"
            fontFamily="Outfit, Inter, sans-serif"
          >
            Ps
          </text>
        </svg>
      ),
    },
    {
      name: "Sketch",
      icon: (
        <svg viewBox="0 0 40 36" width="36" height="34" fill="none" aria-hidden="true">
          <path d="M8.7 1.3 20 0l11.3 1.3L40 13.1 20 36 0 13.1 8.7 1.3Z" fill="#FDB300" />
          <path d="M8.1 13.1 20 36 0 13.1h8.1Z" fill="#EA6C00" />
          <path d="M31.9 13.1 20 36l20-22.9h-8.1Z" fill="#EA6C00" />
          <path d="M8.1 13.1h23.8L20 36 8.1 13.1Z" fill="#FDAD00" />
          <path d="M20 0 8.7 1.3 8.1 13.1 20 0Z" fill="#FDD231" />
          <path d="M20 0l11.3 1.3.6 11.8L20 0Z" fill="#FDD231" />
          <path d="M40 13.1 31.3 1.3l.6 11.8H40Z" fill="#FDAD00" />
          <path d="M0 13.1 8.7 1.3l-.6 11.8H0Z" fill="#FDAD00" />
          <path d="M20 0 8.1 13.1h23.8L20 0Z" fill="#FEEEB7" />
        </svg>
      ),
    },
    {
      name: "HTML & CSS",
      icon: (
        <svg viewBox="0 0 68 38" width="56" height="34" fill="none" aria-hidden="true">
          {/* HTML5 Shield */}
          <path d="M3 2h26l-2.4 27.2L16 33l-10.6-3.8L3 2Z" fill="#E34F26" />
          <path d="M16 4.4v26.1l8.6-2.4L26.5 4.4H16Z" fill="#EF652A" />
          <path d="M16 14.5h-4.7l-.3-3.4H16V7.8H7.4l.9 9.9H16v-3.2Zm0 8.5-.1.1-3.6-1-.2-2.6H8.8l.4 5.1 6.7 1.9h.1V23Z" fill="#EBEBEB" />
          <path d="M16 14.5v3.2h4.1l-.4 4.3-3.7 1v3.4l6.8-1.9.9-10H16Zm0-6.7v3.3h8.3l.3-3.3H16Z" fill="#FFFFFF" />
          {/* CSS3 Shield */}
          <path d="M39 2h26l-2.4 27.2L52 33l-10.6-3.8L39 2Z" fill="#1572B6" />
          <path d="M52 4.4v26.1l8.6-2.4L62.5 4.4H52Z" fill="#33A9DC" />
          <path d="M52 14.5h-7.8l.3 3.2H52v-3.2Zm0-6.7h-8.5l.3 3.3H52V7.8Zm0 15.2h-.1l-3.6-1-.2-2.6h-3.3l.4 5.1 6.7 1.9h.1V23Z" fill="#EBEBEB" />
          <path d="M52 14.5v3.2h4.1l-.4 4.3-3.7 1v3.4l6.8-1.9.9-10H52Zm0-6.7v3.3h8.3l.3-3.3H52Z" fill="#FFFFFF" />
        </svg>
      ),
    },
    {
      name: "Prototyping",
      icon: (
        <svg viewBox="0 0 40 40" width="36" height="36" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="protoGrad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop stopColor="#A78BFA" />
              <stop offset="1" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
          <rect x="3" y="6" width="14" height="22" rx="3" stroke="url(#protoGrad)" strokeWidth="2" fill="rgba(124, 58, 237, 0.14)" />
          <rect x="23" y="12" width="14" height="22" rx="3" stroke="url(#protoGrad)" strokeWidth="2" fill="rgba(34, 211, 238, 0.12)" />
          <rect x="6" y="11" width="8" height="3.5" rx="1.5" fill="#A78BFA" />
          <rect x="6" y="17" width="8" height="2" rx="1" fill="rgba(255,255,255,0.35)" />
          <circle cx="14" cy="23" r="2.3" fill="#22D3EE" />
          <path d="M16.3 23H20c1.5 0 2-1 2-2.5V19c0-1.5.5-2.5 2-2.5h1.5" stroke="#22D3EE" strokeWidth="1.8" strokeLinecap="round" />
          <path d="m24.5 14.5 2.3 2-2.3 2" stroke="#22D3EE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="26" y="19" width="8" height="6" rx="1.5" fill="rgba(34, 211, 238, 0.28)" />
        </svg>
      ),
    },
  ];

  return (
    <section id="skills" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag"><Lightning size={16} /> Expertise</div>
          <h2 className="section-title">Skills & <span className="gradient-text">Tools</span></h2>
          <p className="section-desc">My design toolkit spans from research and strategy to high-fidelity prototyping and design systems.</p>
        </div>

        <div className="skills-layout">
          <div className="skills-left">
            {skillCategories.map((category) => (
              <div
                key={category.title}
                className={`skill-category fade-in-up${category.delayClass ? ` ${category.delayClass}` : ""}`}
              >
                <div className="skill-cat-title">{category.title}</div>
                <div className="skills-row">
                  {category.items.map((skill) => (
                    <div key={skill} className="skill-item">
                      <span className="skill-name">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="tools-grid fade-in-up fade-delay-2">
            {tools.map(tool => (
              <div key={tool.name} className="tool-card">
                <span className="tool-icon">{tool.icon}</span>
                <span className="tool-name">{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
