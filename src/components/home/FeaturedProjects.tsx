import {
  ArrowRight,
} from "lucide-react";

import {
  Link,
} from "react-router";

import {
  projects,
} from "../../data/projects";

import ProjectCard from "../projects/ProjectCard";

export default function FeaturedProjects() {
  const featuredProjects = projects
    .filter(
      (project) =>
        project.featured &&
        project.public
    )
    .slice(0, 3);

  return (
    <section className="bg-tech-grid-light bg-slate-50 py-16">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* ===================================================
            HEADER
        =================================================== */}

        <div className="flex items-end justify-between gap-6">

          <div>

            <h2 className="text-xl font-bold uppercase tracking-tight text-slate-900">
              Featured Projects
            </h2>

            <div className="mt-2 h-1 w-10 rounded-full bg-primary-600" />

          </div>


          <Link
            to="/projects"
            className="hidden items-center gap-1.5 text-sm font-medium text-primary-600 transition hover:text-primary-700 sm:inline-flex"
          >
            View all projects

            <ArrowRight size={16} />
          </Link>

        </div>


        {/* ===================================================
            PROJECT GRID
        =================================================== */}

        <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {featuredProjects.map(
            (project) => (
              <ProjectCard
                key={project.slug}
                project={project}
              />
            )
          )}

        </div>


        {/* Mobile View All */}
        <div className="mt-8 sm:hidden">

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600"
          >
            View all projects

            <ArrowRight size={16} />
          </Link>

        </div>

      </div>

    </section>
  );
}