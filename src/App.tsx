// Componente principal que reúne todas as seções do portfólio

import { useEffect, useState } from "react"
import About from "./components/about/about"
import Chess, { type ChessSelection } from "./components/chess/chess"
import type { BoardId } from "./components/chess/chess-data"
import Competencies from "./components/competencies/competencies"
import Hero from "./components/hero/hero"
import Navegation from "./components/navegation/navegation"
import Projects, { type StudyFilter, type StudyViewMode } from "./components/projects/projects"
import type { Lang } from "./data/i18n"
import { PROJECTS, getWebProjects } from "./data/portfolio-data"
import { smoothScrollToSection } from "./lib/smooth-scroll"

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark")
  const [lang, setLang] = useState<Lang>("pt")
  const [toastMsg, setToastMsg] = useState<string | null>(null)

  // Seleção atual do tabuleiro interativo (aba, peça e projeto)
  const [chessSelection, setChessSelection] = useState<ChessSelection>({
    board: "web",
    pieceKey: "frontend",
    slideIdx: 0,
  })

  // Filtro, modo de visualização (Grade / Carrossel) e projeto focado na seção Projetos
  const [studyFilter, setStudyFilter] = useState<StudyFilter>("all")
  const [studyViewMode, setStudyViewMode] = useState<StudyViewMode>("grid")
  const [carouselProjectId, setCarouselProjectId] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Aplica a classe .dark no HTML sempre que o tema muda
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle("dark", theme === "dark")
    root.setAttribute("data-theme", theme)
  }, [theme])

  // Esconde a notificação (toast) automaticamente após 2,4 segundos
  useEffect(() => {
    if (!toastMsg) return
    const timer = window.setTimeout(() => setToastMsg(null), 2400)
    return () => window.clearTimeout(timer)
  }, [toastMsg])

  // Alterna entre modo escuro e claro
  function handleToggleTheme() {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"))
  }

  // Alterna entre português e inglês
  function handleToggleLang() {
    setLang((prev) => (prev === "pt" ? "en" : "pt"))
  }

  // Copia o e-mail com tratamento real de erro caso o clipboard esteja bloqueado
  async function handleCopyEmail() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable")
      await navigator.clipboard.writeText("reisidaltsantanacouto@gmail.com")
      setToastMsg(lang === "pt" ? "E-mail copiado!" : "Email copied!")
    } catch {
      setToastMsg(
        lang === "pt"
          ? "Copie manualmente: reisidaltsantanacouto@gmail.com"
          : "Copy manually: reisidaltsantanacouto@gmail.com"
      )
    }
  }

  // Ao clicar em "Ver arquitetura completa em Detalhes" no tabuleiro, abre o Carrossel direto nesse projeto
  function handleScrollToStudy(projectId: string) {
    const target = PROJECTS.find((item) => item.id === projectId)
    if (studyFilter !== "all" && target && target.category !== studyFilter) {
      setStudyFilter("all")
    }

    setStudyViewMode("carousel")
    setCarouselProjectId(projectId)
    setIsModalOpen(false)

    window.requestAnimationFrame(() => {
      smoothScrollToSection("estudos")
    })
  }

  // Volta de Projetos (ou do modal) selecionando a peça correspondente no tabuleiro
  function handleJumpToBoard(boardId: BoardId, pieceKey: string, projectId: string) {
    let slideIdx = 0

    if (boardId === "web") {
      const webList = getWebProjects()
      const filtered =
        pieceKey === "all" ? webList : webList.filter((item) => item.category === pieceKey)
      const foundIndex = filtered.findIndex((item) => item.id === projectId)
      slideIdx = foundIndex >= 0 ? foundIndex : 0
    }

    setChessSelection({ board: boardId, pieceKey, slideIdx })
    smoothScrollToSection("projetos")
  }

  return (
    <>
      <Navegation
        theme={theme}
        lang={lang}
        onToggleTheme={handleToggleTheme}
        onToggleLang={handleToggleLang}
      />

      <main>
        <Hero lang={lang} onCopyEmail={handleCopyEmail} />
        <Competencies lang={lang} />
        <Chess
          lang={lang}
          selection={chessSelection}
          onChangeSelection={setChessSelection}
          onScrollToStudy={handleScrollToStudy}
          isModalOpen={isModalOpen}
        />
        <Projects
          lang={lang}
          studyFilter={studyFilter}
          onChangeStudyFilter={setStudyFilter}
          viewMode={studyViewMode}
          onChangeViewMode={setStudyViewMode}
          carouselProjectId={carouselProjectId}
          onSelectCarouselProject={setCarouselProjectId}
          onJumpToBoard={handleJumpToBoard}
          onModalOpenChange={setIsModalOpen}
        />
        <About
          lang={lang}
          onCopyEmail={handleCopyEmail}
          onNotify={setToastMsg}
        />
      </main>

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] px-5 py-2.5 rounded-full bg-[var(--brand-accent)] text-[var(--btn-fg)] font-code text-xs font-bold shadow-lg"
        >
          {toastMsg}
        </div>
      )}
    </>
  )
}
