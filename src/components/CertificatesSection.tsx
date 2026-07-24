import { certificates } from "@/lib/data";

export default function CertificatesSection() {
  return (
    <section id="certificates" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-sm font-medium uppercase tracking-widest text-zinc-500">
          Certificates
        </h2>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {certificates.map((cert, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900/20 transition-all hover:-translate-y-0.5 hover:border-zinc-700 hover:shadow-lg"
            >
              {cert.image && (
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              )}

              <div className="p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xs font-medium text-zinc-50">
                      {cert.title}
                    </h3>
                    <p className="mt-0.5 text-[10px] text-zinc-500">{cert.issuer}</p>
                  </div>
                  <span className="shrink-0 text-[10px] text-zinc-600">
                    {cert.date}
                  </span>
                </div>

                {cert.description && (
                  <p className="mt-1.5 text-[10px] leading-relaxed text-zinc-400">
                    {cert.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
