import type { GameState } from '../types';
import { CATEGORIES } from '../data/categories';

export function generateShareText(game: GameState): string {
  const elapsed =
    game.startedAt && game.completedAt
      ? Math.round((game.completedAt - game.startedAt) / 60000)
      : 0;

  const categoryName =
    CATEGORIES.find((c) => c.id === game.category)?.name ?? '';

  const lines = [
    'BINGO! I won Meeting Bingo!',
    '',
    `Time: ${elapsed < 1 ? '< 1' : elapsed} min`,
    `Winning word: ${game.winningWord ?? 'N/A'}`,
    `Squares filled: ${game.filledCount - 1}/24`,
    `Category: ${categoryName}`,
    '',
    `Play: ${window.location.origin}`,
  ];

  return lines.join('\n');
}

export async function shareResult(game: GameState): Promise<boolean> {
  const text = generateShareText(game);

  // Try native share on mobile
  if (navigator.share) {
    try {
      await navigator.share({ text });
      return true;
    } catch {
      // User cancelled or not supported — fall through to clipboard
    }
  }

  // Fallback: copy to clipboard
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
