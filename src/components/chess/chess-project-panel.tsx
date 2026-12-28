// Painel direito do tabuleiro exibindo o projeto correspondente à peça clicada

import type { CSSProperties } from "react"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChessPieceIcon } from "@/data/chess-icons"
import {
  API_COMING_SOON,
  formatTechSentence,
  type ProjectItem,
} from "@/data/portfolio-data"
import { cn } from "@/lib/utils"
import type { BoardId } from "./chess-data"

interface ChessProjectPanelProps {
  currentBoard: BoardId
  currentKey: string
  areaTitle: string
  webProjectsList: ProjectItem[]
  activeWebProject: ProjectItem | null
  currentSlideIdx: number
  apiProjectsList: ProjectItem[]
  activeApiProject: ProjectItem | null
  onSelectWebSlide: (index: number) => void
  onSelectApiKey: (pieceKey: string) => void
  onScrollToStudy: (projectId: string) => void
}

export default function ChessProjectPanel({
  currentBoard,
  currentKey,
  areaTitle,
  webProjectsList,
  activeWebProject,
  currentSlideIdx,
  apiProjectsList,
  activeApiProject,
  onSelectWebSlide,
  onSelectApiKey,
  onScrollToStudy,
}: ChessProjectPanelProps) {
  // Cartão "Em breve" para a peça Bispo (Dados) no tabuleiro WEB
  if (currentBoard === "web" && currentKey === "data") {
    return (
      <div className="chess-right-col">
        <Card className="border-dashed border-[var(--accent-border)] p-5 sm:p-6 space-y-4">
          <div className="space-y-2">
            <Badge className="font-code text-[11px] font-bold">Em breve</Badge>
            <h4 className="font-display font-bold text-xl text-foreground leading-snug">
              Análise de Dados — Estudos públicos em preparação.
            </h4>
            <p className="text-[13px] text-muted-foreground leading-relaxed">
              Notebooks exploratórios, consultas SQL e indicadores conectados às bases reais de
              estoque e finanças (Python, SQL, Excel e estatística descritiva).
            </p>
            <div className="font-code text-[11px] text-[var(--chess-subtle)]">
              SELECT categoria, AVG(margem) FROM estoque GROUP BY categoria;
            </div>
          </div>

          <div className="rounded-lg bg-background border border-border p-3.5">
            <div className="flex items-center justify-between font-code text-[10px] text-[var(--chess-subtle)] mb-2.5">
              <span>eda_preview.sql</span>
              <span className="text-[var(--brand-accent)] font-bold">SQL · Python</span>
            </div>
            <div className="flex items-end gap-2 h-16">
              {[38, 62, 48, 86, 70, 94].map((height, idx) => (
                <div
                  key={height}
                  className="flex-1 rounded-t"
                  style={{
                    height: `${height}%`,
                    background:
                      idx >= 4
                        ? "var(--brand-accent)"
                        : "color-mix(in srgb, var(--brand-accent) 30%, transparent)",
                  }}
                />
              ))}
            </div>
          </div>
        </Card>
      </div>
    )
  }

  // Cartão de projeto Web (Front-end / Back-end / Todos)
  if (currentBoard === "web" && activeWebProject) {
    const otherWebProjects = webProjectsList
      .map((item, idx) => ({ item, idx }))
      .filter((entry) => entry.idx !== currentSlideIdx)

    return (
      <div className="chess-right-col">
        <div className="space-y-4">
          <div
            className="w-full aspect-[16/10] rounded-xl overflow-hidden bg-card border border-border"
            style={{ boxShadow: "var(--shadow-soft)" }}
          >
            <img
              src={activeWebProject.image}
              alt={activeWebProject.title}
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="space-y-2">
            <h4 className="font-display font-extrabold text-[1.45rem] leading-tight text-foreground">
              {activeWebProject.title}
            </h4>
            <p className="text-[13.5px] leading-relaxed text-muted-foreground">
              {activeWebProject.shortDesc}
            </p>
            <p className="text-xs leading-relaxed text-[var(--chess-subtle)] pt-0.5">
              {formatTechSentence(activeWebProject.techs)}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-0.5">
            {activeWebProject.demo && (
              <a
                href={activeWebProject.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "flex-1 min-w-[120px] h-10 px-4 text-[13px] font-bold"
                )}
              >
                Ver demo
              </a>
            )}
            {activeWebProject.repo && (
              <a
                href={activeWebProject.repo}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "flex-1 min-w-[130px] h-10 px-4 border-[var(--border-strong)] bg-card text-foreground hover:border-[var(--brand-accent)] text-[13px] font-semibold"
                )}
              >
                Código no GitHub
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => onScrollToStudy(activeWebProject.id)}
            className="w-full py-2 border-y border-border font-code text-[11px] text-muted-foreground hover:text-[var(--brand-accent)] transition flex items-center justify-between cursor-pointer"
          >
            <span>Ver arquitetura completa em Detalhes</span>
            <span className="text-[var(--brand-accent)]">↓</span>
          </button>

          {otherWebProjects.length > 0 && (
            <div className="pt-1 space-y-2">
              <div className="text-xs font-bold text-foreground">
                Outros projetos de {areaTitle}
              </div>
              <div className="space-y-1.5">
                {otherWebProjects.map(({ item, idx }) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectWebSlide(idx)}
                    className="sibling-btn"
                  >
                    <span className="truncate">{item.title}</span>
                    <span className="text-xs text-[var(--chess-subtle)]">→</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  // Cartão "Em breve" para peças reservadas no tabuleiro II · APIs
  const comingSoonSlot = API_COMING_SOON[currentKey]
  if (currentBoard === "api" && comingSoonSlot) {
    return (
      <div className="chess-right-col">
        <Card className="border-dashed border-[var(--accent-border)] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-code text-[11px] text-[var(--brand-accent)] font-bold">
              {comingSoonSlot.notation}
            </span>
            <Badge className="font-code text-[10px] font-bold">Em breve</Badge>
          </div>

          <div
            className="w-12 h-12 p-2.5 rounded-xl bg-background border border-[var(--api-accent-border)] text-foreground flex items-center justify-center"
            style={{ "--piece-accent": "var(--api-accent)" } as CSSProperties}
          >
            <ChessPieceIcon symbol={comingSoonSlot.piece} variant="tech" />
          </div>

          <div className="space-y-2">
            <h4 className="font-display font-bold text-xl text-foreground">
              {comingSoonSlot.title}
            </h4>
            <p className="text-[13px] text-muted-foreground leading-relaxed">
              {comingSoonSlot.desc}
            </p>
            <div className="font-code text-[11px] text-[var(--chess-subtle)] pt-1">
              {comingSoonSlot.formula}
            </div>
          </div>

          <div className="pt-2 space-y-1.5">
            <div className="text-xs font-bold text-foreground">
              Projetos ativos com API Keys
            </div>
            {apiProjectsList.map((apiProject) => (
              <button
                key={apiProject.id}
                type="button"
                onClick={() => onSelectApiKey(apiProject.pieceKey)}
                className="sibling-btn"
              >
                <span className="truncate">{apiProject.fullTitle ?? apiProject.title}</span>
                <span className="text-xs text-[var(--chess-subtle)]">→</span>
              </button>
            ))}
          </div>
        </Card>
      </div>
    )
  }

  // Cartão de projeto ativo no tabuleiro II · APIs
  // Tabularium fica sem imagem (ícone Torre Tech), enquanto Ludus e Eloquium mostram suas prévias reais
  if (currentBoard === "api" && activeApiProject) {
    const otherApiProjects = apiProjectsList.filter((item) => item.pieceKey !== currentKey)

    return (
      <div className="chess-right-col">
        <div className="space-y-4">
          {activeApiProject.image ? (
            activeApiProject.layout === "mobile" ? (
              <div
                className="w-full aspect-[16/10] rounded-xl overflow-hidden bg-card border border-border p-3 flex items-center justify-center gap-3"
                style={{ boxShadow: "var(--shadow-soft)" }}
              >
                {activeApiProject.screens.slice(0, 3).map((screen) => (
                  <div
                    key={screen.caption}
                    className="h-full aspect-[9/19.5] rounded-lg overflow-hidden border border-[var(--border-strong)] bg-background"
                  >
                    <img
                      src={screen.image ?? activeApiProject.image}
                      alt={screen.caption}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div
                className="w-full aspect-[16/10] rounded-xl overflow-hidden bg-card border border-border"
                style={{ boxShadow: "var(--shadow-soft)" }}
              >
                <img
                  src={activeApiProject.image}
                  alt={activeApiProject.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            )
          ) : (
            <div className="w-full rounded-xl bg-card border border-border p-5 flex items-center gap-4">
              <div
                className="w-12 h-12 p-2 rounded-xl bg-background border border-[var(--api-accent-border)] text-foreground flex items-center justify-center shrink-0"
                style={{ "--piece-accent": "var(--api-accent)" } as CSSProperties}
              >
                <ChessPieceIcon symbol={activeApiProject.pieceSymbol} variant="tech" />
              </div>
              <div className="min-w-0">
                <div className="font-code text-[11px] text-[var(--brand-accent)] font-bold">
                  {activeApiProject.pieceSymbol} · {activeApiProject.title}
                </div>
                <div className="font-code text-[11px] text-[var(--chess-subtle)] truncate mt-0.5">
                  {activeApiProject.badge}
                </div>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <h4 className="font-display font-extrabold text-[1.35rem] leading-tight text-foreground">
              {activeApiProject.fullTitle ?? activeApiProject.title}
            </h4>
            <p className="text-[13px] leading-relaxed text-muted-foreground">
              {activeApiProject.shortDesc}
            </p>
            <p className="text-xs leading-relaxed text-[var(--chess-subtle)] pt-0.5">
              {formatTechSentence(activeApiProject.techs)}
            </p>
          </div>

          <ul className="space-y-1.5 text-xs text-muted-foreground leading-relaxed">
            {activeApiProject.highlights.slice(0, 3).map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-[var(--brand-accent)] font-bold shrink-0">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {activeApiProject.formula && (
            <div className="font-code text-[11px] text-[var(--chess-subtle)]">
              {activeApiProject.formula}
            </div>
          )}

          <button
            type="button"
            onClick={() => onScrollToStudy(activeApiProject.id)}
            className="w-full py-2 border-y border-border font-code text-[11px] text-muted-foreground hover:text-[var(--brand-accent)] transition flex items-center justify-between cursor-pointer"
          >
            <span>Ver arquitetura completa em Detalhes</span>
            <span className="text-[var(--brand-accent)]">↓</span>
          </button>

          <div className="pt-1 space-y-2">
            <div className="text-xs font-bold text-foreground">
              Outros projetos com API Keys
            </div>
            <div className="space-y-1.5">
              {otherApiProjects.map((other) => (
                <button
                  key={other.id}
                  type="button"
                  onClick={() => onSelectApiKey(other.pieceKey)}
                  className="sibling-btn"
                >
                  <span className="truncate">{other.fullTitle ?? other.title}</span>
                  <span className="text-xs text-[var(--chess-subtle)]">→</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return <div className="chess-right-col" />
}
