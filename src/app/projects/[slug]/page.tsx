import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyView from "@/components/CaseStudyView";
import { getProjectBySlug, projects } from "@/data/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Case Study Not Found — Fuad Baharudin",
    };
  }

  return {
    title: `${project.title} — Case Study | Fuad Baharudin`,
    description: project.desc,
  };
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const otherProjects = [
    ...projects.slice(currentIndex + 1),
    ...projects.slice(0, currentIndex),
  ].slice(0, 3);

  return <CaseStudyView project={project} otherProjects={otherProjects} />;
}

