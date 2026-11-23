import raw from "./projects.json";

export type CategoryId = "sistemas" | "saude" | "negocios" | "educacao" | "eventos";

export type Project = {
  slug: string;
  title: string;
  kind: string;
  cat: CategoryId;
  featured: boolean;
  desc: string;
  tech: string[];
  url: string;
  /** mês de criação do repositório (YYYY-MM) */
  date: string;
  /** false = o site bloqueia iframe (X-Frame-Options), então usamos a captura de tela */
  embed: boolean;
};

export const categories: { id: CategoryId; label: string }[] = [
  { id: "sistemas", label: "Sistemas & Apps" },
  { id: "saude", label: "Saúde" },
  { id: "negocios", label: "Negócios & Institucional" },
  { id: "educacao", label: "Educação" },
  { id: "eventos", label: "Eventos & Lançamentos" },
];

export const projects = raw as Project[];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const categoryLabel = (id: CategoryId) => categories.find((c) => c.id === id)!.label;

const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
export const formatDate = (ym: string) => {
  const [y, m] = ym.split("-");
  return `${MONTHS[Number(m) - 1]} ${y}`;
};

export const siteConfig = {
  name: "Bryan Johnson",
  role: "Programador front-end",
  city: "Curitiba",
  stack: ["React", "Next.js", "WordPress"],
  github: "https://github.com/BryanJohn2901",
};
