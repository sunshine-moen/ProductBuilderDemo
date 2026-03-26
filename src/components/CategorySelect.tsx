import type { CategoryId } from '../types';
import { CATEGORIES } from '../data/categories';

interface Props {
  onSelect: (categoryId: CategoryId) => void;
  onBack: () => void;
}

export function CategorySelect({ onSelect, onBack }: Props) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
        Choose Your Buzzword Pack
      </h1>
      <p className="text-gray-500 mb-10">Pick the category that matches your meeting</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl w-full">
        {CATEGORIES.map((category) => (
          <button
            key={category.id}
            onClick={() => onSelect(category.id)}
            className="flex flex-col items-center p-6 bg-white rounded-2xl border-2 border-gray-100 hover:border-blue-400 hover:shadow-lg transition-all active:scale-95 cursor-pointer text-left"
          >
            <span className="text-4xl mb-3">{category.icon}</span>
            <h2 className="text-lg font-semibold text-gray-900 mb-1">
              {category.name}
            </h2>
            <p className="text-sm text-gray-500 mb-4 text-center">
              {category.description}
            </p>
            <div className="flex flex-wrap gap-1.5 justify-center">
              {category.words.slice(0, 5).map((word) => (
                <span
                  key={word}
                  className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full"
                >
                  {word}
                </span>
              ))}
              <span className="text-xs text-gray-400">
                +{category.words.length - 5} more
              </span>
            </div>
          </button>
        ))}
      </div>

      <button
        onClick={onBack}
        className="mt-8 text-sm text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
      >
        &larr; Back to Home
      </button>
    </div>
  );
}
