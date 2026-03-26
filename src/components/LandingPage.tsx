interface Props {
  onStart: () => void;
}

export function LandingPage({ onStart }: Props) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="max-w-lg w-full text-center">
        <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-4">
          Meeting Bingo
        </h1>
        <p className="text-lg text-gray-600 mb-2">
          Turn any meeting into a game.
        </p>
        <p className="text-base text-gray-500 mb-8">
          Auto-detects buzzwords using speech recognition!
        </p>

        <button
          onClick={onStart}
          className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-xl hover:bg-blue-700 active:scale-95 transition-all shadow-lg hover:shadow-xl cursor-pointer"
        >
          New Game
        </button>

        <p className="mt-6 text-sm text-gray-400 flex items-center justify-center gap-1.5">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          Audio processed locally. Never recorded.
        </p>
      </div>

      <div className="mt-16 max-w-md w-full">
        <h2 className="text-lg font-semibold text-gray-700 text-center mb-6">
          How It Works
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {[
            { step: '1', label: 'Pick a buzzword category' },
            { step: '2', label: 'Enable microphone for auto-detection' },
            { step: '3', label: 'Join your meeting and listen' },
            { step: '4', label: 'Watch squares fill automatically!' },
          ].map(({ step, label }) => (
            <div
              key={step}
              className="flex items-start gap-3 p-3 rounded-lg bg-white border border-gray-100"
            >
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-blue-100 text-blue-600 text-sm font-bold flex items-center justify-center">
                {step}
              </span>
              <span className="text-sm text-gray-600 leading-snug">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
