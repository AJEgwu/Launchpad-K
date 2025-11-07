import React from 'react';

export interface SuggestionChipsProps {
  suggestions: string[];
  onSuggestionClick: (suggestion: string) => void;
  disabled?: boolean;
}

export const SuggestionChips: React.FC<SuggestionChipsProps> = ({
  suggestions,
  onSuggestionClick,
  disabled = false,
}) => {
  if (suggestions.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Suggested questions">
      {suggestions.map((suggestion, index) => (
        <button
          key={index}
          onClick={() => onSuggestionClick(suggestion)}
          disabled={disabled}
          className="px-4 py-2 bg-white border-2 border-[#1565C0] text-[#1565C0] rounded-full text-sm font-medium hover:bg-[#1565C0] hover:text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#1565C0] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label={`Ask: ${suggestion}`}
        >
          {suggestion}
        </button>
      ))}
    </div>
  );
};
