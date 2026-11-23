"use client";

import { useState, ViewTransition } from "react";
import Image from "next/image";
import type { Project } from "@/data/projects";

/**
 * Moldura de navegador com a captura do site (mesmo elemento que faz o "morph" a partir do card).
 * O site ao vivo só carrega quando a pessoa pede, para não disparar pixels de rastreio dos
 * sites dos clientes a cada visita ao portfólio.
 */
export function SitePreview({ project: p }: { project: Project }) {
  const [live, setLive] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const host = new URL(p.url).host;
  const mobile = live && device === "mobile";

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          {live ? "Site ao vivo" : p.embed ? "Pré-visualização" : "Captura da página inteira"}
        </p>
        <div className="flex items-center gap-2">
          {live && (
            <div className="flex rounded-full border border-line p-1 text-xs">
              {(["desktop", "mobile"] as const).map((d) => (
                <button key={d} onClick={() => setDevice(d)} className={`cursor-pointer rounded-full px-3 py-1 transition-colors ${device === d ? "bg-fg text-bg" : "text-muted hover:text-fg"}`}>
                  {d === "desktop" ? "Desktop" : "Celular"}
                </button>
              ))}
            </div>
          )}
          {p.embed && !live && (
            <button onClick={() => setLive(true)} className="cursor-pointer rounded-full border border-line px-4 py-2 text-xs transition-colors hover:border-accent hover:text-accent">
              ▶ Carregar site ao vivo aqui
            </button>
          )}
        </div>
      </div>

      <ViewTransition name={`proj-${p.slug}`} share="morph" default="none">
        <div className={`mx-auto overflow-hidden rounded-xl border border-line bg-bg2 shadow-2xl shadow-black/60 transition-[max-width] duration-500 ${mobile ? "max-w-[400px]" : "max-w-full"}`}>
          <div className="flex items-center gap-3 border-b border-line bg-chrome px-4 py-2.5">
            <span className="flex gap-1.5" aria-hidden><i className="size-2.5 rounded-full bg-[#ff5f57]" /><i className="size-2.5 rounded-full bg-[#febc2e]" /><i className="size-2.5 rounded-full bg-[#28c840]" /></span>
            <span className="min-w-0 flex-1 truncate rounded-md bg-black/40 px-3 py-1 text-center font-mono text-[11px] text-muted">{host}</span>
          </div>
          <div className={`relative bg-white ${mobile ? "h-[720px]" : "aspect-[16/10]"} ${!p.embed ? "overflow-y-auto" : "overflow-hidden"}`}>
            {live ? (
              <>
                <Image src={`/shots/${p.slug}.jpg`} alt="" fill sizes="100vw" className="object-cover object-top" aria-hidden />
                <iframe
                  src={p.url}
                  title={`Site ao vivo: ${p.title}`}
                  onLoad={() => setLoaded(true)}
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 size-full border-0 bg-white transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
                />
              </>
            ) : p.embed ? (
              <Image src={`/shots/${p.slug}.jpg`} alt={`Captura de tela de ${p.title}`} fill priority sizes="(min-width:1400px) 1300px, 100vw" className="object-cover object-top" />
            ) : (
              // sites que bloqueiam iframe: captura da página inteira, rolável dentro da moldura
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`/shots/${p.slug}-full.jpg`} alt={`Captura da página inteira de ${p.title}`} className="block w-full" />
            )}
          </div>
        </div>
      </ViewTransition>
    </div>
  );
}
