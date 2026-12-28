// Grade 8x8 do tabuleiro jogável e barra inferior de controle (Desfazer / Status / Reiniciar)

import type { CSSProperties } from "react"
import { Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ChessPieceIcon, type ChessIconStyle } from "@/data/chess-icons"
import { cn } from "@/lib/utils"
import { CHESS_FILES, type BoardId } from "./chess-data"
import {
  getPieceSymbol,
  type ChessGameState,
  type ChessMove,
  type PieceColor,
  type PieceKind,
  type SquareCoord,
} from "./chess-engine"

interface ChessBoardGridProps {
  boardId: BoardId
  game: ChessGameState
  selectedSquare: SquareCoord | null
  legalMoves: ChessMove[]
  highlightedKinds: PieceKind[]
  canUndo: boolean
  soundEnabled: boolean
  statusCaption: string
  undoLabel: string
  resetLabel: string
  onSquareClick: (row: number, col: number) => void
  onUndo: () => void
  onReset: () => void
  onToggleSound: () => void
}

// Em WEB: jogador (brancas) usa peças rúnicas contra o computador (pretas) tech
// Em APIs: jogador (brancas) usa peças tech contra o computador (pretas) rúnicas
function getPieceIconVariant(boardId: BoardId, color: PieceColor): ChessIconStyle {
  if (boardId === "web") {
    return color === "w" ? "runic" : "tech"
  }
  return color === "w" ? "tech" : "runic"
}

export default function ChessBoardGrid({
  boardId,
  game,
  selectedSquare,
  legalMoves,
  highlightedKinds,
  canUndo,
  soundEnabled,
  statusCaption,
  undoLabel,
  resetLabel,
  onSquareClick,
  onUndo,
  onReset,
  onToggleSound,
}: ChessBoardGridProps) {
  return (
    <div className="chess-center-col">
      <div className="board-frame">
        <div className="chess-8x8-fill" role="grid" aria-label="Tabuleiro de xadrez jogável">
          {Array.from({ length: 64 }).map((_, index) => {
            const row = Math.floor(index / 8)
            const col = index % 8
            const coord = `${CHESS_FILES[col]}${8 - row}`
            const isLight = (row + col) % 2 === 0
            const piece = game.board[row][col]
            const isSelected = selectedSquare?.r === row && selectedSquare?.c === col

            // Verifica se esta casa é um destino legal para a peça selecionada
            const targetMove = legalMoves.find(
              (move) => move.to.r === row && move.to.c === col
            )
            const isLegalTarget = Boolean(targetMove)
            const isCaptureTarget = Boolean(targetMove?.captured)

            const isLastMoveSquare =
              (game.lastMove?.from.r === row && game.lastMove?.from.c === col) ||
              (game.lastMove?.to.r === row && game.lastMove?.to.c === col)

            const isMatchingKind = Boolean(
              piece && piece.color === "w" && highlightedKinds.includes(piece.kind)
            )
            const isKingChecked = Boolean(
              game.inCheck && piece && piece.kind === "k" && piece.color === game.turn
            )

            const pieceColor = isSelected
              ? "var(--btn-fg)"
              : piece?.color === "w"
              ? "var(--piece-white)"
              : "var(--piece-black)"

            const pieceAccent = isSelected
              ? "var(--btn-fg)"
              : isMatchingKind
              ? boardId === "api"
                ? "var(--api-accent)"
                : "var(--brand-accent)"
              : "currentColor"

            return (
              <button
                key={coord}
                type="button"
                onClick={() => onSquareClick(row, col)}
                title={coord}
                aria-label={`Casa ${coord}`}
                data-piece-variant={piece ? getPieceIconVariant(boardId, piece.color) : undefined}
                data-piece-color={piece?.color}
                className={cn(
                  "sq",
                  isLight ? "sq-light" : "sq-dark",
                  isLastMoveSquare && !isSelected && "last-move",
                  isLegalTarget && !isSelected && "legal-move",
                  isSelected && "selected-sq",
                  isKingChecked && "king-in-check",
                  piece || isLegalTarget ? "hero-piece" : "cursor-default"
                )}
              >
                {col === 0 && !isSelected && (
                  <span className="absolute top-1 left-1.5 font-code text-[10px] opacity-55 pointer-events-none">
                    {8 - row}
                  </span>
                )}
                {row === 7 && !isSelected && (
                  <span className="absolute bottom-1 right-1.5 font-code text-[10px] opacity-55 pointer-events-none">
                    {CHESS_FILES[col]}
                  </span>
                )}
                {isSelected && (
                  <span className="absolute bottom-0.5 left-1 font-code text-[10px] font-bold text-[var(--btn-fg)] opacity-90 pointer-events-none">
                    {coord}
                  </span>
                )}

                {isMatchingKind && !isCaptureTarget && <span className="hero-dot" />}

                {isCaptureTarget && (
                  <span className="absolute inset-1.5 rounded-full border-2 border-[var(--brand-accent)] opacity-85 pointer-events-none" />
                )}

                {piece ? (
                  <span
                    style={
                      {
                        color: pieceColor,
                        "--piece-accent": pieceAccent,
                      } as CSSProperties
                    }
                    className={cn(
                      "w-[64%] h-[64%] inline-flex items-center justify-center transition-transform",
                      isSelected && "scale-110",
                      piece.color === "b" && "opacity-75"
                    )}
                  >
                    <ChessPieceIcon
                      symbol={getPieceSymbol(piece)}
                      variant={getPieceIconVariant(boardId, piece.color)}
                    />
                  </span>
                ) : isLegalTarget ? (
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--brand-accent)] opacity-80 pointer-events-none" />
                ) : null}
              </button>
            )
          })}
        </div>
      </div>

      {/* Barra inferior com Desfazer, botão de som, status ao vivo da partida e Reiniciar */}
      <div className="chess-move-bar">
        <div className="flex items-center gap-1.5 shrink-0">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={!canUndo || game.turn === "b"}
            onClick={onUndo}
            className="h-9 px-3.5 border-[var(--border-strong)] bg-transparent text-muted-foreground hover:border-[var(--brand-accent)] hover:text-foreground text-xs font-medium cursor-pointer shrink-0"
          >
            {undoLabel}
          </Button>

          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={onToggleSound}
            aria-label={soundEnabled ? "Silenciar efeitos sonoros" : "Ativar efeitos sonoros"}
            title={soundEnabled ? "Som ativado" : "Som desativado"}
            className="size-9 border-[var(--border-strong)] bg-transparent text-muted-foreground hover:border-[var(--brand-accent)] hover:text-foreground cursor-pointer shrink-0"
          >
            {soundEnabled ? <Volume2 className="size-4" /> : <VolumeX className="size-4 opacity-60" />}
          </Button>
        </div>

        <span
          className={cn(
            "move-caption-text text-[11px] sm:text-xs font-semibold text-center truncate px-1",
            game.inCheck || game.status === "checkmate"
              ? "text-[var(--brand-accent)] font-bold"
              : "text-foreground"
          )}
        >
          {statusCaption}
        </span>

        <Button
          type="button"
          variant="default"
          size="sm"
          onClick={onReset}
          className="h-9 px-4 text-xs font-bold cursor-pointer shrink-0"
        >
          {resetLabel}
        </Button>
      </div>
    </div>
  )
}
