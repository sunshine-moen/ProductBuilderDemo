import { cn } from '../lib/utils';

interface Props {
  isListening: boolean;
  isSupported: boolean;
  onToggleListening: () => void;
  onNewCard: () => void;
}

export function GameControls({
  isListening,
  isSupported,
  onToggleListening,
  onNewCard,
}: Props) {
  return (
    <div className="flex items-center justify-center gap-3 mt-4">
      <button
        onClick={onNewCard}
        className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 active:scale-95 transition-all cursor-pointer"
      >
        New Card
      </button>

      {isSupported && (
        <button
          onClick={onToggleListening}
          className={cn(
            'px-4 py-2 text-sm font-medium rounded-lg active:scale-95 transition-all cursor-pointer',
            isListening
              ? 'bg-red-100 text-red-700 border border-red-200 hover:bg-red-200'
              : 'bg-blue-600 text-white hover:bg-blue-700',
          )}
        >
          {isListening ? 'Stop Listening' : 'Start Listening'}
        </button>
      )}

      {!isSupported && (
        <span className="text-xs text-gray-400">
          Speech recognition not available — use manual mode
        </span>
      )}
    </div>
  );
}
