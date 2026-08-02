import Link from "next/link";
import { certificates } from "@/lib/data";

export default function CertificatesSection() {
  return (
    <section id="certificates" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-sm font-medium uppercase tracking-widest text-zinc-500">
          Certificates
        </h2>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert) => (
            <div
              key={cert.slug}
              className="group flex h-48 flex-col overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900/20 p-4 transition-all hover:-translate-y-0.5 hover:border-zinc-700 hover:shadow-lg"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <h3 className="line-clamp-2 text-sm font-medium text-zinc-50">
                    {cert.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-zinc-500">{cert.issuer}</p>
                </div>
                <span className="shrink-0 text-xs text-zinc-600">
                  {cert.date}
                </span>
              </div>

              {cert.description && (
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-zinc-400">
                  {cert.description}
                </p>
              )}

              <Link
                href={`/certificates/${cert.slug}`}
                className="mt-auto inline-flex items-center gap-1 pt-3 text-xs text-zinc-400 transition-colors hover:text-zinc-100"
              >
                Details <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
