import { experience } from "@/lib/data";

export default function ExperienceSection() {
  return (
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-sm font-medium uppercase tracking-widest text-zinc-500">
          Experience
        </h2>

        <div className="relative mt-12">
          <div className="absolute left-5 top-0 h-full w-px bg-zinc-800" />

          <div className="space-y-0">
            {experience.map((exp, i) => (
              <div key={i} className="pb-10 last:pb-0 pl-10">
                <div className="group relative rounded-lg border border-zinc-800 bg-zinc-900/20 p-5 transition-all hover:-translate-y-0.5 hover:border-zinc-700 hover:shadow-lg">
                  <div className="absolute left-[-26px] top-1/2 -translate-y-1/2 h-[10px] w-[10px] rounded-full bg-zinc-700 ring-[3px] ring-black z-10 transition-all group-hover:bg-zinc-400 group-hover:shadow-[0_0_12px_rgba(255,255,255,0.2)]" />

                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <h3 className="text-base font-medium text-zinc-50">
                        {exp.role}
                      </h3>
                      <p className="text-xs text-zinc-500">{exp.company}</p>
                    </div>
                    <span className="shrink-0 text-sm text-zinc-600">
                      {exp.period}
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                    {exp.shortDescription}
                  </p>

                  <ul className="mt-3 space-y-1.5">
                    {exp.bullets.map((bullet, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2 text-sm leading-relaxed text-zinc-400"
                      >
                        <span className="mt-2.5 block h-px w-2.5 shrink-0 bg-zinc-600" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
