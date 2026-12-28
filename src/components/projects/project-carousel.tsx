// Modo Carrossel em largura total dentro de Projects()
// Projetado para caber inteiro na tela exibindo detalhes, botões e telas inline (sem modal)

import { useState, type CSSProperties } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { ChessPieceIcon } from "@/data/chess-icons"
import { getOrderedTechs, isCoreTech, padIndex, type ProjectItem } from "@/data/portfolio-data"
import { cn } from "@/lib/utils"

interface ProjectCarouselProps {
  projects: ProjectItem[]
  activeProjectId: string | null
  onSelectProject: (projectId: string) => void
  onJumpToBoard: (project: ProjectItem) => void
}

export default function ProjectCarousel({
  projects,
  activeProjectId,
  onSelectProject,
  onJumpToBoard,
}: ProjectCarouselProps) {
  const [screenSelection, setScreenSelection] = useState<{ projectId: string; index: number } | null>(null)

  if (projects.length === 0) return null

  const foundIndex = activeProjectId
    ? projects.findIndex((item) => item.id === activeProjectId)
    : -1
  const safeSlideIndex = foundIndex >= 0 ? foundIndex : 0
  const project = projects[safeSlideIndex]

  const screens = project.screens
  const currentScreenIdx =
    screenSelection && screenSelection.projectId === project.id ? screenSelection.index : 0
  const safeScreenIndex = currentScreenIdx < screens.length ? currentScreenIdx : 0
  const activeScreen = screens[safeScreenIndex] ?? screens[0]
  const activeScreenImage = activeScreen?.image

  const categoryLabel =
    project.category === "frontend"
      ? "Front-end"
      : project.category === "backend"
      ? "Back-end"
      : "Motor API Keys"

  function handleGoToSlide(nextIndex: number) {
    const nextProject = projects[nextIndex]
    if (!nextProject) return
    onSelectProject(nextProject.id)
    setScreenSelection({ projectId: nextProject.id, index: 0 })
  }

  function handlePrevProject() {
    handleGoToSlide((safeSlideIndex - 1 + projects.length) % projects.length)
  }

  function handleNextProject() {
    handleGoToSlide((safeSlideIndex + 1) % projects.length)
  }

  return (
    <Card className="overflow-hidden border border-border bg-card">
      {/* Barra superior com contador e setas Anterior / Próximo */}
      <div className="px-6 sm:px-7 py-3 border-b border-border bg-[var(--surface-alt)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 font-code text-[11px]">
          <span className="text-[var(--brand-accent)] font-bold">
            {padIndex(safeSlideIndex)} / {padIndex(projects.length - 1)}
          </span>
          <span className="text-[var(--border-strong)]">·</span>
          <span className="text-foreground font-semibold">
            {project.pieceSymbol} · {categoryLabel}
          </span>
          <span className="hidden md:inline text-[var(--ink-faint)]">
            {project.role}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handlePrevProject}
            disabled={projects.length <= 1}
            aria-label="Projeto anterior"
            className="h-8 px-3 border-[var(--border-strong)] bg-background text-[11px] font-code cursor-pointer"
          >
            <ArrowLeft className="size-3.5" />
            <span className="hidden sm:inline">Anterior</span>
          </Button>
          <Button
            type="button"
            variant="default"
            size="sm"
            onClick={handleNextProject}
            disabled={projects.length <= 1}
            aria-label="Próximo projeto"
            className="h-8 px-3.5 text-[11px] font-code font-bold cursor-pointer"
          >
            <span className="hidden sm:inline">Próximo</span>
            <ArrowRight className="size-3.5" />
          </Button>
        </div>
      </div>

      {/* Corpo com altura proporcional à tela e bom respiro interno */}
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:h-[clamp(420px,calc(100dvh-304px),610px)]">
        {/* Coluna esquerda: informações completas com rolagem interna suave e rodapé sempre visível */}
        <div className="lg:col-span-5 lg:border-r border-b lg:border-b-0 border-border flex flex-col lg:min-h-0">
          <ScrollArea desktopOnly className="lg:flex-1 lg:min-h-0" viewportClassName="p-6 sm:p-7">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="font-code text-[11px] text-[var(--brand-accent)] tracking-wide">
                  {project.motto}
                </div>
                <h3 className="font-display font-extrabold text-xl sm:text-2xl text-foreground leading-tight">
                  {project.fullTitle ?? project.title}
                  <span className="text-[var(--brand-accent)]">_</span>
                </h3>
                <p className="text-[13px] text-muted-foreground leading-relaxed pt-0.5">
                  {project.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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

              <div className="space-y-2">
                <h4 className="font-display font-bold text-xs uppercase tracking-wider text-foreground">
                  Principais Funcionalidades
                </h4>
                <ul className="space-y-2 text-xs text-muted-foreground leading-relaxed">
                  {project.features.map((feature) => (
                    <li key={feature.title} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-accent)] mt-1.5 shrink-0" />
                      <span>
                        <strong className="text-foreground font-semibold">
                          {feature.title}:
                        </strong>{" "}
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Separator />

              <div className="flex flex-wrap gap-2">
                {getOrderedTechs(project).map((tech) => {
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
              </div>
            </div>
          </ScrollArea>

          {/* Ações sempre visíveis na base da coluna esquerda */}
          <div className="px-6 sm:px-7 py-3.5 border-t border-border bg-background/70 flex flex-wrap items-center gap-2.5 shrink-0">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "default", size: "sm" }),
                  "h-8 px-3.5 font-code text-[11px] font-bold"
                )}
              >
                Ver demo ↗
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "h-8 px-3.5 font-code text-[11px] font-semibold border-[var(--border-strong)] bg-transparent"
                )}
              >
                GitHub ↗
              </a>
            )}
            {!project.demo && !project.repo && (
              <span className="font-code text-[11px] text-[var(--ink-faint)]">
                {project.badge ?? "Uso pessoal · API Keys"}
              </span>
            )}

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onJumpToBoard(project)}
              className="ml-auto h-8 px-2.5 font-code text-[11px] font-semibold text-muted-foreground hover:text-[var(--brand-accent)] cursor-pointer"
            >
              Tabuleiro ↑
            </Button>
          </div>
        </div>

        {/* Coluna direita: palco da tela ajustado à altura + seletor espaçado de telas */}
        <div className="lg:col-span-7 p-5 sm:p-6 bg-[var(--surface-alt)] flex flex-col gap-4 lg:min-h-0">
          <div className="flex items-center justify-between gap-3 font-code text-[11px] shrink-0">
            <span className="text-foreground font-semibold truncate">
              {activeScreen?.caption ?? project.title}
            </span>
            <span className="text-[var(--ink-faint)] shrink-0">
              Tela {padIndex(safeScreenIndex)} / {padIndex(screens.length - 1)}
            </span>
          </div>

          {/* Área principal da prévia que ocupa apenas o espaço disponível sem estourar a tela */}
          <div
            className="flex-1 min-h-[220px] lg:min-h-0 rounded-xl overflow-hidden border border-border bg-background flex items-center justify-center"
            style={{ boxShadow: "var(--shadow-soft)" }}
          >
            {!activeScreenImage ? (
              <div className="w-full h-full study-stage-api p-6 flex flex-col items-center justify-center text-center gap-4">
                <span className="font-code text-xs text-[var(--brand-accent)] font-bold tracking-widest uppercase">
                  {activeScreen?.tag} · {project.title}
                </span>
                <div
                  className="w-20 h-20 p-3.5 rounded-2xl border border-[var(--api-accent-border)] bg-background/85 text-foreground flex items-center justify-center"
                  style={{ "--piece-accent": "var(--api-accent)" } as CSSProperties}
                >
                  <ChessPieceIcon symbol={project.pieceSymbol} variant="tech" />
                </div>
                <div className="space-y-1 max-w-lg">
                  {(activeScreen?.lines ?? []).map((line) => (
                    <div key={line} className="font-code text-xs text-foreground">
                      {line}
                    </div>
                  ))}
                </div>
                {project.formula && (
                  <div className="font-code text-[11px] text-[var(--ink-faint)]">
                    {project.formula}
                  </div>
                )}
              </div>
            ) : activeScreen?.mobileFrame ? (
              <div className="w-full h-full p-3 flex items-center justify-center bg-[var(--surface-alt)]/40">
                <div className="h-full max-h-[360px] rounded-xl overflow-hidden border border-[var(--border-strong)] bg-card">
                  <img
                    src={activeScreenImage}
                    alt={activeScreen.caption}
                    className="h-full w-auto object-contain"
                  />
                </div>
              </div>
            ) : (
              <img
                src={activeScreenImage}
                alt={activeScreen?.caption ?? project.title}
                className={cn(
                  "w-full h-full object-cover transition duration-500",
                  activeScreen?.crop ?? "object-top"
                )}
              />
            )}
          </div>

          {/* Seletor das 6 telas */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 shrink-0">
            {screens.map((screen, idx) => {
              const isSelectedScreen = idx === safeScreenIndex
              return (
                <button
                  key={screen.caption}
                  type="button"
                  onClick={() => setScreenSelection({ projectId: project.id, index: idx })}
                  aria-pressed={isSelectedScreen}
                  className={cn(
                    "px-3 py-2 rounded-lg border text-left transition cursor-pointer flex items-center gap-2",
                    isSelectedScreen
                      ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-[var(--border-strong)] hover:text-foreground"
                  )}
                >
                  <span
                    className={cn(
                      "font-code text-[10px] font-bold shrink-0",
                      isSelectedScreen ? "text-[var(--brand-accent)]" : "text-[var(--ink-faint)]"
                    )}
                  >
                    {padIndex(idx)}
                  </span>
                  <span className="text-[11px] font-medium truncate">
                    {screen.caption}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Barra inferior em linha única para saltar direto para qualquer projeto filtrado */}
      <div className="px-5 sm:px-6 py-3 border-t border-border bg-background flex items-center gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex items-center gap-2 mx-auto shrink-0">
          {projects.map((item, idx) => {
            const isCurrent = idx === safeSlideIndex
            const shortName = item.title.split(" & ")[0]
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleGoToSlide(idx)}
                aria-current={isCurrent ? "true" : undefined}
                title={item.title}
                className={cn(
                  "px-3 py-1.5 rounded-full font-code text-[10.5px] transition cursor-pointer border whitespace-nowrap shrink-0",
                  isCurrent
                    ? "bg-[var(--brand-accent)] text-[var(--btn-fg)] border-[var(--brand-accent)] font-bold"
                    : "bg-card text-muted-foreground border-border hover:border-[var(--border-strong)] hover:text-foreground"
                )}
              >
                {padIndex(idx)} · {shortName}
              </button>
            )
          })}
        </div>
      </div>
    </Card>
  )
}
