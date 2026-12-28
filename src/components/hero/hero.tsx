// Seção inicial (Hero) centralizada com fundo de xadrez sutil

import type { MouseEvent } from "react"
import { Mail } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { I18N, type Lang } from "@/data/i18n"
import { smoothScrollToSection } from "@/lib/smooth-scroll"
import { cn } from "@/lib/utils"
import "./hero.scss"

interface HeroProps {
  lang: Lang
  onCopyEmail: () => void
}

function GithubIcon() {
  return (
    <svg className="size-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-2.16c-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.9 10.9 0 015.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.66.79.55A11.51 11.51 0 0023.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
  )
}

function LinkedinIcon() {
  return (
    <svg className="size-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  )
}

export default function Hero({ lang, onCopyEmail }: HeroProps) {
  const t = I18N[lang]

  function handleScrollLink(event: MouseEvent<HTMLAnchorElement>, sectionId: string) {
    event.preventDefault()
    smoothScrollToSection(sectionId)
  }

  return (
    <section
      id="topo"
      className="subliminal-chess-hero min-h-[100dvh] flex flex-col justify-between relative overflow-hidden"
    >
      {/* Fundo quadriculado com deslocamento diagonal contínuo (GPU 60fps, adaptado ao tema) */}
      <div className="hero-chess-bg" aria-hidden="true">
        <div className="hero-chess-grid" />
      </div>

      <div className="corner-bracket top-20 left-8 sm:left-14 border-t border-l hidden sm:block" />
      <div className="corner-bracket bottom-14 right-8 sm:right-14 border-b border-r hidden sm:block" />

      {/* Topo discreto com monograma e status */}
      <div className="relative z-20 max-w-[1380px] mx-auto w-full px-5 sm:px-10 pt-5 flex items-center justify-between gap-4">
        <a
          href="#topo"
          onClick={(e) => handleScrollLink(e, "topo")}
          className="font-code text-sm sm:text-base font-bold tracking-tight text-foreground hover:text-[var(--brand-accent)] transition"
        >
          rs<span className="text-[var(--brand-accent)]">_</span>
        </a>
        <a
          href="#contato"
          onClick={(e) => handleScrollLink(e, "contato")}
          className="hidden sm:inline-flex items-center gap-2 font-code text-[11px] text-muted-foreground hover:text-foreground transition"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-accent)]" />
          <span>{t.hero_open_status}</span>
          <span className="opacity-70">↗</span>
        </a>
      </div>

      {/* Apresentação principal */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center my-auto pt-20 pb-12 sm:pt-24 sm:pb-16 space-y-5">
        <p className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.5rem] text-foreground tracking-tight leading-tight">
          {t.hero_hi}
        </p>

        <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-[4.65rem] leading-[1.04] tracking-tight text-[var(--brand-accent)]">
          Reisidalt Santana
        </h1>

        <p className="font-display font-extrabold text-2xl sm:text-3xl lg:text-[2.65rem] text-foreground tracking-tight leading-tight">
          {t.hero_role}
        </p>

        <p className="max-w-xl mx-auto text-sm sm:text-[15px] leading-relaxed text-muted-foreground pt-2">
          {t.hero_desc}
        </p>

        <div className="pt-5 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href="#projetos"
            onClick={(e) => handleScrollLink(e, "projetos")}
            className={cn(
              buttonVariants({ variant: "default", size: "lg" }),
              "h-11 px-7 rounded-md text-xs font-bold uppercase tracking-[0.12em]"
            )}
          >
            {t.hero_btn_projects}
          </a>
          <a
            href="#contato"
            onClick={(e) => handleScrollLink(e, "contato")}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 px-7 rounded-md border-[var(--border-strong)] bg-transparent text-xs font-semibold uppercase tracking-[0.12em] hover:border-[var(--brand-accent)] hover:text-[var(--brand-accent)]"
            )}
          >
            {t.hero_btn_contact}
          </a>
        </div>
      </div>

      {/* Links sociais na base do hero */}
      <div className="relative z-10 max-w-5xl mx-auto w-full px-6 pb-9 flex items-center justify-center gap-10 sm:gap-18 text-muted-foreground">
        <a
          href="https://github.com/Reisidalt-SC"
          target="_blank"
          rel="noopener noreferrer"
          title="GitHub"
          aria-label="GitHub"
          className="hover:text-[var(--brand-accent)] transition inline-flex items-center gap-2 text-xs font-code"
        >
          <GithubIcon />
          <span className="hidden sm:inline">GitHub</span>
        </a>
        <a
          href="https://www.linkedin.com/in/reisidalt-santana-couto/"
          target="_blank"
          rel="noopener noreferrer"
          title="LinkedIn"
          aria-label="LinkedIn"
          className="hover:text-[var(--brand-accent)] transition inline-flex items-center gap-2 text-xs font-code"
        >
          <LinkedinIcon />
          <span className="hidden sm:inline">LinkedIn</span>
        </a>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onCopyEmail}
          title="Copiar E-mail"
          aria-label="Copiar E-mail"
          className="text-muted-foreground hover:text-[var(--brand-accent)] hover:bg-transparent font-code text-xs cursor-pointer px-1"
        >
          <Mail className="size-4" />
          <span className="hidden sm:inline">E-mail</span>
        </Button>
      </div>
    </section>
  )
}
