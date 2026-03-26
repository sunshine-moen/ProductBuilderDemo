import { useCallback, useRef, useState } from 'react';
import type { GameState } from '../types';
import { BingoCard } from './BingoCard';
import { TranscriptPanel } from './TranscriptPanel';
import { GameControls } from './GameControls';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { detectWordsWithAliases } from '../lib/wordDetector';
import { checkForBingo, countFilled, getClosestToWin } from '../lib/bingoChecker';
import { generateCard } from '../lib/cardGenerator';

interface Props {
  game: GameState;
  setGame: React.Dispatch<React.SetStateAction<GameState>>;
  onWin: (winningLine: GameState['winningLine'], winningWord: string) => void;
}

export function GameBoard({ game, setGame, onWin }: Props) {
  const speech = useSpeechRecognition();
  const [detectedWords, setDetectedWords] = useState<string[]>([]);
  const filledWordsRef = useRef<Set<string>>(new Set());

  const handleSquareClick = useCallback(
    (row: number, col: number) => {
      if (!game.card) return;
      const square = game.card.squares[row][col];
      if (square.isFreeSpace) return;

      setGame((prev) => {
        if (!prev.card) return prev;
        const newSquares = prev.card.squares.map((r) =>
          r.map((sq) => {
            if (sq.row === row && sq.col === col) {
              const nowFilled = !sq.isFilled;
              if (nowFilled) {
                filledWordsRef.current.add(sq.word.toLowerCase());
              } else {
                filledWordsRef.current.delete(sq.word.toLowerCase());
              }
              return {
                ...sq,
                isFilled: nowFilled,
                filledAt: nowFilled ? Date.now() : null,
              };
            }
            return sq;
          }),
        );

        const newCard = { ...prev.card, squares: newSquares };
        const winResult = checkForBingo(newCard);

        if (winResult) {
          const lastWord = newSquares[row][col].word;
          setTimeout(() => onWin(winResult, lastWord), 300);
        }

        return {
          ...prev,
          card: newCard,
          filledCount: countFilled(newCard),
        };
      });
    },
    [game.card, setGame, onWin],
  );

  const handleTranscript = useCallback(
    (transcript: string) => {
      if (!game.card) return;

      const words = detectWordsWithAliases(
        transcript,
        game.card.words,
        filledWordsRef.current,
      );

      if (words.length === 0) return;

      setDetectedWords((prev) => [...prev, ...words]);

      setGame((prev) => {
        if (!prev.card) return prev;

        const wordsLower = new Set(words.map((w) => w.toLowerCase()));
        const newSquares = prev.card.squares.map((r) =>
          r.map((sq) => {
            if (
              !sq.isFilled &&
              !sq.isFreeSpace &&
              wordsLower.has(sq.word.toLowerCase())
            ) {
              filledWordsRef.current.add(sq.word.toLowerCase());
              return {
                ...sq,
                isFilled: true,
                isAutoFilled: true,
                filledAt: Date.now(),
              };
            }
            return sq;
          }),
        );

        const newCard = { ...prev.card, squares: newSquares };
        const winResult = checkForBingo(newCard);

        if (winResult) {
          const winWord = words[words.length - 1];
          setTimeout(() => onWin(winResult, winWord), 300);
        }

        return {
          ...prev,
          card: newCard,
          filledCount: countFilled(newCard),
        };
      });
    },
    [game.card, setGame, onWin],
  );

  const handleToggleListening = useCallback(() => {
    if (speech.isListening) {
      speech.stopListening();
    } else {
      speech.startListening(handleTranscript);
    }
    setGame((prev) => ({ ...prev, isListening: !prev.isListening }));
  }, [speech, handleTranscript, setGame]);

  const handleNewCard = useCallback(() => {
    if (!game.category) return;
    const card = generateCard(game.category);
    filledWordsRef.current = new Set();
    setDetectedWords([]);
    speech.resetTranscript();
    setGame((prev) => ({
      ...prev,
      card,
      filledCount: 1,
      startedAt: Date.now(),
      winningLine: null,
      winningWord: null,
    }));
  }, [game.category, setGame, speech]);

  if (!game.card) return null;

  const closest = getClosestToWin(game.card);

  return (
    <div className="min-h-screen flex flex-col px-4 py-6 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-bold text-gray-900">Meeting Bingo</h1>
        <span className="text-sm text-gray-500 font-medium">
          {game.filledCount - 1}/24 filled
        </span>
      </div>

      {/* Near-win indicator */}
      {closest && closest.needed === 1 && (
        <div className="mb-3 px-3 py-2 bg-amber-50 border border-amber-200 rounded-lg text-center text-sm text-amber-700 font-medium animate-pulse">
          Almost BINGO! 1 square away on {closest.line}
        </div>
      )}

      {/* Card */}
      <BingoCard
        card={game.card}
        winningLine={game.winningLine}
        onSquareClick={handleSquareClick}
      />

      {/* Toast for last detected word */}
      {detectedWords.length > 0 && (
        <div className="mt-2 text-center text-sm text-green-600 font-medium animate-bounce-in">
          Detected: {detectedWords[detectedWords.length - 1]}
        </div>
      )}

      {/* Transcript */}
      <TranscriptPanel
        transcript={speech.transcript}
        interimTranscript={speech.interimTranscript}
        detectedWords={detectedWords}
        isListening={speech.isListening}
      />

      {/* Controls */}
      <GameControls
        isListening={speech.isListening}
        isSupported={speech.isSupported}
        onToggleListening={handleToggleListening}
        onNewCard={handleNewCard}
      />
    </div>
  );
}
