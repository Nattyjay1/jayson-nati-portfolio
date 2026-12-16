import { useState } from "react";

import ProjectCard from "../components/projects/ProjectCard";
import { projects } from "../data/projects";
import type { ProjectCategory } from "../types/project";

type Filter = "All" | ProjectCategory;

const filters: Filter[] = [
  "All",
  "Software Development",
  "Cybersecurity",
  "Automation / Lab",
];

export default function Projects() {
  const [activeFilter, setActiveFilter] =
    useState<Filter>("All");

  const visibleProjects = projects
    .filter((project) => project.public)
    .filter(
      (project) =>
        activeFilter === "All" ||
        project.category === activeFilter
    );

  return (
    <section className="bg-tech-grid-light min-h-screen bg-slate-50 py-20">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="max-w-3xl">

          <p className="font-mono text-sm font-semibold uppercase tracking-wider text-primary-600">
            Portfolio
          </p>

          <h1 className="mt-3 text-4xl font-bold text-slate-900">
            My Projects
          </h1>

          <p className="mt-6 leading-8 text-slate-600">
            Selected software-development, cybersecurity,
            automation, and technical-lab projects.
          </p>

        </div>

        <div className="mt-10 flex flex-wrap gap-3">

          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                activeFilter === filter
                  ? "bg-primary-600 text-white"
                  : "border border-slate-300 bg-white text-slate-700 hover:border-primary-400"
              }`}
            >
              {filter}
            </button>
          ))}

        </div>

        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">

          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
            />
          ))}

        </div>

      </div>

    </section>
  );
}