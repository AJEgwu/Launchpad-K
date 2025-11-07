import React from 'react';

export interface QuestionStepProps {
  question: string;
  description?: string;
  type: 'text' | 'select' | 'multiselect' | 'date' | 'textarea';
  options?: { value: string; label: string; description?: string }[];
  value: string | string[];
  onChange: (value: string | string[]) => void;
  error?: string;
  placeholder?: string;
  required?: boolean;
}

export const QuestionStep: React.FC<QuestionStepProps> = ({
  question,
  description,
  type,
  options = [],
  value,
  onChange,
  error,
  placeholder,
  required = true,
}) => {
  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value);
  };

  const handleMultiSelectToggle = (optionValue: string) => {
    const currentValues = Array.isArray(value) ? value : [];
    if (currentValues.includes(optionValue)) {
      onChange(currentValues.filter((v) => v !== optionValue));
    } else {
      onChange([...currentValues, optionValue]);
    }
  };

  const renderInput = () => {
    switch (type) {
      case 'text':
        return (
          <input
            type="text"
            value={value as string}
            onChange={handleTextChange}
            placeholder={placeholder}
            className={`
              w-full px-4 py-3 rounded-lg border-2 transition-colors
              focus:outline-none focus:ring-2 focus:ring-[#F44336] focus:ring-opacity-20
              ${error ? 'border-[#F44336]' : 'border-gray-300 focus:border-[#F44336]'}
            `}
            aria-invalid={!!error}
            aria-describedby={error ? 'error-message' : undefined}
            required={required}
          />
        );

      case 'textarea':
        return (
          <textarea
            value={value as string}
            onChange={handleTextChange}
            placeholder={placeholder}
            rows={4}
            className={`
              w-full px-4 py-3 rounded-lg border-2 transition-colors resize-none
              focus:outline-none focus:ring-2 focus:ring-[#F44336] focus:ring-opacity-20
              ${error ? 'border-[#F44336]' : 'border-gray-300 focus:border-[#F44336]'}
            `}
            aria-invalid={!!error}
            aria-describedby={error ? 'error-message' : undefined}
            required={required}
          />
        );

      case 'date':
        return (
          <input
            type="month"
            value={value as string}
            onChange={handleTextChange}
            className={`
              w-full px-4 py-3 rounded-lg border-2 transition-colors
              focus:outline-none focus:ring-2 focus:ring-[#F44336] focus:ring-opacity-20
              ${error ? 'border-[#F44336]' : 'border-gray-300 focus:border-[#F44336]'}
            `}
            aria-invalid={!!error}
            aria-describedby={error ? 'error-message' : undefined}
            required={required}
          />
        );

      case 'select':
        return (
          <select
            value={value as string}
            onChange={handleSelectChange}
            className={`
              w-full px-4 py-3 rounded-lg border-2 transition-colors
              focus:outline-none focus:ring-2 focus:ring-[#F44336] focus:ring-opacity-20
              ${error ? 'border-[#F44336]' : 'border-gray-300 focus:border-[#F44336]'}
            `}
            aria-invalid={!!error}
            aria-describedby={error ? 'error-message' : undefined}
            required={required}
          >
            <option value="">Select an option...</option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case 'multiselect':
        return (
          <div className="space-y-3" role="group" aria-labelledby="question-label">
            {options.map((option) => {
              const isSelected = Array.isArray(value) && value.includes(option.value);
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleMultiSelectToggle(option.value)}
                  className={`
                    w-full text-left px-4 py-3 rounded-lg border-2 transition-all
                    ${
                      isSelected
                        ? 'border-[#F44336] bg-[#F44336] bg-opacity-5'
                        : 'border-gray-300 hover:border-[#F44336]'
                    }
                  `}
                  aria-pressed={isSelected}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`
                        flex-shrink-0 w-5 h-5 rounded border-2 mt-0.5 transition-colors
                        ${
                          isSelected
                            ? 'bg-[#F44336] border-[#F44336]'
                            : 'bg-white border-gray-300'
                        }
                      `}
                    >
                      {isSelected && (
                        <svg
                          className="w-full h-full text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{option.label}</div>
                      {option.description && (
                        <div className="text-sm text-gray-600 mt-1">{option.description}</div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label id="question-label" className="block text-2xl font-semibold text-gray-900 mb-2">
          {question}
          {required && <span className="text-[#F44336] ml-1">*</span>}
        </label>
        {description && <p className="text-gray-600">{description}</p>}
      </div>

      {renderInput()}

      {error && (
        <p id="error-message" className="text-[#F44336] text-sm" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
