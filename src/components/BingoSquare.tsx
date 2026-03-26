import type { BingoSquare as BingoSquareType } from '../types';
import { cn } from '../lib/utils';

interface Props {
  square: BingoSquareType;
  isWinningSquare: boolean;
  onClick: () => void;
}

export function BingoSquare({ square, isWinningSquare, onClick }: Props) {
  const { word, isFilled, isAutoFilled, isFreeSpace } = square;

  return (
    <button
      onClick={onClick}
      disabled={isFreeSpace}
      className={cn(
        'aspect-square p-1.5 sm:p-2 border-2 rounded-lg transition-all duration-200',
        'flex items-center justify-center text-center',
        'text-[10px] sm:text-xs md:text-sm font-medium leading-tight',
        'hover:scale-105 active:scale-95',
        // Default
        !isFilled &&
          'bg-white border-gray-200 text-gray-700 hover:border-blue-300 cursor-pointer',
        // Filled
        isFilled &&
          !isFreeSpace &&
          !isWinningSquare &&
          'bg-blue-500 border-blue-600 text-white',
        // Auto-filled pulse
        isAutoFilled && !isWinningSquare && 'animate-bounce-in',
        // Free space
        isFreeSpace &&
          !isWinningSquare &&
          'bg-amber-100 border-amber-300 text-amber-700 cursor-default',
        // Winning
        isWinningSquare &&
          'bg-green-500 border-green-600 text-white ring-2 ring-green-300',
      )}
    >
      <span className="break-words">
        {isFreeSpace ? '\u2B50 FREE' : word}
      </span>
    </button>
  );
}
