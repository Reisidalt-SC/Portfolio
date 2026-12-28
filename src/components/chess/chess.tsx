// Seção do tabuleiro jogável (#projetos)
// Cada aba (I · WEB e II · APIs) mantém sua própria partida independente:
// - WEB: jogador usa peças Rúnicas contra o computador Tech
// - APIs: jogador usa peças Tech contra o computador Rúnico

import { useEffect, useRef, useState, type CSSProperties } from "react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChessPieceIcon, type ChessIconStyle } from "@/data/chess-icons"
import { I18N, type Lang } from "@/data/i18n"
import { getApiProjects, getWebProjects } from "@/data/portfolio-data"
import { cn } from "@/lib/utils"
import ChessBoardGrid from "./chess-board-grid"
import ChessProjectPanel from "./chess-project-panel"
import { BOARDS, type BoardId } from "./chess-data"
import {
  applyChessMove,
  createInitialGameState,
  getLegalMovesForSquare,
  pickComputerMove,
  pieceKindToProjectKey,
  projectKeyToPieceKinds,
  type ChessGameState,
  type ChessMove,
  type PieceColor,
  type PieceKind,
  type SquareCoord,
} from "./chess-engine"
import { playChessSound } from "./chess-sound"
import "./chess.scss"

export interface ChessSelection {
  board: BoardId
  pieceKey: string
  slideIdx: number
}

interface BoardSession {
  game: ChessGameState
  history: ChessGameState[]
  selectedSquare: SquareCoord | null
  lastClickedSquare: SquareCoord | null
}

interface ChessProps {
  lang: Lang
  selection: ChessSelection
  onChangeSelection: (next: ChessSelection) => void
  onScrollToStudy: (projectId: string) => void
  isModalOpen: boolean
}

function createNewSession(): BoardSession {
  return {
    game: createInitialGameState(),
    history: [],
    selectedSquare: null,
    lastClickedSquare: null,
  }
}

// Retorna o estilo sonoro/visual correspondente à peça jogada em cada tabuleiro
function getSoundVariant(boardId: BoardId, color: PieceColor): ChessIconStyle {
  if (boardId === "web") {
    return color === "w" ? "runic" : "tech"
  }
  return color === "w" ? "tech" : "runic"
}

// Toca o som certo para o lance executado (movimento, captura, roque, xeque ou fim de partida)
function triggerMoveSound(
  boardId: BoardId,
  moverColor: PieceColor,
  moverKind: PieceKind,
  move: ChessMove,
  nextState: ChessGameState
) {
  const variant = getSoundVariant(boardId, moverColor)

  if (nextState.status === "checkmate") {
    playChessSound(nextState.winner === "w" ? "win" : "lose", variant, moverKind)
    return
  }
  if (nextState.status === "stalemate") {
    playChessSound("draw", variant, moverKind)
    return
  }
  if (nextState.inCheck) {
    playChessSound("check", variant, moverKind)
    return
  }
  if (move.castle) {
    playChessSound("castle", variant, moverKind)
    return
  }
  if (move.captured) {
    playChessSound("capture", variant, moverKind)
    return
  }
  playChessSound("move", variant, moverKind)
}

export default function Chess({
  lang,
  selection,
  onChangeSelection,
  onScrollToStudy,
  isModalOpen,
}: ChessProps) {
  const t = I18N[lang]
  const currentBoard = selection.board
  const currentKey = selection.pieceKey
  const currentSlideIdx = selection.slideIdx

  // Duas partidas independentes: uma para o tabuleiro WEB e outra para o tabuleiro APIs
  const [sessions, setSessions] = useState<Record<BoardId, BoardSession>>(() => ({
    web: createNewSession(),
    api: createNewSession(),
  }))
  const [soundEnabled, setSoundEnabled] = useState(true)

  // Refs para os timers da IA saberem o estado atual do som e da aba sem reiniciar o timer
  const soundEnabledRef = useRef(soundEnabled)
  const currentBoardRef = useRef(currentBoard)
  useEffect(() => {
    soundEnabledRef.current = soundEnabled
  }, [soundEnabled])
  useEffect(() => {
    currentBoardRef.current = currentBoard
  }, [currentBoard])

  const activeSession = sessions[currentBoard]
  const game = activeSession.game
  const boardConfig = BOARDS[currentBoard]

  // Atualiza apenas a sessão do tabuleiro informado
  function updateSession(boardId: BoardId, updater: (prev: BoardSession) => BoardSession) {
    setSessions((prev) => ({
      ...prev,
      [boardId]: updater(prev[boardId]),
    }))
  }

  // Resposta automática do computador (pretas) para o tabuleiro WEB — dificuldade Média
  useEffect(() => {
    const webGame = sessions.web.game
    if (webGame.status !== "playing" || webGame.turn !== "b") return

    const timer = window.setTimeout(() => {
      const aiMove = pickComputerMove(webGame, "medium")
      if (!aiMove) return
      const mover = webGame.board[aiMove.from.r][aiMove.from.c]
      const nextGame = applyChessMove(webGame, aiMove)

      setSessions((prev) => {
        if (prev.web.game.turn !== "b" || prev.web.game.status !== "playing") return prev
        return {
          ...prev,
          web: { ...prev.web, game: nextGame },
        }
      })

      if (soundEnabledRef.current && currentBoardRef.current === "web" && mover) {
        triggerMoveSound("web", "b", mover.kind, aiMove, nextGame)
      }
    }, 420)

    return () => window.clearTimeout(timer)
  }, [sessions.web.game])

  // Resposta automática do computador (pretas) para o tabuleiro APIs — dificuldade Difícil
  useEffect(() => {
    const apiGame = sessions.api.game
    if (apiGame.status !== "playing" || apiGame.turn !== "b") return

    const timer = window.setTimeout(() => {
      const aiMove = pickComputerMove(apiGame, "hard")
      if (!aiMove) return
      const mover = apiGame.board[aiMove.from.r][aiMove.from.c]
      const nextGame = applyChessMove(apiGame, aiMove)

      setSessions((prev) => {
        if (prev.api.game.turn !== "b" || prev.api.game.status !== "playing") return prev
        return {
          ...prev,
          api: { ...prev.api, game: nextGame },
        }
      })

      if (soundEnabledRef.current && currentBoardRef.current === "api" && mover) {
        triggerMoveSound("api", "b", mover.kind, aiMove, nextGame)
      }
    }, 420)

    return () => window.clearTimeout(timer)
  }, [sessions.api.game])

  // Lances legais da casa selecionada pelo jogador (somente na vez das brancas)
  const selectedSquare = activeSession.selectedSquare
  const selectedPiece = selectedSquare ? game.board[selectedSquare.r][selectedSquare.c] : null
  const legalMoves =
    selectedSquare &&
    selectedPiece &&
    selectedPiece.color === "w" &&
    game.status === "playing" &&
    game.turn === "w"
      ? getLegalMovesForSquare(game.board, selectedSquare.r, selectedSquare.c)
      : []

  const highlightedKinds = projectKeyToPieceKinds(currentKey, currentBoard)

  // Projetos exibidos no painel direito conforme o tabuleiro e peça ativa
  const allWebProjects = getWebProjects()
  const allApiProjects = getApiProjects()

  const webProjectsList =
    currentBoard === "web" && currentKey !== "data"
      ? currentKey === "all"
        ? allWebProjects
        : allWebProjects.filter((project) => project.category === currentKey)
      : []

  const activeWebProject = webProjectsList[currentSlideIdx] ?? webProjectsList[0] ?? null
  const activeApiProject =
    currentBoard === "api"
      ? allApiProjects.find((project) => project.pieceKey === currentKey) ?? null
      : null

  // Alterna entre o jogo WEB e o jogo APIs mantendo cada partida intacta
  function handleSwitchBoard(nextBoard: BoardId) {
    onChangeSelection({
      board: nextBoard,
      pieceKey: BOARDS[nextBoard].defaultKey,
      slideIdx: 0,
    })
  }

  // Ao clicar em uma área na coluna esquerda, mostra os projetos e destaca uma peça branca daquele tipo
  function handleSelectAreaCard(pieceKey: string) {
    onChangeSelection({
      board: currentBoard,
      pieceKey,
      slideIdx: 0,
    })

    const targetKinds = projectKeyToPieceKinds(pieceKey, currentBoard)
    let fallbackSquare: SquareCoord | null = null

    for (let r = 7; r >= 0; r--) {
      for (let c = 0; c < 8; c++) {
        const piece = game.board[r][c]
        if (piece && piece.color === "w" && targetKinds.includes(piece.kind)) {
          if (!fallbackSquare) fallbackSquare = { r, c }
          if (game.turn === "w" && getLegalMovesForSquare(game.board, r, c).length > 0) {
            updateSession(currentBoard, (prev) => ({
              ...prev,
              selectedSquare: { r, c },
              lastClickedSquare: { r, c },
            }))
            return
          }
        }
      }
    }

    updateSession(currentBoard, (prev) => ({
      ...prev,
      selectedSquare: fallbackSquare,
      lastClickedSquare: fallbackSquare,
    }))
  }

  // Clique em qualquer casa do tabuleiro
  function handleSquareClick(row: number, col: number) {
    const targetMove = legalMoves.find((move) => move.to.r === row && move.to.c === col)

    // Se clicou em um destino legal, executa o lance na partida ativa e toca o som correspondente
    if (targetMove && game.status === "playing" && game.turn === "w") {
      const mover = game.board[targetMove.from.r][targetMove.from.c]
      const nextGame = applyChessMove(game, targetMove)

      updateSession(currentBoard, (prev) => ({
        game: nextGame,
        history: [...prev.history, prev.game],
        selectedSquare: null,
        lastClickedSquare: targetMove.to,
      }))

      if (soundEnabled && mover) {
        triggerMoveSound(currentBoard, "w", mover.kind, targetMove, nextGame)
      }
      return
    }

    const clickedPiece = game.board[row][col]
    if (!clickedPiece) {
      updateSession(currentBoard, (prev) => ({ ...prev, selectedSquare: null }))
      return
    }

    // Mostra os projetos ligados ao tipo da peça clicada (branca ou preta)
    // No tabuleiro WEB, clicar em outra peça da mesma classe sorteia outro projeto do mesmo grupo
    const mappedKey = pieceKindToProjectKey(clickedPiece.kind, currentBoard)
    const isDifferentPieceSquare =
      !activeSession.lastClickedSquare ||
      activeSession.lastClickedSquare.r !== row ||
      activeSession.lastClickedSquare.c !== col

    if (mappedKey !== currentKey) {
      onChangeSelection({
        board: currentBoard,
        pieceKey: mappedKey,
        slideIdx: 0,
      })
    } else if (currentBoard === "web" && isDifferentPieceSquare && webProjectsList.length > 1) {
      const candidateIndices = webProjectsList
        .map((_, idx) => idx)
        .filter((idx) => idx !== currentSlideIdx)
      const randomIdx =
        candidateIndices[Math.floor(Math.random() * candidateIndices.length)] ?? 0
      onChangeSelection({
        board: currentBoard,
        pieceKey: mappedKey,
        slideIdx: randomIdx,
      })
    }

    // Seleciona a peça se for branca na vez do jogador
    if (clickedPiece.color === "w" && game.turn === "w" && game.status === "playing") {
      const sameSquare = selectedSquare?.r === row && selectedSquare?.c === col
      updateSession(currentBoard, (prev) => ({
        ...prev,
        selectedSquare: sameSquare ? null : { r: row, c: col },
        lastClickedSquare: { r: row, c: col },
      }))
      if (!sameSquare && soundEnabled) {
        playChessSound("select", getSoundVariant(currentBoard, "w"), clickedPiece.kind)
      }
    } else {
      updateSession(currentBoard, (prev) => ({
        ...prev,
        selectedSquare: null,
        lastClickedSquare: { r: row, c: col },
      }))
    }
  }

  // Desfaz a última jogada apenas do tabuleiro atual
  function handleUndo() {
    if (activeSession.history.length === 0) return
    updateSession(currentBoard, (prev) => ({
      game: prev.history[prev.history.length - 1],
      history: prev.history.slice(0, -1),
      selectedSquare: null,
      lastClickedSquare: null,
    }))
  }

  // Reinicia apenas a partida do tabuleiro atual
  function handleResetGame() {
    updateSession(currentBoard, () => createNewSession())
  }

  // Navegação por setas do teclado entre os projetos web da área selecionada
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const tag = (document.activeElement as HTMLElement | null)?.tagName
      if (tag === "INPUT" || tag === "TEXTAREA" || isModalOpen) return

      if (currentBoard === "web" && webProjectsList.length > 1) {
        if (event.key === "ArrowRight") {
          event.preventDefault()
          onChangeSelection({
            board: currentBoard,
            pieceKey: currentKey,
            slideIdx: (currentSlideIdx + 1) % webProjectsList.length,
          })
        } else if (event.key === "ArrowLeft") {
          event.preventDefault()
          onChangeSelection({
            board: currentBoard,
            pieceKey: currentKey,
            slideIdx: (currentSlideIdx - 1 + webProjectsList.length) % webProjectsList.length,
          })
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [currentBoard, currentKey, currentSlideIdx, webProjectsList.length, isModalOpen, onChangeSelection])

  // Texto de status exibido na barra inferior do tabuleiro
  function getStatusCaption(): string {
    if (game.status === "checkmate") {
      return game.winner === "w" ? t.chess_win_white : t.chess_win_black
    }
    if (game.status === "stalemate") return t.chess_draw
    if (game.turn === "b") return t.chess_ai_thinking
    if (game.inCheck) return `${t.chess_check} · ${t.chess_your_turn}`
    if (game.lastNotation) {
      return `${t.chess_your_turn} · ${t.chess_last_move} ${game.lastNotation}`
    }
    return t.chess_your_turn
  }

  const activeLegendItem = boardConfig.legend.find((item) => item.key === currentKey)
  const areaTitle = activeLegendItem?.areaTitle ?? "web"

  return (
    <section id="projetos" className="relative w-full border-t border-border bg-background">
      <div className="chess-studio-shell">
        {/* Coluna esquerda: legenda das peças e alternância entre os 2 tabuleiros jogáveis */}
        <aside className="chess-left-col" aria-label="Áreas e peças do tabuleiro">
          <div className="chess-left-header-row">
            <div className="space-y-1.5">
              <h2
                className={cn(
                  "font-display font-extrabold text-foreground tracking-tight text-balance",
                  currentBoard === "api"
                    ? "text-xl sm:text-[1.35rem] xl:text-[1.48rem] leading-[1.18]"
                    : "text-lg sm:text-[1.12rem] xl:text-[1.24rem] leading-[1.24]"
                )}
              >
                {currentBoard === "api" ? t.chess_title_api : t.chess_title}
              </h2>
              <p className="text-xs sm:text-[12.5px] leading-relaxed text-muted-foreground">
                {t.chess_subtitle}
              </p>
            </div>

            <div className="hidden md:flex lg:hidden shrink-0">
              <Tabs
                value={currentBoard}
                onValueChange={(val) => handleSwitchBoard(val as BoardId)}
              >
                <TabsList>
                  <TabsTrigger value="web" className="text-[11px] px-2.5 py-1.5">
                    {t.board1_short}
                  </TabsTrigger>
                  <TabsTrigger value="api" className="text-[11px] px-2.5 py-1.5">
                    {t.board2_short}
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>

          <div
            className={cn(
              "area-cards-list",
              boardConfig.legend.length > 4 && "is-six-pieces"
            )}
            role="group"
            aria-label="Áreas de projetos"
          >
            {boardConfig.legend.map((item) => {
              const isActive = item.key === currentKey
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleSelectAreaCard(item.key)}
                  aria-pressed={isActive}
                  title={`${item.name} — ${item.subtitle}`}
                  className={cn("area-card", isActive && "active")}
                >
                  <span
                    className={cn(
                      "w-5 h-5 inline-flex items-center justify-center shrink-0 text-foreground",
                      !isActive && "opacity-85"
                    )}
                    style={{
                      "--piece-accent":
                        currentBoard === "api" ? "var(--api-accent)" : "var(--brand-accent)",
                    } as CSSProperties}
                  >
                    <ChessPieceIcon
                      symbol={item.sym}
                      variant={currentBoard === "api" ? "tech" : "runic"}
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs sm:text-[13px] font-bold leading-tight text-foreground truncate">
                      {item.name}
                    </span>
                    <span className="block text-[11px] leading-snug text-[var(--chess-subtle)] truncate mt-0.5">
                      {item.subtitle}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          <div className="chess-opening-footer md:hidden lg:block pt-3 border-t border-border">
            <Tabs
              value={currentBoard}
              onValueChange={(val) => handleSwitchBoard(val as BoardId)}
            >
              <TabsList className="w-full">
                <TabsTrigger value="web" className="flex-1 text-[10px] px-2 py-1.5">
                  {t.board1_short}
                </TabsTrigger>
                <TabsTrigger value="api" className="flex-1 text-[10px] px-2 py-1.5">
                  {t.board2_short}
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </aside>

        {/* Coluna central: tabuleiro jogável com peças Rúnicas vs Tech e efeitos sonoros */}
        <ChessBoardGrid
          boardId={currentBoard}
          game={game}
          selectedSquare={selectedSquare}
          legalMoves={legalMoves}
          highlightedKinds={highlightedKinds}
          canUndo={activeSession.history.length > 0}
          soundEnabled={soundEnabled}
          statusCaption={getStatusCaption()}
          undoLabel={t.btn_undo_move}
          resetLabel={t.btn_reset_game}
          onSquareClick={handleSquareClick}
          onUndo={handleUndo}
          onReset={handleResetGame}
          onToggleSound={() => setSoundEnabled((prev) => !prev)}
        />

        {/* Coluna direita: resumo do projeto ligado à peça ativa */}
        <ChessProjectPanel
          currentBoard={currentBoard}
          currentKey={currentKey}
          areaTitle={areaTitle}
          webProjectsList={webProjectsList}
          activeWebProject={activeWebProject}
          currentSlideIdx={currentSlideIdx}
          apiProjectsList={allApiProjects}
          activeApiProject={activeApiProject}
          onSelectWebSlide={(idx) =>
            onChangeSelection({
              board: currentBoard,
              pieceKey: currentKey,
              slideIdx: idx,
            })
          }
          onSelectApiKey={(pieceKey) => handleSelectAreaCard(pieceKey)}
          onScrollToStudy={onScrollToStudy}
        />
      </div>
    </section>
  )
}
