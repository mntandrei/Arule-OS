import {CodeXml, ArrowUpRight, Monitor, Layers, MousePointer2, Database, Sparkles, Globe, Terminal, Cpu, Palette, SlidersHorizontal} from "lucide-react";

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "GSAP",
  "Lucide React",
];

const features = [
  {
    icon: Layers,
    title: "Window Management",
    description:
      "Open and manage multiple independent application windows.",
  },
  {
    icon: MousePointer2,
    title: "Interactive Desktop",
    description:
      "Organize your desktop with draggable application icons.",
  },
  {
    icon: Database,
    title: "Persistent Storage",
    description:
      "Your desktop layout, preferences and active session are remembered.",
  },
  {
    icon: Sparkles,
    title: "Smooth Animations",
    description:
      "Fluid interactions and transitions powered by GSAP.",
  },
  {
    icon: Globe,
    title: "Integrated Browser",
    description:
      "Explore supported websites without leaving your desktop.",
  },
  {
    icon: Terminal,
    title: "Web-Based System",
    description:
      "A desktop-inspired experience running directly in your browser.",
  },
  {
    icon: Palette,
    title: "System Personalization",
    description:
      "Customize your desktop with themes, wallpapers and accent colors.",
  },
  {
    icon: SlidersHorizontal,
    title: "Quick Settings",
    description:
      "Manage simulated Wi-Fi, Bluetooth and volume preferences.",
  },
];

export default function About() {
  return (
    <div className="os-themed mx-auto flex w-full max-w-4xl flex-col gap-8 p-2 text-[color:var(--os-text)]">


      <section
        className="relative isolate overflow-hidden rounded-3xl border border-[color:var(--os-accent-border)] p-6 sm:p-8"
        style={{
          background: `linear-gradient(
            135deg,
            var(--os-accent-soft),
            var(--os-surface) 65%,
            var(--os-sidebar)
          )`,
        }}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full bg-[var(--os-accent-soft)] blur-3xl"
        />

        <div className="flex flex-wrap items-center gap-5">

          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-[color:var(--os-accent-border)] bg-[var(--os-accent-soft)] shadow-[0_0_30px_var(--os-accent-soft)]">
            <Monitor
              size={38}
              strokeWidth={1.6}
              className="text-[color:var(--os-accent)]"
            />
          </div>

          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-2">

              <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--os-accent)] motion-reduce:animate-none" />

              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[color:var(--os-accent)]">
                In Development
              </span>

            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Arule
              <span className="text-[color:var(--os-accent)]">
                {" "}OS
              </span>
            </h1>

            <p className="mt-2 text-sm text-[color:var(--os-muted)]">
              Your desktop. Reimagined for the web.
            </p>
          </div>
        </div>

        <p className="mt-6 max-w-xl text-sm leading-relaxed text-[color:var(--os-muted)]">
          A modern, interactive desktop experience that brings
          the familiarity of an operating system directly into
          your browser.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {["Personal Project", "Front-End Development"].map(
            (label) => (
              <span
                key={label}
                className="rounded-lg border border-[color:var(--os-border)] bg-[var(--os-hover)] px-3 py-1.5 text-[11px] text-[color:var(--os-muted)]">
                {label}
              </span>
            )
          )}

          <span className="rounded-lg border border-[color:var(--os-accent-border)] bg-[var(--os-accent-soft)] px-3 py-1.5 text-[11px] text-[color:var(--os-accent)]">
            Web Desktop
          </span>
        </div>
      </section>


      <section className="space-y-4">

        <div className="flex items-center gap-2">
          <CodeXml
            size={19}
            className="text-[color:var(--os-accent)]"
          />

          <h2 className="text-base font-semibold">
            About the project
          </h2>
        </div>

        <p className="text-sm leading-7 text-[color:var(--os-muted)]">
          Arule OS is a front-end project I built for myself.
          It takes inspiration from the desktop systems we use
          every day. The goal is to bring that desktop feel to
          the web, with interactive applications, movable
          windows, smooth animations and persistent settings.
        </p>

        <p className="text-sm leading-7 text-[color:var(--os-muted)]">
          It is also a space for me to explore reusable
          components, state management, browser storage and
          responsive layouts. The project keeps evolving as
          I introduce new features and improve the experience.
        </p>

      </section>

      <div className="h-px bg-[var(--os-border)]" />


      <section className="space-y-4">

        <div className="flex items-center gap-2">
          <Cpu
            size={19}
            className="text-[color:var(--os-accent)]"
          />

          <h2 className="text-base font-semibold">
            Technology stack
          </h2>
        </div>

        <p className="text-xs text-[color:var(--os-muted)]">
          The technologies powering Arule OS.
        </p>

        <div className="flex flex-wrap gap-3 py-1">
          {technologies.map((technology) => (
            <span
              key={technology}
              className="cursor-default rounded-xl border border-[color:var(--os-border)] bg-[var(--os-hover)] px-4 py-2.5 text-xs font-medium text-[color:var(--os-muted)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[color:var(--os-accent-border)] hover:bg-[var(--os-accent-soft)] hover:text-[color:var(--os-accent)] hover:shadow-[0_0_20px_var(--os-accent-soft)] motion-reduce:transform-none motion-reduce:transition-none">
              {technology}
            </span>
          ))}
        </div>

      </section>

      <div className="h-px bg-[var(--os-border)]" />


      <section className="space-y-4">

        <div className="flex items-center gap-2">
          <Sparkles
            size={19}
            className="text-[color:var(--os-accent)]"
          />

          <h2 className="text-base font-semibold">
            System features
          </h2>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,210px),1fr))] gap-3">

          {features.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="group rounded-2xl border border-[color:var(--os-border)] bg-[var(--os-hover)] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[color:var(--os-accent-border)] hover:bg-[var(--os-accent-soft)] hover:shadow-[0_5px_25px_var(--os-accent-soft)] motion-reduce:transform-none motion-reduce:transition-none">

              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[color:var(--os-border)] bg-[var(--os-surface)] text-[color:var(--os-accent)] transition-all duration-300 group-hover:scale-105 group-hover:border-[color:var(--os-accent-border)] group-hover:bg-[var(--os-accent-soft)] motion-reduce:transform-none motion-reduce:transition-none">

                <Icon size={20} strokeWidth={1.8} />

              </div>

              <h3 className="text-sm font-medium text-[color:var(--os-text)] transition-colors group-hover:text-[color:var(--os-accent)]">
                {title}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-[color:var(--os-muted)]">
                {description}
              </p>

            </article>
          ))}

        </div>

      </section>

      <section className="rounded-2xl border border-[color:var(--os-accent-border)] bg-[var(--os-accent-soft)] p-5">

        <div className="flex items-center gap-3">

          <span
            aria-hidden="true"
            className="relative flex h-2.5 w-2.5 shrink-0"
          >
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--os-accent)] opacity-50 motion-reduce:animate-none" />

            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--os-accent)]" />
          </span>

          <h2 className="text-sm font-medium text-[color:var(--os-accent)]">
            Active development
          </h2>

        </div>

        <p className="mt-3 text-xs leading-relaxed text-[color:var(--os-muted)]">
          Arule OS is an ongoing project. New applications,
          system features and improvements will be introduced
          as development continues.
        </p>

      </section>


      <footer className="flex flex-wrap items-center justify-between gap-5 border-t border-[color:var(--os-border)] pt-6">

        <div className="flex items-center gap-3">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[color:var(--os-accent-border)] bg-[var(--os-accent-soft)] text-lg font-semibold text-[color:var(--os-accent)]">
            A
          </div>

          <div>
            <p className="text-sm font-semibold text-[color:var(--os-text)]">
              Muntianu Andrei
            </p>

            <p className="mt-1 text-xs text-[color:var(--os-muted)]">
              Designer & Front-End Developer
            </p>
          </div>

        </div>

        <a
          href="https://github.com/mntandrei"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-3 rounded-xl border border-[color:var(--os-border)] bg-[var(--os-hover)] px-4 py-3 text-sm font-medium text-[color:var(--os-text)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[color:var(--os-accent-border)] hover:bg-[var(--os-accent-soft)] hover:text-[color:var(--os-accent)] hover:shadow-[0_0_20px_var(--os-accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--os-accent)] motion-reduce:transform-none motion-reduce:transition-none">
          <CodeXml size={18} />

          View on GitHub

          <ArrowUpRight
            size={15}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
          />
        </a>

      </footer>


      <div className="flex flex-col items-center gap-3 pb-3 pt-2">

        <div className="h-px w-20 bg-linear-to-r from-transparent via-[var(--os-accent)] to-transparent opacity-50" />

        <p className="text-center text-[10px] uppercase tracking-[0.25em] text-[color:var(--os-muted)]">
          Arule OS — Built for the web
        </p>

      </div>
    </div>
  );
}