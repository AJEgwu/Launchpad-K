import React from 'react';

export interface SponsorBadgeProps {
  sponsorTag: string;
  variant?: 'default' | 'compact' | 'prominent';
  showLabel?: boolean;
}

const sponsorConfig: Record<string, { name: string; color: string; bgColor: string; borderColor: string }> = {
  fidelity: {
    name: 'Fidelity',
    color: 'text-green-800',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-300',
  },
  toyota: {
    name: 'Toyota',
    color: 'text-red-800',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-300',
  },
  verizon: {
    name: 'Verizon',
    color: 'text-red-800',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-300',
  },
  mcdonalds: {
    name: "McDonald's",
    color: 'text-yellow-800',
    bgColor: 'bg-yellow-50',
    borderColor: 'border-yellow-300',
  },
  pepsico: {
    name: 'PepsiCo',
    color: 'text-blue-800',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-300',
  },
  'american-airlines': {
    name: 'American Airlines',
    color: 'text-blue-800',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-300',
  },
};

export const SponsorBadge: React.FC<SponsorBadgeProps> = ({
  sponsorTag,
  variant = 'default',
  showLabel = true,
}) => {
  const config = sponsorConfig[sponsorTag] || {
    name: sponsorTag,
    color: 'text-gray-800',
    bgColor: 'bg-gray-50',
    borderColor: 'border-gray-300',
  };

  if (variant === 'compact') {
    return (
      <span
        className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${config.bgColor} ${config.color} border ${config.borderColor}`}
        aria-label={`Sponsored by ${config.name}`}
      >
        {showLabel ? 'Sponsored' : config.name}
      </span>
    );
  }

  if (variant === 'prominent') {
    return (
      <div
        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg ${config.bgColor} ${config.color} border ${config.borderColor}`}
        aria-label={`Partner opportunity with ${config.name}`}
      >
        <svg
          className="w-4 h-4"
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
        <span className="font-semibold text-sm">
          {config.name} Partner Track
        </span>
      </div>
    );
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${config.bgColor} ${config.color} border ${config.borderColor}`}
      aria-label={`Sponsored by ${config.name}`}
    >
      <svg
        className="w-3 h-3 mr-1"
        fill="currentColor"
        viewBox="0 0 20 20"
        aria-hidden="true"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
      {showLabel ? `${config.name} Sponsored` : config.name}
    </span>
  );
};
