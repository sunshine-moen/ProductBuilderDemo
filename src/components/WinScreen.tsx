import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import type { GameState } from '../types';
import { BingoCard } from './BingoCard';
import { CATEGORIES } from '../data/categories';
import { shareResult } from '../lib/shareUtils';

interface Props {
  game: GameState;
  onPlayAgain: () => void;
  onHome: () => void;
}

function ShareButton({ game }: { game: GameState }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const ok = await shareResult(game);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      onClick={handleShare}
      className="px-5 py-2.5 text-sm font-medium text-green-700 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 active:scale-95 transition-all cursor-pointer"
    >
      {copied ? 'Copied!' : 'Share'}
    </button>
  );
}

export function WinScreen({ game, onPlayAgain, onHome }: Props) {
  useEffect(() => {
    // Fire confetti
    const duration = 2000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  }, []);

  const elapsed =
    game.startedAt && game.completedAt
      ? Math.round((game.completedAt - game.startedAt) / 60000)
      : 0;

  const categoryName =
    CATEGORIES.find((c) => c.id === game.category)?.name ?? '';

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-8">
      <h1 className="text-5xl sm:text-6xl font-bold text-green-600 mb-2 animate-bounce-in">
        BINGO!
      </h1>
      <p className="text-gray-500 mb-6">You got it!</p>

      {game.card && (
        <div className="w-full max-w-md mb-8">
          <BingoCard
            card={game.card}
            winningLine={game.winningLine}
            onSquareClick={() => {}}
          />
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-100 p-6 max-w-sm w-full space-y-3 mb-8">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Time to BINGO</span>
          <span className="font-medium text-gray-900">
            {elapsed < 1 ? '< 1 minute' : `${elapsed} min`}
          </span>
        </div>
        {game.winningWord && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Winning word</span>
            <span className="font-medium text-gray-900">
              {game.winningWord}
            </span>
          </div>
        )}
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Squares filled</span>
          <span className="font-medium text-gray-900">
            {game.filledCount - 1}/24
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Category</span>
          <span className="font-medium text-gray-900">{categoryName}</span>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={onHome}
          className="px-5 py-2.5 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 active:scale-95 transition-all cursor-pointer"
        >
          Home
        </button>
        <ShareButton game={game} />
        <button
          onClick={onPlayAgain}
          className="px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 active:scale-95 transition-all cursor-pointer"
        >
          Play Again
        </button>
      </div>
    </div>
  );
}
