// Seção Projetos em Detalhes (#estudos)
// Permite alternar entre modo Grade (com ProjectCard + ProjectModal) e modo Carrossel em largura total (sem modal)

import { useState } from "react"
import { GalleryHorizontalEnd, LayoutGrid } from "lucide-react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { BoardId } from "@/components/chess/chess-data"
import { I18N, type Lang } from "@/data/i18n"
import { PROJECTS, padIndex, type ProjectItem } from "@/data/portfolio-data"
import ProjectCard from "./project-card"
import ProjectCarousel from "./project-carousel"
import ProjectModal from "./project-modal"
import "./projects.scss"

export type StudyFilter = "all" | "frontend" | "backend" | "api"
export type StudyViewMode = "grid" | "carousel"

interface ProjectsProps {
  lang: Lang
  studyFilter: StudyFilter
  onChangeStudyFilter: (filter: StudyFilter) => void
  viewMode: StudyViewMode
  onChangeViewMode: (mode: StudyViewMode) => void
  carouselProjectId: string | null
  onSelectCarouselProject: (projectId: string) => void
  onJumpToBoard: (boardId: BoardId, pieceKey: string, projectId: string) => void
  onModalOpenChange: (open: boolean) => void
}

export default function Projects({
  lang,
  studyFilter,
  onChangeStudyFilter,
  viewMode,
  onChangeViewMode,
  carouselProjectId,
  onSelectCarouselProject,
  onJumpToBoard,
  onModalOpenChange,
}: ProjectsProps) {
  const t = I18N[lang]
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  // Contadores dinâmicos (atualizam sozinhos quando novos projetos são adicionados em PROJECTS)
  const totalCount = PROJECTS.length
  const frontCount = PROJECTS.filter((item) => item.category === "frontend").length
  const backCount = PROJECTS.filter((item) => item.category === "backend").length
  const apiCount = PROJECTS.filter((item) => item.category === "api").length

  // Lista filtrada pela aba ativa (usada tanto na Grade quanto no Carrossel)
  const visibleProjects =
    studyFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((item) => item.category === studyFilter)

  // Abre o modal do projeto clicado (apenas no modo Grade)
  function handleOpenModal(project: ProjectItem) {
    if (viewMode === "carousel") return
    setSelectedProject(project)
    onModalOpenChange(true)
  }

  // Fecha o modal ativo
  function handleCloseModal() {
    setSelectedProject(null)
    onModalOpenChange(false)
  }

  // Alterna entre Grade e Carrossel fechando qualquer modal aberto
  function handleChangeViewMode(nextMode: StudyViewMode) {
    onChangeViewMode(nextMode)
    if (nextMode === "carousel" && selectedProject) {
      handleCloseModal()
    }
  }

  // Volta para o tabuleiro destacando a peça daquele projeto
  function handleJumpToBoard(project: ProjectItem) {
    onJumpToBoard(project.board, project.pieceKey, project.id)
  }

  return (
    <>
      <section
        id="estudos"
        className={
          viewMode === "carousel"
            ? "max-w-[1620px] mx-auto px-5 sm:px-8 lg:px-10 pt-20 pb-8 border-t border-border"
            : "max-w-[1620px] mx-auto px-5 sm:px-8 lg:px-10 pt-24 pb-20 sm:pb-24 border-t border-border"
        }
      >
        <div
          className={
            viewMode === "carousel"
              ? "flex flex-col xl:flex-row xl:items-end justify-between gap-4 mb-5"
              : "flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-10"
          }
        >
          <div className="space-y-1.5 max-w-2xl">
            <span className="font-code text-[11px] text-[var(--ink-faint)] uppercase tracking-[0.2em]">
              {t.studies_eyebrow}
            </span>
            <h2
              className={
                viewMode === "carousel"
                  ? "font-editorial text-3xl sm:text-4xl text-foreground leading-[1.06]"
                  : "font-editorial text-4xl sm:text-5xl text-foreground leading-[1.06]"
              }
            >
              <span>{t.studies_title}</span>
              <span className="text-[var(--brand-accent)]">.</span>
            </h2>
            {viewMode === "grid" && (
              <p className="text-sm text-muted-foreground leading-relaxed pt-1">
                {t.studies_subtitle}
              </p>
            )}
          </div>

          {/* Filtros por tipo + seletor de visualização (Grade / Carrossel) */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Tabs
              value={studyFilter}
              onValueChange={(val) => onChangeStudyFilter(val as StudyFilter)}
            >
              <TabsList className="flex-wrap">
                <TabsTrigger value="all">Todos ({totalCount})</TabsTrigger>
                <TabsTrigger value="frontend">Front-end ({frontCount})</TabsTrigger>
                <TabsTrigger value="backend">Back-end ({backCount})</TabsTrigger>
                <TabsTrigger value="api">Motor APIs ({apiCount})</TabsTrigger>
              </TabsList>
            </Tabs>

            <Tabs
              value={viewMode}
              onValueChange={(val) => handleChangeViewMode(val as StudyViewMode)}
            >
              <TabsList>
                <TabsTrigger value="grid" className="gap-1.5">
                  <LayoutGrid className="size-3.5" />
                  <span>{lang === "pt" ? "Grade" : "Grid"}</span>
                </TabsTrigger>
                <TabsTrigger value="carousel" className="gap-1.5">
                  <GalleryHorizontalEnd className="size-3.5" />
                  <span>{lang === "pt" ? "Carrossel" : "Carousel"}</span>
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        {/* Alterna entre Grade detalhada e Carrossel em largura total */}
        {viewMode === "carousel" ? (
          <ProjectCarousel
            key={studyFilter}
            projects={visibleProjects}
            activeProjectId={carouselProjectId}
            onSelectProject={onSelectCarouselProject}
            onJumpToBoard={handleJumpToBoard}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 xl:gap-7">
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                countTag={`${padIndex(index)} / ${padIndex(visibleProjects.length - 1)}`}
                isHighlighted={false}
                onOpenModal={handleOpenModal}
                onJumpToBoard={handleJumpToBoard}
              />
            ))}
          </div>
        )}
      </section>

      {/* Modal disponível somente no modo Grade */}
      {viewMode === "grid" && (
        <ProjectModal
          project={selectedProject}
          isOpen={Boolean(selectedProject)}
          onClose={handleCloseModal}
          onJumpToBoard={handleJumpToBoard}
        />
      )}
    </>
  )
}
