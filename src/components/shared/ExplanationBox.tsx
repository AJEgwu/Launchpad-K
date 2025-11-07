import React from 'react';
import { Info } from 'lucide-react';

export interface ExplanationBoxProps {
  title?: string;
  explanation: string;
  variant?: 'info' | 'success' | 'warning';
  className?: string;
}

export const ExplanationBox: React.FC<ExplanationBoxProps> = ({
  title = 'Why this recommendation?',
  explanation,
  variant = 'info',
  className = '',
}) => {
  const variantStyles = {
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-800',
      icon: 'text-blue-600',
    },
    success: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      text: 'text-green-800',
      icon: 'text-green-600',
    },
    warning: {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      text: 'text-amber-800',
      icon: 'text-amber-600',
    },
  };

  const styles = variantStyles[variant];

  return (
    <div
      className={`
        ${styles.bg} ${styles.border} ${styles.text}
        border rounded-lg p-4 flex gap-3
        ${className}
      `}
      role="note"
      aria-label={title}
    >
      <Info className={`w-5 h-5 ${styles.icon} flex-shrink-0 mt-0.5`} aria-hidden="true" />
      <div className="flex-1">
        <h4 className="font-semibold text-sm mb-1">{title}</h4>
        <p className="text-sm leading-relaxed">{explanation}</p>
      </div>
    </div>
  );
};
