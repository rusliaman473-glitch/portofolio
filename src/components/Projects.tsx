"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { SquaresFour, Clock, Users, ArrowRight } from "@phosphor-icons/react";
import { projects } from "@/data/projects";

const Projects = () => {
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
      { threshold: 0.1 }
    );

    const animateEls = sectionRef.current?.querySelectorAll(".fade-in-up, .section-tag, .section-title, .section-desc");
    animateEls?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag"><SquaresFour size={16} /> Case Studies</div>
          <h2 className="section-title">Selected <span className="gradient-text">Work</span></h2>
          <p className="section-desc">A curated selection of projects that showcase my design thinking, problem-solving approach, and visual craftsmanship.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, idx) => (
            <div
              key={project.slug}
              className={`project-card ${project.featured ? "featured" : ""} fade-in-up fade-delay-${idx % 3}`}
            >
              <Link href={`/projects/${project.slug}`} className="project-image">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={project.featured ? 800 : 400}
                  height={project.featured ? 400 : 225}
                  className="project-img"
                />
                <div className="project-overlay">
                  <span className="project-view-btn">
                    View Case Study <ArrowRight size={15} weight="bold" />
                  </span>
                </div>
              </Link>
              <div className="project-content">
                <div className="project-tags">
                  {project.tags.map(tag => <span key={tag} className="project-tag">{tag}</span>)}
                </div>
                <h3 className="project-title">
                  <Link href={`/projects/${project.slug}`} className="project-title-link">
                    {project.title}
                  </Link>
                </h3>
                <p className="project-desc">{project.desc}</p>
                <div className="project-meta">
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    {project.stats.map((stat, i) => (
                      <div key={i} className="project-stat">
                        {stat.type === "impact" ? <Users size={16} /> : <Clock size={16} />} {stat.text}
                      </div>
                    ))}
                  </div>
                  <div className="project-links">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="project-case-link"
                      title={`Read ${project.shortTitle} Case Study`}
                    >
                      Case Study <ArrowRight size={15} weight="bold" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
