import { personalInfo } from "@/lib/data";

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

export default function ContactSection() {
  const links = [
    {
      label: "Email",
      href: `mailto:${personalInfo.email}`,
      icon: <MailIcon />,
    },
    {
      label: "GitHub",
      href: personalInfo.github,
      icon: <GitHubIcon />,
    },
    {
      label: "LinkedIn",
      href: personalInfo.linkedin,
      icon: <LinkedInIcon />,
    },
    {
      label: "Download Resume",
      href: personalInfo.resumeUrl,
      icon: <DownloadIcon />,
      download: true,
    },
  ];

  return (
    <section id="contact" className="px-6 py-40">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-sm font-medium uppercase tracking-widest text-zinc-500">
          Contact
        </h2>

        <p className="mt-6 max-w-md text-base leading-relaxed text-zinc-400">
          Interested in collaborating or have a question? Reach out through any of the channels below.
        </p>

        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.download ? { download: true } : { target: "_blank", rel: "noopener noreferrer" })}
              className="flex items-center gap-3 rounded-lg border border-zinc-800 px-5 py-4 text-sm text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-50"
            >
              <span className="shrink-0">{link.icon}</span>
              <span>{link.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
