import React from 'react';

export interface ReadinessScoreProps {
  role: string;
  score: number; // 0-100
  completedMilestones: number;
  totalMilestones: number;
}

export const ReadinessScore: React.FC<ReadinessScoreProps> = ({
  role,
  score,
  completedMilestones,
  totalMilestones,
}) => {
  const getScoreColor = (score: number): string => {
    if (score >= 80) return 'text-[#4CAF50]';
    if (score >= 60) return 'text-[#FFB74D]';
    return 'text-[#F44336]';
  };

  const getScoreBgColor = (score: number): string => {
    if (score >= 80) return 'bg-[#4CAF50]';
    if (score >= 60) return 'bg-[#FFB74D]';
    return 'bg-[#F44336]';
  };

  const getReadinessLabel = (score: number): string => {
    if (score >= 80) return 'Ready';
    if (score >= 60) return 'Nearly Ready';
    if (score >= 40) return 'In Progress';
    return 'Getting Started';
  };

  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-lg border-2 border-gray-200 hover:border-[#1565C0] transition-colors">
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-900">{role}</h3>
        <p className="text-sm text-gray-600 mt-1">
          {completedMilestones} of {totalMilestones} milestones completed
        </p>
      </div>
      
      <div className="flex flex-col items-end gap-2">
        <div className="flex items-center gap-3">
          <span className={`text-2xl font-bold ${getScoreColor(score)}`}>
            {score}%
          </span>
          <div className="relative w-16 h-16">
            <svg className="transform -rotate-90 w-16 h-16" aria-hidden="true">
              <circle
                cx="32"
                cy="32"
                r="28"
                stroke="#E5E7EB"
                strokeWidth="6"
                fill="none"
              />
              <circle
                cx="32"
                cy="32"
                r="28"
                stroke="currentColor"
                strokeWidth="6"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 28}`}
                strokeDashoffset={`${2 * Math.PI * 28 * (1 - score / 100)}`}
                className={getScoreColor(score)}
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium text-white ${getScoreBgColor(score)}`}
        >
          {getReadinessLabel(score)}
        </span>
      </div>
    </div>
  );
};
