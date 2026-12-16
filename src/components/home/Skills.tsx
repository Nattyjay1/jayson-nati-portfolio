import {
  FaDatabase,
  FaGitAlt,
  FaLinux,
  FaMicrosoft,
  FaPython,
  FaReact,
  FaShieldAlt,
  FaTerminal,
  FaWindows,
} from "react-icons/fa";
import { SiDjango, SiJavascript, SiPostgresql } from "react-icons/si";
import { skillGroups } from "../../data/skills";

const technologies = [
  { name: "Python", icon: FaPython },
  { name: "Django", icon: SiDjango },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "JavaScript", icon: SiJavascript },
  { name: "Oracle", icon: FaDatabase },
  { name: "React", icon: FaReact },
  { name: "Git", icon: FaGitAlt },
  { name: "Linux", icon: FaLinux },
  { name: "Windows", icon: FaWindows },
  { name: "Microsoft 365", icon: FaMicrosoft },
  { name: "Microsoft Defender", icon: FaShieldAlt },
  { name: "PowerShell", icon: FaTerminal },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 border-y border-slate-100 bg-white py-14"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Technology icons */}
        <div>
          <h2 className="text-lg font-bold uppercase tracking-tight text-slate-900">
            Tech Stack
          </h2>
          <div className="mt-2 h-1 w-10 rounded-full bg-primary-600" />
        </div>

        <div className="mt-9 grid grid-cols-3 gap-x-5 gap-y-9 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-12">
          {technologies.map(({ name, icon: Icon }) => (
            <div key={name} className="group flex min-w-0 flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center text-3xl text-slate-700 transition duration-300 group-hover:-translate-y-1 group-hover:text-primary-600">
                <Icon aria-hidden="true" />
              </div>
              <span className="mt-3 text-xs font-medium leading-5 text-slate-600">{name}</span>
            </div>
          ))}
        </div>

        {/* Skills data */}
        <div className="mt-14 border-t border-slate-100 pt-10">
          <h2 className="text-lg font-bold uppercase tracking-tight text-slate-900">
            Technical Skills
          </h2>
          <div className="mt-2 h-1 w-10 rounded-full bg-primary-600" />
          <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-600">
            Technologies and practices applied across professional work, technical training,
            software projects and hands-on cybersecurity personal labs.
          </p>

          <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <article
                key={group.title}
                className="rounded-xl border border-slate-200 bg-slate-50/50 p-5"
              >
                <h3 className="text-base font-bold text-slate-900">{group.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{group.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                  {group.skills.map((skill) => (
                    <li key={skill} className="max-w-full rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium leading-5 text-slate-700">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
