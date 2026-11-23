import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { NavTransition } from "@/components/nav-transition";
import { SitePreview } from "@/components/site-preview";
import { categoryLabel, formatDate, getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projetos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: p.title, description: p.desc } : {};
}

export default async function ProjectPage({ params }: PageProps<"/projetos/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  const prev = projects[(i - 1 + projects.length) % projects.length];

  return (
    <NavTransition>
      {/* botão fixo de voltar: sempre visível no topo, mesmo rolando a página */}
      <ViewTransition name="project-bar" default="none">
        <div className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/75 backdrop-blur-xl">
          <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-8">
            <Link
              href="/"
              transitionTypes={["nav-back"]}
              className="group flex items-center gap-2 rounded-full border border-line bg-bg2 py-2 pl-3 pr-5 text-sm transition-colors hover:border-accent hover:text-accent"
            >
              <span aria-hidden className="transition-transform group-hover:-translate-x-1">←</span>
              Voltar ao portfólio
            </Link>
            <span className="hidden truncate font-mono text-xs uppercase tracking-widest text-muted md:block">{p.title}</span>
            <a href={p.url} target="_blank" rel="noreferrer" className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-black transition-opacity hover:opacity-85">
              Abrir site ↗
            </a>
          </div>
        </div>
      </ViewTransition>

      <main className="mx-auto w-full max-w-[1400px] flex-1 px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <p className="rise font-mono text-xs uppercase tracking-[0.25em] text-accent">
          {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} · {p.kind}
        </p>
        <h1 className="rise mt-4 max-w-5xl font-serif text-[clamp(2.75rem,8vw,7rem)] leading-[0.95] tracking-tight" style={{ animationDelay: "60ms" }}>
          {p.title}
        </h1>

        <div className="rise mt-10 grid gap-10 md:grid-cols-[1.4fr_1fr]" style={{ animationDelay: "140ms" }}>
          <p className="max-w-2xl text-lg leading-relaxed text-muted">{p.desc}</p>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 text-sm">
            <Meta label="Categoria">{categoryLabel(p.cat)}</Meta>
            <Meta label="No GitHub desde">{formatDate(p.date)}</Meta>
            <div className="col-span-2">
              <dt className="mb-2 font-mono text-[10px] uppercase tracking-widest text-muted">Tecnologias</dt>
              <dd className="flex flex-wrap gap-2">
                {p.tech.map((t) => <span key={t} className="rounded-full border border-line px-3 py-1 text-xs">{t}</span>)}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-14">
          <SitePreview project={p} />
        </div>

        <nav className="mt-24 grid gap-4 border-t border-line pt-10 sm:grid-cols-2" aria-label="Outros projetos">
          <Link href={`/projetos/${prev.slug}`} transitionTypes={["nav-back"]} className="group rounded-xl border border-line p-6 transition-colors hover:border-muted">
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted">← Anterior</span>
            <span className="mt-2 block font-serif text-3xl transition-colors group-hover:text-accent">{prev.title}</span>
          </Link>
          <Link href={`/projetos/${next.slug}`} transitionTypes={["nav-forward"]} className="group rounded-xl border border-line p-6 text-right transition-colors hover:border-muted">
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted">Próximo →</span>
            <span className="mt-2 block font-serif text-3xl transition-colors group-hover:text-accent">{next.title}</span>
          </Link>
        </nav>
      </main>
    </NavTransition>
  );
}

function Meta({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="mb-1 font-mono text-[10px] uppercase tracking-widest text-muted">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}
