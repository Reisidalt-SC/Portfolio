// Tipos e legenda das áreas ligadas às peças do tabuleiro jogável

export type BoardId = "web" | "api"

export interface BoardLegendItem {
  key: string
  sym: string
  name: string
  subtitle: string
  areaTitle?: string
}

export interface BoardConfig {
  defaultKey: string
  legend: BoardLegendItem[]
}

// Colunas algébricas do tabuleiro (a até h)
export const CHESS_FILES = ["a", "b", "c", "d", "e", "f", "g", "h"] as const

// Configuração das áreas exibidas à esquerda nos dois tabuleiros (I · WEB e II · APIs)
export const BOARDS: Record<BoardId, BoardConfig> = {
  web: {
    defaultKey: "frontend",
    legend: [
      { key: "frontend", sym: "♘", name: "Front end", subtitle: "Cavalo, 4 projetos", areaTitle: "front end" },
      { key: "backend", sym: "♖", name: "Back end", subtitle: "Torre, APIs", areaTitle: "back end" },
      { key: "data", sym: "♗", name: "Dados", subtitle: "Bispo, em breve", areaTitle: "dados" },
      { key: "all", sym: "♕", name: "Todos", subtitle: "Dama / Peão, 6 projetos", areaTitle: "web" },
    ],
  },
  api: {
    defaultKey: "tabularium",
    legend: [
      { key: "tabularium", sym: "♖", name: "Tabularium", subtitle: "Torre, Excel & Power BI" },
      { key: "ludus", sym: "♙", name: "Ludus", subtitle: "Peão, Treino & Código" },
      { key: "eloquium", sym: "♘", name: "Eloquium", subtitle: "Cavalo, App Mobile + IA" },
      { key: "api_bishop", sym: "♗", name: "Bispo", subtitle: "Em breve" },
      { key: "api_queen", sym: "♕", name: "Dama", subtitle: "Em breve" },
      { key: "api_king", sym: "♔", name: "Rei", subtitle: "Em breve" },
    ],
  },
}
