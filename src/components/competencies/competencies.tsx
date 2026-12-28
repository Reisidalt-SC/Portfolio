// Seção de competências técnicas em grade editorial limpa

import { Separator } from "@/components/ui/separator"
import { I18N, type Lang } from "@/data/i18n"

interface CompetenciesProps {
  lang: Lang
}

const SKILLS_GROUPS = {
  pt: [
    {
      title: "React & Front-end",
      items: "React 19 · Vite · React Router · React Hook Form · Axios",
    },
    {
      title: "JavaScript & TypeScript",
      items: "ES6+ · TypeScript · Lógica · Estruturas de Dados · DOM",
    },
    {
      title: "UI & Estilização",
      items: "Tailwind CSS · SCSS / Sass · shadcn/ui · HTML5 · CSS3",
    },
    {
      title: "Node.js & APIs REST",
      items: "Node.js · Express 5 · Sequelize ORM · JWT · Zod",
    },
    {
      title: "SQL & Análise de Dados",
      items: "MySQL · SQL · Python · Microsoft Excel · SheetJS / ExcelJS",
    },
    {
      title: "Engenharia & Git",
      items: "Git · GitHub · GitHub Actions · Testes Automatizados · Inglês Técnico",
    },
  ],
  en: [
    {
      title: "React & Front-end",
      items: "React 19 · Vite · React Router · React Hook Form · Axios",
    },
    {
      title: "JavaScript & TypeScript",
      items: "ES6+ · TypeScript · Logic · Data Structures · DOM",
    },
    {
      title: "UI & Styling",
      items: "Tailwind CSS · SCSS / Sass · shadcn/ui · HTML5 · CSS3",
    },
    {
      title: "Node.js & REST APIs",
      items: "Node.js · Express 5 · Sequelize ORM · JWT · Zod",
    },
    {
      title: "SQL & Data Analysis",
      items: "MySQL · SQL · Python · Microsoft Excel · SheetJS / ExcelJS",
    },
    {
      title: "Engineering & Git",
      items: "Git · GitHub · GitHub Actions · Automated Testing · Technical English",
    },
  ],
} as const

export default function Competencies({ lang }: CompetenciesProps) {
  const t = I18N[lang]
  const groups = SKILLS_GROUPS[lang]

  return (
    <section id="skills" className="max-w-5xl mx-auto px-6 sm:px-8 py-20 sm:py-24">
      <Separator className="mb-16 sm:mb-20" />
      <div className="mb-12">
        <span className="font-code text-xs text-[var(--brand-accent)] uppercase tracking-[0.18em]">
          {t.skills_eyebrow}
        </span>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-foreground mt-1">
          {t.skills_title}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
        {groups.map((group) => (
          <div key={group.title}>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-foreground">
              {group.title}
            </h3>
            <p className="mt-1.5 font-code text-xs text-muted-foreground leading-relaxed">
              {group.items}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
