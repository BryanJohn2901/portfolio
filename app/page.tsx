import { NavTransition } from "@/components/nav-transition";
import { ProjectGrid } from "@/components/project-grid";
import { categories, projects, siteConfig } from "@/data/projects";

export default function Home() {
  return (
    <NavTransition>
      <main className="flex-1">
        <header className="mx-auto flex w-full max-w-[1400px] items-center justify-between px-5 py-6 sm:px-8">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            <span className="mr-2 inline-block size-2 rounded-full bg-accent align-middle" /> {siteConfig.name}
          </span>
          <nav className="flex gap-6 text-sm text-muted">
            <a href="#projetos" className="transition-colors hover:text-fg">Projetos</a>
            <a href={siteConfig.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-fg">GitHub ↗</a>
          </nav>
        </header>

        <section className="relative mx-auto w-full max-w-[1400px] px-5 pb-24 pt-16 sm:px-8 sm:pt-28">
          <div aria-hidden className="pointer-events-none absolute -top-10 right-0 h-[420px] w-[420px] rounded-full bg-accent/20 blur-[120px]" />
          <p className="rise font-mono text-xs uppercase tracking-[0.25em] text-muted">
            {siteConfig.role} · {siteConfig.city}
          </p>
          <h1 className="rise mt-6 max-w-5xl font-serif text-[clamp(3rem,9vw,8.5rem)] leading-[0.95] tracking-tight" style={{ animationDelay: "80ms" }}>
            Sites e sistemas que <em className="text-accent">funcionam</em> e vendem.
          </h1>
          <div className="rise mt-10 flex max-w-5xl flex-col gap-8 md:flex-row md:items-end md:justify-between" style={{ animationDelay: "180ms" }}>
            <p className="max-w-xl text-lg leading-relaxed text-muted">
              Sou {siteConfig.name}, {siteConfig.role.toLowerCase()} com {siteConfig.stack.slice(0, -1).join(", ")} e {siteConfig.stack.at(-1)}.
              Aqui estão {projects.length} projetos que já publiquei: de clínicas e agências a plataformas de educação, landing pages de lançamento e ferramentas web.
            </p>
            <dl className="flex gap-10">
              <div><dt className="font-mono text-[10px] uppercase tracking-widest text-muted">Projetos no ar</dt><dd className="font-serif text-5xl">{projects.length}</dd></div>
              <div><dt className="font-mono text-[10px] uppercase tracking-widest text-muted">Categorias</dt><dd className="font-serif text-5xl">{categories.length}</dd></div>
            </dl>
          </div>
        </section>

        <ProjectGrid />

        <footer className="mx-auto mt-32 w-full max-w-[1400px] border-t border-line px-5 py-12 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <p className="font-serif text-4xl sm:text-6xl">Vamos construir <em className="text-accent">o próximo</em>?</p>
            <a href={siteConfig.github} target="_blank" rel="noreferrer" className="w-fit rounded-full border border-line px-6 py-3 text-sm transition-colors hover:border-accent hover:text-accent">
              github.com/BryanJohn2901 ↗
            </a>
          </div>
          <p className="mt-12 font-mono text-xs text-muted">© 2026 {siteConfig.name}</p>
        </footer>
      </main>
    </NavTransition>
  );
}
