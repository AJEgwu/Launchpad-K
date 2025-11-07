import React, { useRef, useEffect } from 'react';
import { Card } from '../shared/Card';

export interface AnswerInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
  placeholder?: string;
}

export const AnswerInput: React.FC<AnswerInputProps> = ({
  value,
  onChange,
  onSubmit,
  disabled = false,
  placeholder = 'Type your answer here...',
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea based on content
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [value]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Submit on Ctrl+Enter or Cmd+Enter
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      onSubmit();
    }
  };

  const wordCount = value.trim().split(/\s+/).filter(Boolean).length;

  return (
    <Card variant="outlined" className="mb-6">
      <label htmlFor="answer-input" className="block text-sm font-semibold text-gray-700 mb-2">
        Your Answer
      </label>
      
      <textarea
        ref={textareaRef}
        id="answer-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        placeholder={placeholder}
        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F44336] focus:border-transparent resize-none disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-50 min-h-[150px]"
        aria-label="Interview answer input"
        aria-describedby="answer-hint"
      />
      
      <div className="flex items-center justify-between mt-2">
        <p id="answer-hint" className="text-xs text-gray-500">
          Tip: Use the STAR method (Situation, Task, Action, Result) for behavioral questions
        </p>
        <span className="text-xs text-gray-500">
          {wordCount} {wordCount === 1 ? 'word' : 'words'}
        </span>
      </div>
      
      <p className="text-xs text-gray-400 mt-1">
        Press Ctrl+Enter (Cmd+Enter on Mac) to submit
      </p>
    </Card>
  );
};
