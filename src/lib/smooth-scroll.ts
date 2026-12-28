// Rolagem suave controlada via requestAnimationFrame (funciona mesmo quando o Windows reduz animações nativas)

let activeScrollFrame: number | null = null

export function smoothScrollToSection(sectionId: string, duration = 680) {
  if (typeof window === "undefined") return

  const target = document.getElementById(sectionId)
  if (!target) return

  // Cancela qualquer rolagem anterior ainda em andamento
  if (activeScrollFrame !== null) {
    window.cancelAnimationFrame(activeScrollFrame)
    activeScrollFrame = null
  }

  const scrollMargin = parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0
  const startY = window.scrollY
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
  const rawTargetY =
    sectionId === "topo"
      ? 0
      : target.getBoundingClientRect().top + window.scrollY - scrollMargin
  const targetY = Math.min(Math.max(0, rawTargetY), maxScroll)
  const distance = targetY - startY

  if (Math.abs(distance) < 2) return

  let startTime: number | null = null

  // Interrompe a animação se o usuário assumir a rolagem manualmente
  function cancelOnUserScroll() {
    if (activeScrollFrame !== null) {
      window.cancelAnimationFrame(activeScrollFrame)
      activeScrollFrame = null
    }
    cleanupListeners()
  }

  function cleanupListeners() {
    window.removeEventListener("wheel", cancelOnUserScroll)
    window.removeEventListener("touchstart", cancelOnUserScroll)
  }

  window.addEventListener("wheel", cancelOnUserScroll, { passive: true, once: true })
  window.addEventListener("touchstart", cancelOnUserScroll, { passive: true, once: true })

  function step(timestamp: number) {
    if (startTime === null) startTime = timestamp
    const elapsed = timestamp - startTime
    const progress = Math.min(elapsed / duration, 1)
    // Curva cúbica suave (acelera no início e desacelera suavemente na chegada)
    const eased =
      progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2

    window.scrollTo({ top: startY + distance * eased, behavior: "instant" })

    if (progress < 1) {
      activeScrollFrame = window.requestAnimationFrame(step)
    } else {
      activeScrollFrame = null
      cleanupListeners()
    }
  }

  activeScrollFrame = window.requestAnimationFrame(step)
}
