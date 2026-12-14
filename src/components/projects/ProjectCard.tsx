
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Link } from "react-router";

import type { Project } from "../../types/project";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <article className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* =====================================================
          PROJECT IMAGE
      ===================================================== */}

      <div className="relative aspect-video overflow-hidden bg-slate-950">

        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} project screenshot`}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="font-mono text-lg font-medium text-slate-600">
              &lt;{project.title} /&gt;
            </span>
          </div>
        )}

        {/* Category Badge */}
        <div className="absolute bottom-3 left-3">
          <span className="rounded-md bg-primary-600 px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
            {project.category}
          </span>
        </div>

      </div>


      {/* =====================================================
          PROJECT CONTENT
      ===================================================== */}

      <div className="p-5">

        {/* ===================================================
            PROJECT TITLE AND STATUS
        =================================================== */}

        <div className="flex items-start justify-between gap-3">

          <h3 className="min-w-0 text-lg font-bold text-slate-900">
            {project.title}
          </h3>

          {project.status === "In Development" && (
            <span className="shrink-0 whitespace-nowrap rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-700">
              In Development
            </span>
          )}

        </div>


        {/* ===================================================
            PROJECT SHORT DESCRIPTION
        =================================================== */}

        <p className="mt-2 w-full text-sm leading-6 text-slate-600">
          {project.shortDescription}
        </p>


        {/* ===================================================
            TECHNOLOGIES
        =================================================== */}

        <div className="mt-4 flex flex-wrap gap-x-3 gap-y-2">

          {project.technologies.slice(0, 4).map(
            (technology) => (
              <span
                key={technology}
                className="font-mono text-xs text-primary-600"
              >
                {technology}
              </span>
            )
          )}

        </div>


        {/* ===================================================
            LINKS
        =================================================== */}

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">

          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 transition hover:text-primary-700"
          >
            View Project

            <ArrowUpRight size={16} />
          </Link>


          <div className="flex items-center gap-3">

            {/* GitHub Repository */}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} GitHub repository`}
                title="GitHub Repository"
                className="text-slate-500 transition hover:text-slate-900"
              >
                <FaGithub size={19} />
              </a>
            )}

            {/* Live Demo */}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} live demo`}
                title="Live Demo"
                className="text-slate-500 transition hover:text-primary-600"
              >
                <ArrowUpRight size={19} />
              </a>
            )}

          </div>

        </div>

      </div>

    </article>
  );
}
