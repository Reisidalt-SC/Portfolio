// Menu flutuante limpo em cápsula (sem ícones de xadrez)

import { useEffect, useState, type MouseEvent } from "react"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import { I18N, NAV_MOVES, type Lang } from "@/data/i18n"
import { smoothScrollToSection } from "@/lib/smooth-scroll"
import "./navegation.scss"

interface NavegationProps {
  theme: "dark" | "light"
  lang: Lang
  onToggleTheme: () => void
  onToggleLang: () => void
}

export default function Navegation({
  theme,
  lang,
  onToggleTheme,
  onToggleLang,
}: NavegationProps) {
  const [activeSectionId, setActiveSectionId] = useState("topo")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const t = I18N[lang]
  const activeItem = NAV_MOVES.find((item) => item.id === activeSectionId) ?? NAV_MOVES[0]
  const themeLabel = theme === "dark" ? "Dark" : "Light"
  const langLabel = lang.toUpperCase()

  // Rola suavemente até o início da seção clicada no menu
  function handleNavClick(event: MouseEvent<HTMLAnchorElement>, sectionId: string) {
    event.preventDefault()
    setIsMobileMenuOpen(false)
    smoothScrollToSection(sectionId)
  }

  // Atualiza qual link do menu fica ativo conforme a rolagem da página
  useEffect(() => {
    function updateActiveSection() {
      const sections = NAV_MOVES.map((item) => document.getElementById(item.id)).filter(
        (el): el is HTMLElement => Boolean(el)
      )
      if (sections.length === 0) return

      const reachedBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40
      if (reachedBottom) {
        setActiveSectionId(sections[sections.length - 1].id)
        return
      }

      let currentId = sections[0].id
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= 140) {
          currentId = section.id
        }
      }
      setActiveSectionId(currentId)
    }

    let ticking = false
    function handleScroll() {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(() => {
          updateActiveSection()
          ticking = false
        })
      }
    }

    updateActiveSection()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Atalho de teclado M para abrir ou fechar o menu no mobile
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const tag = (document.activeElement as HTMLElement | null)?.tagName
      if (tag === "INPUT" || tag === "TEXTAREA") return

      if ((event.key === "m" || event.key === "M") && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault()
        setIsMobileMenuOpen((prev) => !prev)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  return (
    <div id="chess-pill-nav" className="chess-pill-wrap">
      {/* Menu desktop */}
      <nav aria-label="Navegação principal" className="chess-pill-bar hidden md:inline-flex">
        <div className="inline-flex items-center gap-0.5">
          {NAV_MOVES.map((item) => {
            const isActive = item.id === activeSectionId
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => handleNavClick(event, item.id)}
                aria-current={isActive ? "location" : undefined}
                className={`pill-nav-link ${isActive ? "active" : ""}`}
              >
                {t[item.i18nKey]}
              </a>
            )
          })}
        </div>

        <Separator orientation="vertical" className="h-4 mx-1 bg-[var(--border-strong)]" />

        <Button
          type="button"
          variant="ghost"
          size="xs"
          onClick={onToggleTheme}
          title="Alternar Dark / Light"
          className="rounded-full font-code text-[10px] font-bold tracking-wider text-muted-foreground hover:text-foreground cursor-pointer"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-accent)]" />
          <span>{themeLabel}</span>
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="xs"
          onClick={onToggleLang}
          title="Alternar PT / EN"
          className="rounded-full font-code text-[10px] font-bold tracking-wider text-muted-foreground hover:text-foreground cursor-pointer"
        >
          {langLabel}
        </Button>
      </nav>

      {/* Menu mobile compacto com Popover shadcn */}
      <div className="chess-pill-bar inline-flex md:hidden">
        <Popover open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <PopoverTrigger className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] text-foreground cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span className="font-code text-[10.5px] font-bold uppercase tracking-wider">
              {t[activeItem.i18nKey]}
            </span>
            <ChevronDown className="size-3 opacity-70" />
          </PopoverTrigger>

          <PopoverContent align="center" sideOffset={10}>
            <div className="px-3.5 py-2.5 border-b border-border bg-[var(--surface-alt)] flex items-center justify-between gap-2">
              <a
                href="#topo"
                onClick={(event) => handleNavClick(event, "topo")}
                className="font-code text-xs font-bold tracking-[0.14em] text-foreground hover:text-[var(--brand-accent)] transition"
              >
                rs<span className="text-[var(--brand-accent)]">_</span>
              </a>
              <span className="font-code text-[10px] uppercase tracking-wider text-muted-foreground">
                {t.nav_sheet_tag}
              </span>
            </div>

            <nav aria-label="Seções do portfólio" className="py-1 divide-y divide-border/50">
              {NAV_MOVES.map((item) => {
                const isActive = item.id === activeSectionId
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(event) => handleNavClick(event, item.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`w-full flex items-center justify-between gap-2.5 px-4 py-2.5 border-l-2 transition-colors ${
                      isActive
                        ? "border-[var(--brand-accent)] bg-[var(--accent-soft)] text-foreground"
                        : "border-transparent text-muted-foreground hover:bg-background hover:text-foreground"
                    }`}
                  >
                    <span className="font-code text-xs font-semibold uppercase tracking-wider truncate">
                      {t[item.i18nKey]}
                    </span>
                    <span
                      className={`font-code text-[10px] ${
                        isActive ? "text-[var(--brand-accent)] font-bold" : "opacity-35"
                      }`}
                    >
                      {isActive ? "●" : "↗"}
                    </span>
                  </a>
                )
              })}
            </nav>
          </PopoverContent>
        </Popover>

        <Separator orientation="vertical" className="h-4 mx-1 bg-[var(--border-strong)]" />

        <Button
          type="button"
          variant="ghost"
          size="xs"
          onClick={onToggleTheme}
          title="Alternar Dark / Light"
          className="rounded-full font-code text-[10px] font-bold text-muted-foreground hover:text-foreground cursor-pointer"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-accent)]" />
          <span>{themeLabel}</span>
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="xs"
          onClick={onToggleLang}
          title="Alternar PT / EN"
          className="rounded-full font-code text-[10px] font-bold text-muted-foreground hover:text-foreground cursor-pointer"
        >
          {langLabel}
        </Button>
      </div>
    </div>
  )
}
