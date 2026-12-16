import { Mail } from "lucide-react";

import {
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";

import { siteConfig } from "../../data/site";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-tech-grid-dark bg-brand-950 py-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid gap-12 lg:grid-cols-2">

          {/* Left Side */}
          <div>

            <p className="font-mono text-sm font-semibold uppercase tracking-wider text-primary-400">
              Contact
            </p>

            <h2 className="mt-3 text-3xl font-bold text-white">
              Let's build something.
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-slate-400">
              I am open to opportunities in software development,
              Python and Django development, backend engineering,
              cybersecurity, and security-focused IT roles.
            </p>

          </div>

          {/* Right Side */}
          <div className="space-y-4">

            {/* Email */}
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-4 rounded-lg border border-slate-800 p-4 text-slate-300 transition hover:border-primary-500 hover:text-white"
            >
              <Mail
                size={24}
                className="text-primary-400"
              />

              <div>
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  Email
                </p>

                <span className="text-sm sm:text-base">
                  {siteConfig.email}
                </span>
              </div>
            </a>

            {/* GitHub */}
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-lg border border-slate-800 p-4 text-slate-300 transition hover:border-primary-500 hover:text-white"
            >
              <FaGithub
                size={24}
                className="text-primary-400"
              />

              <div>
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  GitHub
                </p>

                <span className="text-sm sm:text-base">
                  View my repositories
                </span>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-lg border border-slate-800 p-4 text-slate-300 transition hover:border-primary-500 hover:text-white"
            >
              <FaLinkedinIn
                size={24}
                className="text-primary-400"
              />

              <div>
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  LinkedIn
                </p>

                <span className="text-sm sm:text-base">
                  Connect with me
                </span>
              </div>
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}