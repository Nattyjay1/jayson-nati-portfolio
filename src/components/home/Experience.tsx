import { experience } from "../../data/experience";

export default function Experience() {
  return (
    <section id="experience" 
    className="scroll-mt-24 bg-slate-50 py-20">

      <div className="mx-auto max-w-5xl px-6 lg:px-8">

        <p className="font-mono text-sm font-semibold uppercase tracking-wider text-primary-600">
          Career
        </p>

        <h2 className="mt-3 text-3xl font-bold text-slate-900">
          Professional Experience
        </h2>

        <div className="mt-12 border-l-2 border-slate-200 pl-8">

          {experience.map((item) => (
            <article
              key={`${item.company}-${item.period}`}
              className="relative pb-12 last:pb-0"
            >

              <span className="absolute -left-10.25 top-1 h-4 w-4 rounded-full border-4
               border-slate-50 bg-primary-600" />

              <p className="font-mono text-sm text-primary-600">
                {item.period}
              </p>

              <h3 className="mt-2 text-lg font-bold text-slate-900">
                {item.role}
              </h3>

              <p className="mt-1 font-medium text-slate-700">
                {item.company}
              </p>

              <p className="mt-3 max-w-3xl leading-7 text-slate-600">
                {item.description}
              </p>

            </article>
          ))}

        </div>

      </div>

    </section>
  );
}