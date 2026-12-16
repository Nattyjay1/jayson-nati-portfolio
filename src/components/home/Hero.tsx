import {
  ArrowRight,
  Download,
  Mail,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";

import { Link } from "react-router";

import { siteConfig } from "../../data/site";

export default function Hero() {
  return (
    <section className="hero-pattern bg-tech-grid-light relative overflow-hidden bg-white">

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 pt-10 lg:grid-cols-2 lg:px-8 lg:pt-12">

        {/* ===================================================
            LEFT SIDE
        =================================================== */}

        <div className="relative z-10 pb-10 lg:pb-12">

          <p className="text-lg font-semibold text-primary-600 sm:text-xl">
            Hello, I'm
          </p>

          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            JAYSON M. NATI
          </h1>

          <div className="mt-4 space-y-1 text-lg font-medium text-slate-800">

            <p>
              Software Developer

              <span className="mx-2 text-primary-600">
                •
              </span>

              Python & Django
            </p>

            <p>
              Cybersecurity-Focused IT Professional
            </p>

          </div>

          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            I build secure, reliable, and database-driven applications
            using Python, Django, SQL, and modern web technologies,
            supported by a strong background in cybersecurity,
            networking, and system administration.
          </p>

          {/* =================================================
              BUTTONS
          ================================================= */}

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">

            <Link
              to="/projects"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-md"
            >
              View My Projects

              <ArrowRight size={17} />
            </Link>

            <a
              href={siteConfig.resume}
              download
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition duration-300 hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50"
            >
              <Download size={17} />

              Download Resume
            </a>

          </div>

          {/* =================================================
              SOCIAL LINKS
          ================================================= */}

          <div className="mt-6 flex items-center gap-3">

            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-primary-300 hover:text-primary-600"
            >
              <FaGithub size={18} />
            </a>

            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-primary-300 hover:text-primary-600"
            >
              <FaLinkedinIn size={17} />
            </a>

            <a
              href={`mailto:${siteConfig.email}`}
              aria-label="Email"
              title="Email"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-primary-300 hover:text-primary-600"
            >
              <Mail size={18} />
            </a>

          </div>

        </div>


        {/* ===================================================
            RIGHT SIDE — PROFILE PHOTO
        =================================================== */}

        <div className="relative flex h-full min-h-100 items-end justify-center lg:justify-end">

          {/* Large Soft Background Shape */}
          <div className="hero-blob absolute bottom-0 right-4 h-104 w-104 rounded-full" />

          {/* Decorative Blue Dots */}
          <div className="absolute right-4 top-5 hidden grid-cols-5 gap-3 opacity-40 sm:grid">

            {Array.from({ length: 25 }).map(
              (_, index) => (
                <span
                  key={index}
                  className="h-1.5 w-1.5 rounded-full bg-primary-500"
                />
              )
            )}

          </div>

          {/* Secondary Decorative Shape */}
          <div className="absolute -bottom-24 -right-16 h-60 w-60 rounded-full bg-primary-50/80" />

          {/* =================================================
              PROFILE PHOTO
          ================================================= */}

          <div className="relative z-10 flex w-full items-end justify-center lg:justify-end">

            <img
              src="/images/profile/jayson-nati-formal.png"
              alt="Jayson M. Nati"
              className="block max-h-116 w-auto max-w-full object-contain drop-shadow-xl"
            />

          </div>

        </div>

      </div>

    </section>
  );
}