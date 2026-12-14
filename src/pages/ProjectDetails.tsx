import { useState } from "react";
import { Link, useParams } from "react-router";

import {
  ArrowLeft,
  ExternalLink,
  FileText,
  Maximize2,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import { projects } from "../data/projects";

export default function ProjectDetails() {
  const { slug } = useParams();

  const project = projects.find(
    (item) => item.slug === slug
  );

  const galleryImages = project
    ? project.gallery?.length
      ? project.gallery
      : project.image
        ? [project.image]
        : []
    : [];

  const [selectedImage, setSelectedImage] =
    useState<string>("");

  const activeImage =
    selectedImage &&
    galleryImages.includes(selectedImage)
      ? selectedImage
      : galleryImages[0] ?? "";

  if (!project) {
    return (
      <section className="min-h-screen bg-white py-24">
        <div className="mx-auto max-w-4xl px-6">
          <h1 className="text-3xl font-bold text-slate-900">
            Project not found
          </h1>

          <p className="mt-4 text-slate-600">
            The project you're looking for does not exist.
          </p>

          <Link
            to="/projects"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-primary-600 hover:text-primary-700"
          >
            <ArrowLeft size={18} />
            Return to projects
          </Link>
        </div>
      </section>
    );
  }

  return (
    <article className="bg-white">

      {/* =====================================================
          PROJECT HEADER
      ====================================================== */}

      <header className="bg-brand-950 py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
          >
            <ArrowLeft size={17} />
            All Projects
          </Link>

          <p className="mt-10 font-mono text-sm font-medium uppercase tracking-wider text-primary-400">
            {project.category}
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            {project.shortDescription}
          </p>

          <div className="mt-6">
            <span className="inline-flex rounded-full border border-slate-700 px-3 py-1 text-xs font-medium text-slate-300">
              {project.status}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-slate-700 px-3 py-1 font-mono text-xs text-slate-300"
              >
                {technology}
              </span>
            ))}
          </div>

        </div>
      </header>


      {/* =====================================================
          MAIN CONTENT
      ====================================================== */}

      <div className="mx-auto max-w-5xl px-6 py-20 lg:px-8">

        {/* =====================================================
            PROJECT SCREENSHOT / GALLERY
        ====================================================== */}

        {activeImage && (
          <section>

            <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">

              <img
                src={activeImage}
                alt={project.galleryCaptions?.[activeImage] ?? `${project.title} screenshot`}
                className="w-full object-contain"
              />

              <a
                href={activeImage}
                target="_blank"
                rel="noreferrer"
                aria-label="Open screenshot in full size"
                className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-lg bg-slate-950/90 px-4 py-2 text-sm font-semibold text-white opacity-0 shadow-lg backdrop-blur transition duration-300 group-hover:opacity-100"
              >
                <Maximize2 size={16} />
                Full Image
              </a>

            </div>


            {/* Gallery Thumbnails */}
            {project.galleryCaptions?.[activeImage] && (
              <p className="mt-3 text-sm font-medium text-slate-600">
                {project.galleryCaptions[activeImage]}
              </p>
            )}

            {galleryImages.length > 1 && (
              <div className="mt-8">

                <div className="mb-4 flex items-end justify-between gap-4">

                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary-600">
                      Project Gallery
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      Select a screenshot to preview
                    </p>
                  </div>

                  <p className="text-sm text-slate-400">
                    {galleryImages.length} screenshots
                  </p>

                </div>


                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">

                  {galleryImages.map((image, index) => {
                    const active =
                      activeImage === image;

                    return (
                      <button
                        key={image}
                        type="button"
                        onClick={() =>
                          setSelectedImage(image)
                        }
                        aria-label={project.galleryCaptions?.[image] ?? `View screenshot ${index + 1}`}
                        className={`overflow-hidden rounded-lg border-2 bg-slate-100 transition duration-300 ${
                          active
                            ? "border-primary-600 shadow-md"
                            : "border-transparent hover:border-slate-300"
                        }`}
                      >
                        <img
                          src={image}
                          alt={project.galleryCaptions?.[image] ?? `${project.title} screenshot ${index + 1}`}
                          className="aspect-video w-full object-cover"
                        />
                      </button>
                    );
                  })}

                </div>

              </div>
            )}

          </section>
        )}


        {/* =====================================================
            OVERVIEW
        ====================================================== */}

        <section
          className={
            activeImage ? "mt-16" : ""
          }
        >
          <p className="font-mono text-sm font-semibold uppercase tracking-wider text-primary-600">
            Overview
          </p>

          <h2 className="mt-3 text-2xl font-bold text-slate-900">
            Project Overview
          </h2>

          <p className="mt-5 max-w-4xl leading-8 text-slate-600">
            {project.description}
          </p>
        </section>


        {project.results && project.results.length > 0 && (
          <section className="mt-16">
            <p className="font-mono text-sm font-semibold uppercase tracking-wider text-primary-600">
              Results
            </p>
            <h2 className="mt-3 text-2xl font-bold text-slate-900">Assessment Results</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.results.map((result) => (
                <div key={result.label} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-3xl font-bold tracking-tight text-primary-700">{result.value}</p>
                  <p className="mt-2 font-semibold text-slate-900">{result.label}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{result.detail}</p>
                </div>
              ))}
            </div>
            {project.resultsNote && (
              <p className="mt-4 max-w-4xl text-sm leading-6 text-slate-600">{project.resultsNote}</p>
            )}
          </section>
        )}

        {/* =====================================================
            FEATURES
        ====================================================== */}

        <section className="mt-16">

          <p className="font-mono text-sm font-semibold uppercase tracking-wider text-primary-600">
            Features
          </p>

          <h2 className="mt-3 text-2xl font-bold text-slate-900">
            Key Features
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">

            {project.highlights.map((highlight) => (
              <div
                key={highlight}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5"
              >
                <p className="leading-7 text-slate-700">
                  {highlight}
                </p>
              </div>
            ))}

          </div>

        </section>


        {/* =====================================================
            TECHNOLOGY STACK
        ====================================================== */}

        <section className="mt-16">

          <p className="font-mono text-sm font-semibold uppercase tracking-wider text-primary-600">
            Technology
          </p>

          <h2 className="mt-3 text-2xl font-bold text-slate-900">
            Technology Stack
          </h2>

          <div className="mt-6 flex flex-wrap gap-3">

            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 font-mono text-sm text-slate-700"
              >
                {technology}
              </span>
            ))}

          </div>

        </section>


        {/* =====================================================
            PROJECT LINKS
        ====================================================== */}

        {(project.github || project.demo || project.resources?.length) && (
          <section className="mt-16">

            <p className="font-mono text-sm font-semibold uppercase tracking-wider text-primary-600">
              Resources
            </p>

            <h2 className="mt-3 text-2xl font-bold text-slate-900">
              Project Links
            </h2>

            <p className="mt-3 max-w-2xl text-slate-600">
              Explore the project repository, available documentation, or deployed application.
            </p>

            <div className="mt-6 flex flex-wrap gap-4">

              {/* Live Demo - Primary */}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-5 py-3 font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-md"
                >
                  <ExternalLink size={19} />
                  Live Demo
                </a>
              )}

              {/* GitHub Repository */}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-md"
                >
                  <FaGithub size={19} />
                  GitHub Repository
                </a>
              )}

              {project.resources?.map((resource) => (
                <a key={resource.url} href={resource.url} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:border-primary-600 hover:text-primary-700">
                  <FileText size={19} />
                  {resource.label}
                </a>
              ))}

            </div>

          </section>
        )}


        {/* =====================================================
            BACK TO PROJECTS
        ====================================================== */}

        <section className="mt-20 border-t border-slate-200 pt-8">

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-semibold text-primary-600 transition hover:text-primary-700"
          >
            <ArrowLeft size={18} />
            Back to all projects
          </Link>

        </section>

      </div>

    </article>
  );
}