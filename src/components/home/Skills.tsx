import {
  FaDatabase,
  FaGitAlt,
  FaLinux,
  FaPython,
  FaReact,
  FaWindows,
} from "react-icons/fa";

import {
  SiDjango,
  SiJavascript,
  SiPostgresql,
} from "react-icons/si";

const technologies = [
  {
    name: "Python",
    icon: FaPython,
  },

  {
    name: "Django",
    icon: SiDjango,
  },

  {
    name: "PostgreSQL",
    icon: SiPostgresql,
  },

  {
    name: "JavaScript",
    icon: SiJavascript,
  },

  {
    name: "Oracle",
    icon: FaDatabase,
  },

  {
    name: "React",
    icon: FaReact,
  },

  {
    name: "Git",
    icon: FaGitAlt,
  },

  {
    name: "Linux",
    icon: FaLinux,
  },

  {
    name: "Windows",
    icon: FaWindows,
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 border-y border-slate-100 bg-white py-14"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}
        <div>
          <h2 className="text-lg font-bold uppercase tracking-tight text-slate-900">
            Tech Stack
          </h2>

          <div className="mt-2 h-1 w-10 rounded-full bg-primary-600" />
        </div>

        {/* Technology Grid */}
        <div className="mt-9 grid grid-cols-3 gap-x-5 gap-y-9 sm:grid-cols-5 lg:grid-cols-9">

          {technologies.map(
            ({
              name,
              icon: Icon,
            }) => (
              <div
                key={name}
                className="group flex flex-col items-center text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center text-3xl text-slate-700 transition duration-300 group-hover:-translate-y-1 group-hover:text-primary-600">
                  <Icon />
                </div>

                <span className="mt-3 text-xs font-medium text-slate-600">
                  {name}
                </span>
              </div>
            )
          )}

        </div>

      </div>
    </section>
  );
}