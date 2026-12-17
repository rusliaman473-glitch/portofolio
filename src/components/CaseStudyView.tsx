"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Clock,
  Compass,
  DeviceMobile,
  Sparkle,
  User,
  Wrench,
} from "@phosphor-icons/react";
import type { ProjectCaseStudy } from "@/data/projects";

interface CaseStudyViewProps {
  project: ProjectCaseStudy;
  otherProjects: ProjectCaseStudy[];
}

const CaseStudyView = ({ project, otherProjects }: CaseStudyViewProps) => {
  return (
    <main className="case-study-page">
      <div className="container">
        <div className="case-study-back-wrap">
          <Link href="/#projects" className="case-study-back">
            <ArrowLeft size={16} weight="bold" />
            <span>Back to Selected Work</span>
          </Link>
        </div>

        <header className="case-study-header">
          <div className="case-study-tags">
            <span className="section-tag">
              <Sparkle size={15} /> {project.category}
            </span>
            <div className="project-tags" style={{ marginBottom: 0 }}>
              {project.tags.map((tag) => (
                <span key={tag} className="project-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <h1 className="case-study-title">{project.title}</h1>
          <p className="case-study-lead">{project.desc}</p>

          <div className="case-study-meta-grid">
            <div className="case-study-meta-item">
              <span className="case-study-meta-label">
                <User size={15} /> Role
              </span>
              <strong className="case-study-meta-value">{project.role}</strong>
            </div>
            <div className="case-study-meta-item">
              <span className="case-study-meta-label">
                <Clock size={15} /> Timeline
              </span>
              <strong className="case-study-meta-value">{project.timeline}</strong>
            </div>
            <div className="case-study-meta-item">
              <span className="case-study-meta-label">
                <DeviceMobile size={15} /> Platform
              </span>
              <strong className="case-study-meta-value">{project.platform}</strong>
            </div>
            <div className="case-study-meta-item">
              <span className="case-study-meta-label">
                <Wrench size={15} /> Tools
              </span>
              <strong className="case-study-meta-value">{project.tools.join(", ")}</strong>
            </div>
          </div>
        </header>

        <div className="case-study-hero-media">
          <Image
            src={project.image}
            alt={project.title}
            width={1200}
            height={700}
            className="case-study-hero-img"
            priority
          />
        </div>

        <section className="case-study-outcomes">
          {project.outcomes.map((item) => (
            <div key={item.label} className="case-study-outcome-card">
              <div className="case-study-outcome-metric gradient-text">{item.metric}</div>
              <div className="case-study-outcome-label">{item.label}</div>
            </div>
          ))}
        </section>

        <div className="case-study-body">
          <section className="case-study-section">
            <h2 className="case-study-section-title">Project Overview</h2>
            <p className="case-study-text">{project.overview}</p>
          </section>

          <section className="case-study-section">
            <h2 className="case-study-section-title">The Challenge</h2>
            <div className="case-study-list">
              {project.challenges.map((challenge, index) => (
                <div key={index} className="case-study-list-card">
                  <span className="case-study-index">0{index + 1}</span>
                  <p className="case-study-text">{challenge}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="case-study-section">
            <h2 className="case-study-section-title">Design Process</h2>
            <div className="case-study-process-grid">
              {project.process.map((step) => (
                <div key={step.phase} className="case-study-process-card">
                  <div className="case-study-phase">
                    <Compass size={15} /> {step.phase}
                  </div>
                  <h3 className="case-study-process-title">{step.title}</h3>
                  <p className="case-study-text">{step.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="case-study-section">
            <h2 className="case-study-section-title">Key Solutions</h2>
            <div className="case-study-list">
              {project.solutions.map((solution, index) => (
                <div key={index} className="case-study-list-card solution">
                  <CheckCircle size={20} weight="fill" className="case-study-check-icon" />
                  <p className="case-study-text">{solution}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="case-study-more">
          <div className="case-study-more-header">
            <div>
              <h2 className="case-study-section-title" style={{ marginBottom: "0.35rem" }}>
                More <span className="gradient-text">Case Studies</span>
              </h2>
              <p className="case-study-text">Explore other selected UI/UX projects.</p>
            </div>
            <Link href="/#contact" className="btn-primary">
              Start a Project <ArrowRight size={17} weight="bold" />
            </Link>
          </div>

          <div className="case-study-more-grid">
            {otherProjects.map((other) => (
              <Link
                key={other.slug}
                href={`/projects/${other.slug}`}
                className="case-study-more-card"
              >
                <div className="case-study-more-thumb">
                  <Image
                    src={other.image}
                    alt={other.title}
                    width={520}
                    height={300}
                    className="case-study-more-img"
                  />
                </div>
                <div className="case-study-more-content">
                  <div className="project-tags">
                    {other.tags.map((tag) => (
                      <span key={tag} className="project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="project-title">{other.title}</h3>
                  <p className="project-desc">{other.desc}</p>
                  <span className="case-study-read-more">
                    Read Case Study <ArrowRight size={15} weight="bold" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export default CaseStudyView;
