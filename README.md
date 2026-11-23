# Portfólio · Bryan Johnson

Next.js 16 (App Router) + Tailwind v4. Transições de página nativas com `<ViewTransition>` (React 19.3).

```bash
npm run dev      # desenvolvimento
npm run build && npm start
```

## Como editar

- Textos e lista de projetos: `scripts/curated.json` → `node scripts/build-data.mjs` (gera `data/projects.json`).
- Capturas de tela: `node scripts/shoot.mjs [slug...]` (usa o Chrome local; gera `public/shots/`).
- Para atualizar `scripts/meta.json` (URL ao vivo, data de criação), reexecute a coleta a partir do GitHub.
