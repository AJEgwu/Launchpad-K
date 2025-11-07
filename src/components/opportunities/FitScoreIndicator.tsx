import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export interface FitScoreIndicatorProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showExplanation?: boolean;
  requiredSkillsMatch?: number;
  requiredSkillsTotal?: number;
  preferredSkillsMatch?: number;
  preferredSkillsTotal?: number;
}

export const FitScoreIndicator: React.FC<FitScoreIndicatorProps> = ({ 
  score, 
  size = 'md',
  showExplanation = false,
  requiredSkillsMatch = 0,
  requiredSkillsTotal = 0,
  preferredSkillsMatch = 0,
  preferredSkillsTotal = 0,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  // Determine color based on score
  const getScoreColor = (score: number) => {
    if (score >= 80) return { bg: 'bg-green-500', text: 'text-green-700', lightBg: 'bg-green-100' };
    if (score >= 60) return { bg: 'bg-yellow-500', text: 'text-yellow-700', lightBg: 'bg-yellow-100' };
    if (score >= 40) return { bg: 'bg-orange-500', text: 'text-orange-700', lightBg: 'bg-orange-100' };
    return { bg: 'bg-red-500', text: 'text-red-700', lightBg: 'bg-red-100' };
  };

  const colors = getScoreColor(score);

  const sizeStyles = {
    sm: {
      container: 'gap-2',
      text: 'text-sm',
      bar: 'h-1.5',
      percentage: 'text-xs',
    },
    md: {
      container: 'gap-2',
      text: 'text-base',
      bar: 'h-2',
      percentage: 'text-sm',
    },
    lg: {
      container: 'gap-3',
      text: 'text-lg',
      bar: 'h-3',
      percentage: 'text-base',
    },
  };

  const styles = sizeStyles[size];

  const requiredScore = requiredSkillsTotal > 0 
    ? Math.round((requiredSkillsMatch / requiredSkillsTotal) * 70) 
    : 0;
  const preferredScore = preferredSkillsTotal > 0 
    ? Math.round((preferredSkillsMatch / preferredSkillsTotal) * 30) 
    : 30;

  return (
    <div className={`flex flex-col ${styles.container}`}>
      <div className="flex items-center justify-between">
        <span className={`font-medium ${colors.text} ${styles.text}`}>
          Fit Score
        </span>
        <div className="flex items-center gap-2">
          <span className={`font-bold ${colors.text} ${styles.percentage}`}>
            {score}%
          </span>
          {showExplanation && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className={`${colors.text} hover:opacity-70 transition-opacity`}
              aria-label={isExpanded ? 'Hide score breakdown' : 'Show score breakdown'}
              aria-expanded={isExpanded}
            >
              {isExpanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          )}
        </div>
      </div>
      <div className={`w-full ${colors.lightBg} rounded-full overflow-hidden ${styles.bar}`}>
        <div
          className={`${colors.bg} ${styles.bar} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${score}%` }}
          role="progressbar"
          aria-valuenow={score}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Fit score: ${score} percent`}
        />
      </div>
      
      {showExplanation && isExpanded && (
        <div className="mt-3 p-3 bg-gray-50 rounded-lg text-sm space-y-2">
          <div className="font-semibold text-gray-900">Score Breakdown:</div>
          <div className="space-y-1 text-gray-700">
            <div className="flex justify-between">
              <span>Required Skills ({requiredSkillsMatch}/{requiredSkillsTotal}):</span>
              <span className="font-medium">{requiredScore} points (70% weight)</span>
            </div>
            {preferredSkillsTotal > 0 && (
              <div className="flex justify-between">
                <span>Preferred Skills ({preferredSkillsMatch}/{preferredSkillsTotal}):</span>
                <span className="font-medium">{preferredScore} points (30% weight)</span>
              </div>
            )}
            {preferredSkillsTotal === 0 && (
              <div className="flex justify-between">
                <span>Preferred Skills (none listed):</span>
                <span className="font-medium">30 points (full credit)</span>
              </div>
            )}
          </div>
          <div className="pt-2 border-t border-gray-200 text-xs text-gray-600">
            Your fit score is calculated based on how many required skills (70% weight) and preferred skills (30% weight) you have completed.
          </div>
        </div>
      )}
    </div>
  );
};
