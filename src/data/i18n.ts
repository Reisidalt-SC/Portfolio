// Dicionário bilíngue (PT/EN) e itens da navegação

export type Lang = "pt" | "en"

export const I18N = {
  pt: {
    nav_home: "Início",
    nav_skills: "Competências",
    nav_projects: "Tabuleiro",
    nav_studies: "Projetos",
    nav_about: "Sobre",
    nav_sheet_tag: "Menu · M",
    hero_open_status: "aberto a vagas",
    hero_hi: "Olá, eu sou",
    hero_role: "Desenvolvedor Full Stack Júnior",
    hero_desc:
      "Estudante de Engenharia de Software. Construo aplicações modernas com React, Node.js, SQL e Python, unindo lógica matemática, estratégia e interesse prático em Análise de Dados.",
    hero_btn_projects: "Explorar Projetos",
    hero_btn_contact: "Entrar em Contato",
    skills_eyebrow: "// competências",
    skills_title: "Competências",
    chess_title: "Cada peça, um interesse. O tabuleiro mostra até onde meu código alcança.",
    chess_title_api: "Extraindo potencial das APIs",
    chess_subtitle: "Jogue no tabuleiro — clique em qualquer peça para ver os projetos já feitos.",
    board1_short: "I · WEB",
    board2_short: "II · APIs",
    btn_undo_move: "Desfazer",
    btn_reset_game: "Reiniciar",
    chess_your_turn: "Sua vez (Brancas)",
    chess_ai_thinking: "Pretas pensando...",
    chess_last_move: "Último:",
    chess_check: "Xeque!",
    chess_win_white: "Xeque-mate — Você venceu!",
    chess_win_black: "Xeque-mate — O adversário venceu!",
    chess_draw: "Empate por afogamento",
    studies_eyebrow: "03 / CONSTRUÍDO ABERTAMENTE",
    studies_title: "Projetos, em detalhes",
    studies_subtitle:
      "Visão aprofundada de cada projeto — arquitetura, decisões técnicas, destaques e notas completas além do resumo no tabuleiro.",
    about_eyebrow: "// sobre_mim",
    about_location: "São Luís, MA · Engenharia de Software",
    about_p1:
      "Estudante de Engenharia de Software (UniCesumar) e Desenvolvedor Front-end / Full Stack Júnior, focado em construir interfaces claras, APIs confiáveis e código bem estruturado.",
    about_p2:
      "Busco unir precisão no tratamento de dados, organização de processos e pensamento estratégico — tratando cada projeto como uma partida bem planejada do início ao deploy.",
    about_pillars_eyebrow: "// principios_de_engenharia",
    contact_eyebrow: "// contato",
    contact_title: "Contato",
    contact_desc:
      "Aberto a vagas de Desenvolvedor Front-end Júnior, Full Stack Júnior, Estágio em Engenharia de Software e Análise de Dados.",
    contact_send: "Enviar Mensagem",
  },
  en: {
    nav_home: "Home",
    nav_skills: "Skills",
    nav_projects: "Board",
    nav_studies: "Projects",
    nav_about: "About",
    nav_sheet_tag: "Menu · M",
    hero_open_status: "open to roles",
    hero_hi: "Hi, I'm",
    hero_role: "Junior Full Stack Developer",
    hero_desc:
      "Software Engineering student. I build modern web apps with React, Node.js, SQL & Python — blending mathematical logic, strategy, and practical interest in Data Analysis.",
    hero_btn_projects: "Explore Projects",
    hero_btn_contact: "Contact Me",
    skills_eyebrow: "// skills",
    skills_title: "Skills",
    chess_title: "Every piece, an interest. The board shows how far my code reaches.",
    chess_title_api: "Unlocking the potential of APIs",
    chess_subtitle: "Play on the board — click any piece to explore the projects I've built.",
    board1_short: "I · WEB",
    board2_short: "II · APIs",
    btn_undo_move: "Undo",
    btn_reset_game: "Restart",
    chess_your_turn: "Your turn (White)",
    chess_ai_thinking: "Black thinking...",
    chess_last_move: "Last:",
    chess_check: "Check!",
    chess_win_white: "Checkmate — You won!",
    chess_win_black: "Checkmate — Opponent won!",
    chess_draw: "Draw by stalemate",
    studies_eyebrow: "03 / BUILT IN THE OPEN",
    studies_title: "Projects, in detail",
    studies_subtitle:
      "Deep architectural dive into each project — decisions, engineering highlights, and full project notes beyond the board summary.",
    about_eyebrow: "// about_me",
    about_location: "São Luís, MA · Software Engineering",
    about_p1:
      "Software Engineering student (UniCesumar) and Junior Front-end / Full Stack Developer focused on building clean interfaces, reliable APIs, and well-structured code.",
    about_p2:
      "I combine data accuracy, disciplined workflows, and strategic thinking — approaching every project like a well-calculated game from architecture to deploy.",
    about_pillars_eyebrow: "// engineering_principles",
    contact_eyebrow: "// contact",
    contact_title: "Contact",
    contact_desc:
      "Open to Junior Front-end, Junior Full Stack, Software Engineering Intern, and Junior Data Analysis roles.",
    contact_send: "Send Message",
  },
} as const

export type I18nKey = keyof typeof I18N.pt

// Links principais do menu (Contato integra a área de Sobre no fim da página)
export const NAV_MOVES: Array<{
  id: string
  i18nKey: I18nKey
}> = [
  { id: "topo", i18nKey: "nav_home" },
  { id: "skills", i18nKey: "nav_skills" },
  { id: "projetos", i18nKey: "nav_projects" },
  { id: "estudos", i18nKey: "nav_studies" },
  { id: "sobre", i18nKey: "nav_about" },
]
