import React, { memo, useMemo } from 'react';
import type { Phase } from '../../types';
import { MilestoneCard } from './MilestoneCard';

export interface PhaseColumnProps {
  phase: Phase;
  onMilestoneToggle?: (milestoneId: string) => void;
}

const PhaseColumnComponent: React.FC<PhaseColumnProps> = ({ 
  phase, 
  onMilestoneToggle 
}) => {
  // Memoize expensive calculations
  const { completedCount, totalCount, progressPercentage } = useMemo(() => {
    const completed = phase.milestones.filter(m => m.status === 'completed').length;
    const total = phase.milestones.length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    return {
      completedCount: completed,
      totalCount: total,
      progressPercentage: percentage,
    };
  }, [phase.milestones]);

  return (
    <div className="flex flex-col h-full">
      {/* Phase Header */}
      <div className="mb-6 sticky top-0 bg-[#FFF8F0] z-10 pb-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-bold text-gray-900">
            {phase.name}
          </h2>
          <span className="text-sm font-medium text-gray-600">
            {completedCount}/{totalCount}
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div
            className="bg-[#4CAF50] h-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
            role="progressbar"
            aria-valuenow={progressPercentage}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Phase progress: ${progressPercentage}%`}
          />
        </div>
        <p className="text-xs text-gray-500 mt-1">
          {progressPercentage}% complete
        </p>
      </div>

      {/* Milestones */}
      <div className="space-y-4 flex-1">
        {phase.milestones.map((milestone) => (
          <MilestoneCard
            key={milestone.id}
            milestone={milestone}
            onToggleStatus={onMilestoneToggle}
          />
        ))}
      </div>
    </div>
  );
};

// Memoize component to prevent unnecessary re-renders
// Only re-render if phase id or milestone statuses change
export const PhaseColumn = memo(PhaseColumnComponent, (prevProps, nextProps) => {
  if (prevProps.phase.id !== nextProps.phase.id) return false;
  if (prevProps.onMilestoneToggle !== nextProps.onMilestoneToggle) return false;
  
  // Check if any milestone status changed
  if (prevProps.phase.milestones.length !== nextProps.phase.milestones.length) return false;
  
  for (let i = 0; i < prevProps.phase.milestones.length; i++) {
    if (prevProps.phase.milestones[i].status !== nextProps.phase.milestones[i].status) {
      return false;
    }
  }
  
  return true;
});
