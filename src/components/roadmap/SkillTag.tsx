import React from 'react';

export interface SkillTagProps {
  skill: string;
  sponsorTag?: string | null;
  variant?: 'default' | 'completed';
}

const sponsorColors: Record<string, { bg: string; text: string; border: string }> = {
  fidelity: { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-300' },
  toyota: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-300' },
  verizon: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-300' },
  mcdonalds: { bg: 'bg-yellow-50', text: 'text-yellow-700', border: 'border-yellow-300' },
  pepsico: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-300' },
  'american-airlines': { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-300' },
};

export const SkillTag: React.FC<SkillTagProps> = ({ 
  skill, 
  sponsorTag,
  variant = 'default' 
}) => {
  const hasSponsor = sponsorTag && sponsorColors[sponsorTag];
  const sponsorStyle = hasSponsor ? sponsorColors[sponsorTag] : null;

  const baseStyles = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition-all';
  
  const variantStyles = variant === 'completed'
    ? 'bg-green-50 text-green-700 border-green-300'
    : hasSponsor
    ? `${sponsorStyle?.bg} ${sponsorStyle?.text} ${sponsorStyle?.border}`
    : 'bg-gray-100 text-gray-700 border-gray-300';

  return (
    <span className={`${baseStyles} ${variantStyles}`}>
      {hasSponsor && (
        <svg
          className="w-3 h-3"
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      )}
      <span>{skill}</span>
      {hasSponsor && (
        <span className="sr-only">
          (Sponsored by {sponsorTag})
        </span>
      )}
    </span>
  );
};
