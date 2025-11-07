import React, { memo, useCallback } from 'react';
import type { Milestone } from '../../types';
import { Card, SponsorBadge } from '../shared';
import { SkillTag } from './SkillTag';

export interface MilestoneCardProps {
  milestone: Milestone;
  onToggleStatus?: (milestoneId: string) => void;
}

const statusConfig = {
  not_started: {
    label: 'Not Started',
    color: 'text-gray-600',
    bgColor: 'bg-gray-100',
    borderColor: 'border-gray-300',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" strokeWidth="2" />
      </svg>
    ),
  },
  in_progress: {
    label: 'In Progress',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-300',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  completed: {
    label: 'Completed',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-300',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
      </svg>
    ),
  },
};

const MilestoneCardComponent: React.FC<MilestoneCardProps> = ({ 
  milestone, 
  onToggleStatus 
}) => {
  const status = statusConfig[milestone.status];
  const hasSponsor = milestone.sponsorTags && milestone.sponsorTags.length > 0;

  const handleClick = useCallback(() => {
    if (onToggleStatus) {
      onToggleStatus(milestone.id);
    }
  }, [onToggleStatus, milestone.id]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  }, [handleClick]);

  return (
    <Card
      variant="elevated"
      padding="md"
      className={`
        border-l-4 ${status.borderColor} 
        cursor-pointer hover:scale-[1.02] transition-transform
        focus-within:ring-2 focus-within:ring-[#D32F2F] focus-within:ring-offset-2
      `}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`${milestone.name} - ${status.label}. Click to change status.`}
    >
      {/* Header with Status */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="text-lg font-semibold text-gray-900 flex-1">
          {milestone.name}
        </h3>
        <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${status.bgColor} ${status.color}`}>
          {status.icon}
          <span className="text-xs font-medium">{status.label}</span>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-600 mb-4">
        {milestone.description}
      </p>

      {/* Skills */}
      {milestone.skills && milestone.skills.length > 0 && (
        <div className="mb-4">
          <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2">
            Skills
          </h4>
          <div className="flex flex-wrap gap-2">
            {milestone.skills.map((skill, index) => (
              <SkillTag
                key={`${skill}-${index}`}
                skill={skill}
                sponsorTag={hasSponsor ? milestone.sponsorTags[0] : null}
                variant={milestone.status === 'completed' ? 'completed' : 'default'}
              />
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {milestone.projects && milestone.projects.length > 0 && (
        <div className="mb-4">
          <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2">
            Projects
          </h4>
          <ul className="space-y-1">
            {milestone.projects.map((project, index) => (
              <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                <svg
                  className="w-4 h-4 text-[#D32F2F] mt-0.5 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
                </svg>
                <span>{project}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Resources */}
      {milestone.resources && milestone.resources.length > 0 && (
        <div>
          <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2">
            Recommended Resources
          </h4>
          <p className="text-xs text-gray-600 mb-2 italic">
            These resources are suggested based on the skills needed for this milestone
            {hasSponsor && ' and aligned with partner opportunities'}
          </p>
          <ul className="space-y-2">
            {milestone.resources.slice(0, 3).map((resource, index) => (
              <li key={index}>
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#0D47A1] hover:text-[#01579B] hover:underline flex items-center gap-2"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`${resource.title}${resource.sponsorTag ? ' - Sponsored content' : ''} - Opens in new tab`}
                >
                  <svg
                    className="w-4 h-4 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  <span className="flex-1">{resource.title}</span>
                  {resource.sponsorTag && (
                    <SponsorBadge sponsorTag={resource.sponsorTag} variant="compact" />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Click hint */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          Click to cycle status: Not Started → In Progress → Completed
        </p>
      </div>
    </Card>
  );
};

// Memoize component to prevent unnecessary re-renders
// Only re-render if milestone id or status changes
export const MilestoneCard = memo(MilestoneCardComponent, (prevProps, nextProps) => {
  return (
    prevProps.milestone.id === nextProps.milestone.id &&
    prevProps.milestone.status === nextProps.milestone.status &&
    prevProps.onToggleStatus === nextProps.onToggleStatus
  );
});
