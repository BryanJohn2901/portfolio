"use client";

import { useLayoutEffect, useState, ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { categories, projects, type CategoryId, type Project } from "@/data/projects";

type Filter = "todos" | CategoryId;
const SCROLL_KEY = "portfolio:home-scroll";

export function ProjectGrid() {
  const [filter, setFilter] = useState<Filter>("todos");
  const list = filter === "todos" ? projects : projects.filter((p) => p.cat === filter);

  // ao voltar de um projeto, devolve a rolagem para onde o usuário estava
  useLayoutEffect(() => {
    let y: number | null = null;
    try {
      const saved = sessionStorage.getItem(SCROLL_KEY);
      if (saved) { y = Number(saved); sessionStorage.removeItem(SCROLL_KEY); }
    } catch {}
    if (y === null) return;
    window.scrollTo(0, y);
    // o Next reseta a rolagem ao trocar de página, depois deste efeito: reaplica no próximo frame
    const raf = requestAnimationFrame(() => window.scrollTo(0, y));
    const t = setTimeout(() => window.scrollTo(0, y), 80);
    return () => { cancelAnimationFrame(raf); clearTimeout(t); };
  }, []);

  const remember = () => {
    try { if (filter === "todos") sessionStorage.setItem(SCROLL_KEY, String(window.scrollY)); } catch {}
  };

  const counts = Object.fromEntries(categories.map((c) => [c.id, projects.filter((p) => p.cat === c.id).length]));

  return (
    <section id="projetos" className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
      <div className="flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-end md:justify-between">
        <h2 className="font-serif text-4xl sm:text-5xl">
          Projetos <span className="text-muted italic">({list.length})</span>
        </h2>
        <div role="tablist" aria-label="Filtrar por categoria" className="flex flex-wrap gap-2">
          <Chip active={filter === "todos"} onClick={() => setFilter("todos")}>Todos <sup>{projects.length}</sup></Chip>
          {categories.map((c) => (
            <Chip key={c.id} active={filter === c.id} onClick={() => setFilter(c.id)}>
              {c.label} <sup>{counts[c.id]}</sup>
            </Chip>
          ))}
        </div>
      </div>

      <ul className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <li key={p.slug} className="rise" style={{ animationDelay: `${Math.min(i, 9) * 45}ms` }}>
            <Card project={p} index={projects.indexOf(p) + 1} onOpen={remember} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors [&_sup]:ml-1 [&_sup]:font-mono [&_sup]:text-[10px] ${
        active ? "border-fg bg-fg text-bg" : "border-line text-muted hover:border-muted hover:text-fg"
      }`}
    >
      {children}
    </button>
  );
}

function Card({ project: p, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  return (
    <Link href={`/projetos/${p.slug}`} transitionTypes={["nav-forward"]} onClick={onOpen} className="group block">
      <ViewTransition name={`proj-${p.slug}`} share="morph" default="none">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-bg2">
          <Image
            src={`/shots/${p.slug}.jpg`}
            alt={`Captura de tela de ${p.title}`}
            fill
            sizes="(min-width:1024px) 440px, (min-width:640px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="absolute right-3 top-3 grid size-9 translate-y-1 place-items-center rounded-full bg-accent text-lg text-black opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">↗</span>
          {p.featured && (
            <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest backdrop-blur">Destaque</span>
          )}
        </div>
      </ViewTransition>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-lg font-medium leading-tight transition-colors group-hover:text-accent">{p.title}</h3>
        <span className="font-mono text-xs text-muted">{String(index).padStart(2, "0")}</span>
      </div>
      <p className="mt-1 text-sm text-muted">{p.kind}</p>
    </Link>
  );
}
