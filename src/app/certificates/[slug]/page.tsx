import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { certificates } from "@/lib/data";
import HeroParticles from "@/components/HeroParticles";

export function generateStaticParams() {
  return certificates.map((cert) => ({ slug: cert.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cert = certificates.find((c) => c.slug === slug);
  if (!cert) return {};
  return {
    title: `${cert.title} — Certificate`,
    description: cert.description,
  };
}

export default async function CertificateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cert = certificates.find((c) => c.slug === slug);
  if (!cert) notFound();

  const credentialHref = cert.credentialUrl ?? cert.image ?? "#";

  return (
    <main className="relative px-6 py-16">
      <HeroParticles />
      <div className="relative mx-auto max-w-4xl">
        <Link
          href="/#certificates"
          className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-zinc-100"
        >
          <span aria-hidden="true">&larr;</span> Back to certificates
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          {cert.image && (
            <div
              className="mx-auto w-full overflow-hidden rounded-lg border border-zinc-800"
              style={cert.aspectRatio ? { aspectRatio: cert.aspectRatio } : undefined}
            >
              <img
                src={cert.image}
                alt={cert.title}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          <div>
            <p className="text-xs uppercase tracking-widest text-zinc-500">
              {cert.issuer}
            </p>
            <h1 className="mt-2 text-2xl font-semibold leading-snug text-zinc-50">
              {cert.title}
            </h1>
            <p className="mt-2 text-sm text-zinc-500">{cert.date}</p>

            {cert.description && (
              <p className="mt-5 text-sm leading-relaxed text-zinc-400">
                {cert.description}
              </p>
            )}

            {cert.skills && cert.skills.length > 0 && (
              <div className="mt-6">
                <h2 className="text-xs font-medium uppercase tracking-widest text-zinc-500">
                  Skills
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={credentialHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-300"
              >
                {cert.credentialUrl ? "Verify credential" : "View certificate"}
              </a>
              <Link
                href="/#certificates"
                className="rounded-lg border border-zinc-700 px-4 py-2 text-sm text-zinc-300 transition-colors hover:border-zinc-500 hover:text-zinc-50"
              >
                All certificates
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
