import { personalInfo } from "@/lib/data";
import HeroParticles from "./HeroParticles";
import NetworkSphere from "./NetworkSphere";
import AnimatedRole from "./AnimatedRole";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6">
      <HeroParticles />

      <div className="mx-auto flex w-full max-w-6xl items-center gap-16 lg:gap-24">
        <div className="flex flex-1 flex-col">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-50 md:text-3xl lg:text-4xl">
            {personalInfo.name}
          </h1>

          <p className="mt-2 text-base tracking-wider text-zinc-500 md:text-lg">
            Hi, I&apos;m <AnimatedRole />
          </p>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-400">
            {personalInfo.tagline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="rounded-lg bg-zinc-50 px-5 py-2.5 text-xs font-medium text-black transition-colors hover:bg-white"
            >
              View Work
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-zinc-700 px-5 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:text-zinc-50"
            >
              Get in Touch
            </a>
          </div>
        </div>

        <div className="hidden flex-1 self-stretch lg:block">
          <NetworkSphere />
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-chevron">
        <svg
          width="20"
          height="30"
          viewBox="0 0 20 30"
          fill="none"
          className="text-zinc-600"
        >
          <rect x="1" y="1" width="18" height="28" rx="9" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="10" cy="10" r="2" fill="currentColor" />
        </svg>
      </div>
    </section>
  );
}
