// Card detalhado de projeto usado no modo Grade dentro de Projects()

import type { CSSProperties } from "react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ChessPieceIcon } from "@/data/chess-icons"
import { getOrderedTechs, isCoreTech, type ProjectItem } from "@/data/portfolio-data"
import { cn } from "@/lib/utils"

interface ProjectCardProps {
  project: ProjectItem
  countTag: string
  isHighlighted: boolean
  onOpenModal: (project: ProjectItem) => void
  onJumpToBoard: (project: ProjectItem) => void
}

export default function ProjectCard({
  project,
  countTag,
  isHighlighted,
  onOpenModal,
  onJumpToBoard,
}: ProjectCardProps) {
  const isApi = project.category === "api"
  const hasImage = Boolean(project.image)
  const categoryLabel =
    project.category === "frontend"
      ? "Front-end"
      : project.category === "backend"
      ? "Back-end"
      : "API Keys"

  const orderedTechs = getOrderedTechs(project)
  const visibleTechs = orderedTechs.slice(0, 6)
  const extraTechCount = Math.max(0, orderedTechs.length - visibleTechs.length)

  return (
    <Card
      id={`study-${project.id}`}
      className={cn("study-card overflow-hidden", isHighlighted && "study-highlight")}
    >
      {/* Área visual superior do card: imagem real quando disponível ou blueprint Torre Tech (Tabularium) */}
      <button
        type="button"
        onClick={() => onOpenModal(project)}
        className={cn(
          "study-stage flex flex-col items-center justify-center cursor-pointer group w-full",
          !hasImage ? "study-stage-api p-6 pt-11 text-center" : "p-5 pt-11"
        )}
      >
        <span
          className={cn(
            "absolute top-3.5 left-5 font-code text-[10px] tracking-wider uppercase",
            isApi ? "text-[var(--brand-accent)] font-bold" : "text-[var(--chess-subtle)]"
          )}
        >
          {project.pieceSymbol} · {categoryLabel}
        </span>

        <span className="absolute top-3.5 right-5 font-code text-[10px] text-[var(--ink-faint)] tracking-widest">
          {countTag}
        </span>

        {!hasImage ? (
          <div className="flex flex-col items-center gap-3 my-2">
            <div
              className="w-18 h-18 p-3.5 rounded-2xl border border-[var(--api-accent-border)] bg-background/75 text-foreground flex items-center justify-center group-hover:scale-105 transition duration-300"
              style={{ "--piece-accent": "var(--api-accent)" } as CSSProperties}
            >
              <ChessPieceIcon symbol={project.pieceSymbol} variant="tech" />
            </div>
            {project.formula && (
              <div className="font-code text-[11px] text-muted-foreground max-w-md px-3 py-1 rounded-md border border-border bg-background/65">
                {project.formula}
              </div>
            )}
          </div>
        ) : project.layout === "mobile" ? (
          <div className="flex items-center justify-center gap-3 my-1">
            {project.screens.slice(0, 3).map((screen) => (
              <div
                key={screen.caption}
                className="h-[205px] aspect-[9/19.5] rounded-xl overflow-hidden border border-[var(--border-strong)] bg-background group-hover:scale-[1.03] transition duration-300"
                style={{ boxShadow: "var(--shadow-soft)" }}
              >
                <img
                  src={screen.image ?? project.image}
                  alt={screen.caption}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            ))}
          </div>
        ) : (
          <div
            className="w-[88%] max-w-[440px] aspect-[16/10] rounded-lg overflow-hidden border border-border bg-background group-hover:scale-[1.02] transition duration-300"
            style={{ boxShadow: "var(--shadow-soft)" }}
          >
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="w-full h-full object-cover object-top"
            />
          </div>
        )}

        <div className="mt-3 font-code text-[11px] text-[var(--chess-subtle)] tracking-wide">
          {project.motto}
        </div>
      </button>

      {/* Conteúdo detalhado do projeto */}
      <CardContent className="p-6 sm:p-7 flex-1 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <button
            type="button"
            onClick={() => onOpenModal(project)}
            className="text-left group cursor-pointer space-y-1"
          >
            <div className="font-code text-[10.5px] uppercase tracking-wider text-[var(--ink-faint)]">
              {project.role}
            </div>
            <h3 className="font-display font-bold text-xl sm:text-[1.4rem] leading-tight text-foreground group-hover:text-[var(--brand-accent)] transition">
              {project.fullTitle ?? project.title}
              <span className="text-[var(--brand-accent)]">_</span>
            </h3>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal(project)}
            aria-label={`Abrir notas completas de ${project.title}`}
            className="font-code text-sm text-[var(--ink-faint)] hover:text-[var(--brand-accent)] transition cursor-pointer shrink-0 pt-1"
          >
            ↗
          </button>
        </div>

        <p className="text-[13.5px] leading-relaxed text-muted-foreground">
          {project.summary}
        </p>

        {/* Bloco resumido de Desafio e Arquitetura */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-0.5">
          <div className="rounded-lg border border-border bg-background/50 p-3 space-y-1">
            <div className="font-code text-[10px] uppercase tracking-wider text-[var(--brand-accent)] font-semibold">
              Desafio
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {project.challenge}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-background/50 p-3 space-y-1">
            <div className="font-code text-[10px] uppercase tracking-wider text-[var(--brand-accent)] font-semibold">
              Arquitetura
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {project.architecture}
            </p>
          </div>
        </div>

        {/* Lista de entregas principais */}
        <div className="pl-3.5 border-l border-[var(--border-strong)] space-y-1.5">
          <div className="font-code text-[10px] uppercase tracking-wider text-[var(--brand-accent)] font-semibold">
            Principais Entregas
          </div>
          <ul className="space-y-1 text-xs text-muted-foreground leading-relaxed">
            {project.highlights.slice(0, 3).map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="w-1 h-1 rounded-full bg-[var(--brand-accent)]/80 mt-1.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Badges da stack com destaque visual nas tecnologias principais */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {visibleTechs.map((tech) => {
            const isCore = isCoreTech(project, tech)
            return (
              <Badge
                key={tech}
                variant="outline"
                className={cn(
                  "font-code text-[10.5px] gap-1.5",
                  isCore
                    ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--brand-accent)] font-semibold"
                    : "bg-background/60 text-muted-foreground"
                )}
              >
                {isCore && (
                  <span
                    className="size-1.5 rounded-full bg-[var(--brand-accent)] shrink-0"
                    aria-hidden="true"
                  />
                )}
                {tech}
              </Badge>
            )
          })}
          {extraTechCount > 0 && (
            <Badge variant="secondary" className="font-code text-[10.5px]">
              +{extraTechCount}
            </Badge>
          )}
        </div>
      </CardContent>

      <Separator />

      {/* Rodapé com links diretos e abertura do modal */}
      <CardFooter className="px-6 sm:px-7 py-4 flex flex-wrap items-center justify-between gap-3 font-code text-[11px]">
        <div className="flex flex-wrap items-center gap-3.5">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--brand-accent)] font-bold hover:underline underline-offset-4"
            >
              demo ↗
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition"
            >
              github ↗
            </a>
          )}
          {!project.demo && !project.repo && (
            <span className="inline-flex items-center gap-2 text-[var(--chess-subtle)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-accent)]" />
              <span>Uso pessoal · API Keys</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => onJumpToBoard(project)}
            className="text-[var(--ink-faint)] hover:text-foreground transition cursor-pointer"
          >
            tabuleiro ↑
          </button>
          <button
            type="button"
            onClick={() => onOpenModal(project)}
            className="text-foreground hover:text-[var(--brand-accent)] font-bold transition cursor-pointer"
          >
            notas completas ↗
          </button>
        </div>
      </CardFooter>
    </Card>
  )
}
