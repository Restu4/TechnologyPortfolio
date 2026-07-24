import { about } from "@/lib/data";

function PillarIcon({ icon }: { icon: string }) {
  const icons: Record<string, React.ReactNode> = {
    shield: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    code: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    server: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
        <line x1="6" y1="6" x2="6.01" y2="6" />
        <line x1="6" y1="18" x2="6.01" y2="18" />
      </svg>
    ),
    chart: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
    brain: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
        <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
        <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
        <path d="M17.599 6.5a3 3 0 0 0 .399-1.375" />
        <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
        <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
        <path d="M19.938 10.5a4 4 0 0 1 .585.396" />
        <path d="M6 18a4 4 0 0 1-1.967-.516" />
        <path d="M19.967 17.484A4 4 0 0 1 18 18" />
      </svg>
    ),
  };
  return (
    <span className="text-zinc-500">{icons[icon] || null}</span>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-sm font-medium uppercase tracking-widest text-zinc-500">About</h2>

        <div className="mt-10 grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <img
              src="/aboutpicture.png"
              alt="About"
              className="w-full max-w-xs max-h-96 rounded-xl border border-zinc-800 object-cover object-[50%_12%]"
            />
          </div>

          <div className="self-center lg:col-span-3">
            <p className="text-lg leading-relaxed text-zinc-400">
              {about.bio}
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-3 h-full">
                {about.pillars.slice(0, 2).map((pillar, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-zinc-800 px-3 py-2.5 transition-colors hover:border-zinc-700 flex-1 flex flex-col justify-center"
                  >
                    <div className="flex items-center gap-1.5">
                      <PillarIcon icon={pillar.icon} />
                      <h3 className="text-sm font-medium text-zinc-50">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-500">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-3 h-full">
                {about.pillars.slice(2, 5).map((pillar, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-zinc-800 px-3 py-2.5 transition-colors hover:border-zinc-700 flex-1"
                  >
                    <div className="flex items-center gap-1.5">
                      <PillarIcon icon={pillar.icon} />
                      <h3 className="text-sm font-medium text-zinc-50">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-500">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
