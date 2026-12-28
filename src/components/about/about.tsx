// Seção unificada Sobre + Contato (#sobre) no mesmo fundo e com divisória suave sem bordas rígidas

import type { CSSProperties } from "react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import Footer from "@/components/footer/footer"
import { ChessPieceIcon } from "@/data/chess-icons"
import { I18N, type Lang } from "@/data/i18n"
import "./about.scss"

interface AboutProps {
  lang: Lang
  onCopyEmail: () => void
  onNotify: (msg: string) => void
}

// Pilares de desenvolvimento que substituem o minicurrículo tradicional
const ENGINEERING_PILLARS = {
  pt: [
    {
      index: "01",
      piece: "♖",
      title: "Arquitetura & Clareza",
      desc: "Código legível, tipagem rigorosa em TypeScript e separação limpa entre interface, regras de negócio e persistência.",
    },
    {
      index: "02",
      piece: "♘",
      title: "Planejamento & Visão Sistêmica",
      desc: "Mapeio requisitos, cenários de borda e trade-offs de arquitetura e desempenho antes da implementação, reduzindo retrabalho e garantindo entregas previsíveis.",
    },
    {
      index: "03",
      piece: "♗",
      title: "Orientação a Dados",
      desc: "Modelagem relacional em SQL/MySQL, integridade de registros e análise prática com Python, Excel e estatística.",
    },
    {
      index: "04",
      piece: "♙",
      title: "Formação & Evolução Contínua",
      desc: "Bacharelado em Engenharia de Software (UniCesumar, 2024–2029), projetos em produção e inglês técnico para documentação.",
    },
  ],
  en: [
    {
      index: "01",
      piece: "♖",
      title: "Architecture & Clarity",
      desc: "Readable code, strict TypeScript typing, and clean separation between UI, business rules, and data persistence.",
    },
    {
      index: "02",
      piece: "♘",
      title: "Planning & Systems Thinking",
      desc: "I map requirements, edge cases, and architectural or performance trade-offs before implementation, reducing rework and ensuring predictable delivery.",
    },
    {
      index: "03",
      piece: "♗",
      title: "Data-Driven Mindset",
      desc: "Relational modeling with SQL/MySQL, data integrity checks, and practical analysis using Python and spreadsheets.",
    },
    {
      index: "04",
      piece: "♙",
      title: "Continuous Growth",
      desc: "B.Sc. in Software Engineering (UniCesumar, 2024–2029), shipped projects, and technical English for documentation.",
    },
  ],
} as const

export default function About({ lang, onCopyEmail, onNotify }: AboutProps) {
  const t = I18N[lang]
  const pillars = ENGINEERING_PILLARS[lang]

  return (
    <section id="sobre" className="w-full bg-[var(--surface-alt)] border-t border-border">
      {/* Bloco Sobre Mim + Princípios de Engenharia */}
      <div className="max-w-5xl mx-auto px-6 sm:px-8 pt-24 sm:pt-28 pb-12 sm:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-5">
              <Avatar className="size-20 sm:size-22 rounded-2xl border border-[var(--border-strong)] bg-card">
                <AvatarFallback className="rounded-2xl bg-card font-code text-2xl sm:text-[1.7rem] font-bold tracking-tight text-foreground">
                  RS<span className="text-[var(--brand-accent)]">_</span>
                </AvatarFallback>
              </Avatar>
              <div>
                <span className="font-code text-xs text-[var(--brand-accent)] uppercase tracking-[0.16em]">
                  {t.about_eyebrow}
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-foreground mt-0.5">
                  Reisidalt Santana
                </h2>
                <p className="font-code text-xs text-[var(--ink-faint)] mt-0.5">
                  {t.about_location}
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">{t.about_p1}</p>
            <p className="text-sm leading-relaxed text-muted-foreground">{t.about_p2}</p>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-center justify-between gap-2 pb-3 font-code text-[11px] uppercase tracking-[0.16em] text-[var(--ink-faint)]">
              <span>{t.about_pillars_eyebrow}</span>
              <span className="text-[var(--brand-accent)]">01 — 04</span>
            </div>
            <Separator />
            {pillars.map((item) => (
              <div key={item.index}>
                <div className="py-4 flex items-start gap-4">
                  <div
                    className="size-9 rounded-lg border border-border bg-card flex items-center justify-center shrink-0 mt-0.5 text-foreground"
                    style={{ "--piece-accent": "var(--brand-accent)" } as CSSProperties}
                  >
                    <ChessPieceIcon symbol={item.piece} variant="runic" className="size-5" />
                  </div>
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center gap-2.5">
                      <span className="font-code text-[11px] font-bold text-[var(--brand-accent)]">
                        {item.index}
                      </span>
                      <h3 className="font-display font-bold text-[15px] text-foreground">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-[13px] text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
                <Separator />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Linha divisória contínua que surge e desaparece suavemente nas extremidades */}
      <div className="max-w-6xl mx-auto px-6 sm:px-8" aria-hidden="true">
        <div className="about-contact-divider" />
      </div>

      {/* Bloco Contato integrado à mesma seção e fundo */}
      <Footer lang={lang} onCopyEmail={onCopyEmail} onNotify={onNotify} />
    </section>
  )
}
