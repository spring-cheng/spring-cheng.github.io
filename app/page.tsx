import type { ReactNode } from "react";
import Halftone from "./Halftone";
import Screenshots from "./Screenshots";
import { profile, projects, skills } from "@/data/content";

const pill = "rounded-full border border-white/20 px-4 py-1.5 text-sm no-underline hover:border-accent";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-8 pt-24">
      <h2 id={`${id}-title`} className="font-display text-3xl">{title}</h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

export default function Home() {
  const nav = [
    ["Projects", "#projects"],
    ["About", "#about"],
    ["Contact", "#contact"],
  ];

  return (
    <>
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
        <Halftone />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,var(--bg)_90%)]" />

        <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-end px-4 py-4 sm:px-6 sm:py-5">
          <nav aria-label="Main" className="flex max-w-full items-center gap-0.5 rounded-full border border-white/15 bg-[color-mix(in_srgb,var(--bg)_55%,transparent)] p-1 backdrop-blur sm:gap-2">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="rounded-full px-2.5 py-1.5 text-sm no-underline hover:bg-white/10 hover:text-ink sm:px-4">{label}</a>
            ))}
            <a href={profile.resume} className={`${pill} !px-2.5 sm:!px-4`}>Resume</a>
          </nav>
        </header>

        <div className="relative z-10 [text-shadow:0_2px_28px_#000]">
          <h1 className="font-[family-name:var(--font-geist-pixel-circle)] text-4xl uppercase tracking-[0.08em] sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-6 text-lg tracking-[0.1em] sm:text-3xl">
            {profile.title}
          </p>
          <p className="mt-4 text-muted">{profile.statement}</p>
        </div>

        <a href="#projects" className="absolute bottom-8 z-10 flex items-center gap-2 text-sm text-muted no-underline">
          Projects
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="m6 9 6 6 6-6" /></svg>
        </a>
      </section>

      <main className="mx-auto max-w-3xl px-6 pb-24">
        <Section id="projects" title="Projects">
          <ul className="divide-y divide-rule border-y border-rule">
            {projects.map((p) => (
              <li key={p.title} className="py-9">
                {p.screenshots?.length ? (
                  <Screenshots title={p.title} images={p.screenshots} />
                ) : (
                  p.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.image} alt={`${p.title} screenshot`} className="mb-5 aspect-[16/9] w-full rounded-lg object-cover" />
                  )
                )}
                <h3 className="font-display text-2xl">{p.title}</h3>
                <p className="mt-1 text-sm text-muted">{p.stack}</p>
                <p className="mt-3 max-w-prose whitespace-pre-line">{p.description}</p>
                  {p.note && <p className="mt-2 max-w-prose italic text-muted">{p.note}</p>}
                <p className="mt-4 flex flex-wrap gap-3 text-sm">
                  {p.links.filter((l) => l.href).map((l) => (
                    <a key={l.label} href={l.href} className={pill}>{l.label}</a>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="about" title="About">
          <div className="max-w-prose space-y-4">
            {profile.about.map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="space-y-4">
            {skills.map((s) => (
              <div key={s.group} className="sm:flex sm:gap-6">
                <dt className="w-44 shrink-0 text-ink">{s.group}</dt>
                <dd className="text-muted">{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="contact" title="Contact">
          <p className="mt-4 font-display text-2xl">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
          <p className="mt-5 flex flex-wrap gap-3 text-sm">
            <a href={profile.linkedin} className={pill}>LinkedIn</a>
            <a href={profile.github} className={pill}>GitHub</a>
            <a href={profile.resume} className={pill}>Resume</a>
          </p>
        </Section>

        <footer className="mt-24 text-sm text-muted">© 2027 {profile.name}</footer>
      </main>
    </>
  );
}
