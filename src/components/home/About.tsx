import {
  Code2,
  GraduationCap,
  Server,
  ShieldCheck,
} from "lucide-react";

const capabilities = [
  {
    icon: Code2,

    title:
      "Software Development",

    description:
      "Building web applications using Python, Django, JavaScript, REST APIs, and database technologies.",
  },

  {
    icon: ShieldCheck,

    title:
      "Cybersecurity",

    description:
      "Applying network security, access control, incident response, endpoint security, and secure development practices.",
  },

  {
    icon: Server,

    title:
      "System Administration",

    description:
      "Working with Windows Server, Active Directory, DNS, DHCP, Group Policy, networking, and endpoint management.",
  },

  {
    icon: GraduationCap,

    title:
      "Technical Training",

    description:
      "Communicating and teaching software development, networking, cybersecurity, and information technology concepts.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-slate-100 bg-white py-16"
    >

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mb-9">

          <h2 className="text-xl font-bold uppercase tracking-tight text-slate-900">
            What I Do
          </h2>

          <div className="mt-2 h-1 w-10 rounded-full bg-primary-600" />

        </div>

        {/* Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {capabilities.map(
            ({
              icon: Icon,
              title,
              description,
            }) => (
              <article
                key={title}
                className="group rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-md"
              >

                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition group-hover:bg-primary-600 group-hover:text-white">

                  <Icon size={25} />

                </div>

                <h3 className="mt-5 text-sm font-semibold text-slate-900">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {description}
                </p>

              </article>
            )
          )}

        </div>

      </div>

    </section>
  );
}