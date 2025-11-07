import React, { memo, useCallback } from 'react';
import type { RankedOpportunity } from '../../types';
import { Card, Button, SponsorBadge } from '../shared';
import { FitScoreIndicator } from './FitScoreIndicator';
import { SkillTag } from '../roadmap/SkillTag';
import { MapPin, Briefcase, Building2 } from 'lucide-react';

export interface OpportunityCardProps {
  opportunity: RankedOpportunity;
  onAddSkillsToRoadmap?: (skills: string[]) => void;
}

const OpportunityCardComponent: React.FC<OpportunityCardProps> = ({
  opportunity,
  onAddSkillsToRoadmap,
}) => {
  const {
    title,
    company,
    locationType,
    roleType,
    level,
    description,
    sponsorTag,
    fitScore,
  } = opportunity;

  const locationTypeLabels: Record<string, string> = {
    remote: 'Remote',
    hybrid: 'Hybrid',
    onsite: 'On-site',
  };

  const levelLabels: Record<string, string> = {
    intern: 'Internship',
    entry: 'Entry Level',
    mid: 'Mid Level',
    senior: 'Senior Level',
  };

  const handleAddMissingSkills = useCallback(() => {
    if (onAddSkillsToRoadmap && fitScore.missingSkills.length > 0) {
      onAddSkillsToRoadmap(fitScore.missingSkills);
    }
  }, [onAddSkillsToRoadmap, fitScore.missingSkills]);

  return (
    <Card variant="elevated" className="hover:scale-[1.01] transition-transform duration-200">
      <div className="flex flex-col gap-4">
        {/* Sponsor Badge - Prominent placement */}
        {sponsorTag && (
          <div className="flex justify-end -mt-2 -mr-2">
            <SponsorBadge sponsorTag={sponsorTag} variant="prominent" />
          </div>
        )}

        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 mb-1">{title}</h3>
            <div className="flex items-center gap-2 text-gray-600">
              <Building2 className="w-4 h-4" aria-hidden="true" />
              <span className="font-medium">{company}</span>
            </div>
          </div>
        </div>

        {/* Fit Score */}
        <FitScoreIndicator 
          score={fitScore.score} 
          size="md"
          showExplanation={true}
          requiredSkillsMatch={opportunity.requiredSkills.filter(skill => 
            fitScore.matchingSkills.includes(skill)
          ).length}
          requiredSkillsTotal={opportunity.requiredSkills.length}
          preferredSkillsMatch={opportunity.preferredSkills?.filter(skill => 
            fitScore.matchingSkills.includes(skill)
          ).length || 0}
          preferredSkillsTotal={opportunity.preferredSkills?.length || 0}
        />

        {/* Details */}
        <div className="flex flex-wrap gap-3 text-sm text-gray-600">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>{locationTypeLabels[locationType]}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Briefcase className="w-4 h-4" aria-hidden="true" />
            <span>{levelLabels[level]}</span>
          </div>
          <div className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs font-medium">
            {roleType}
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-700 text-sm leading-relaxed">{description}</p>

        {/* Matching Skills */}
        {fitScore.matchingSkills.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-2">
              Your Matching Skills
            </h4>
            <div className="flex flex-wrap gap-2">
              {fitScore.matchingSkills.map((skill) => (
                <SkillTag key={skill} skill={skill} variant="completed" />
              ))}
            </div>
          </div>
        )}

        {/* Missing Skills */}
        {fitScore.missingSkills.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-2">
              Skills to Develop
            </h4>
            <div className="flex flex-wrap gap-2 mb-3">
              {fitScore.missingSkills.map((skill) => (
                <SkillTag key={skill} skill={skill} />
              ))}
            </div>
            {onAddSkillsToRoadmap && (
              <Button
                variant="secondary"
                onClick={handleAddMissingSkills}
                aria-label={`Add ${fitScore.missingSkills.length} missing skill${fitScore.missingSkills.length > 1 ? 's' : ''} to your roadmap: ${fitScore.missingSkills.join(', ')}`}
                className="text-sm px-4 py-2"
              >
                Add to Roadmap
              </Button>
            )}
          </div>
        )}
      </div>
    </Card>
  );
};

// Memoize component to prevent unnecessary re-renders
// Only re-render if opportunity id or fit score changes
export const OpportunityCard = memo(OpportunityCardComponent, (prevProps, nextProps) => {
  return (
    prevProps.opportunity.id === nextProps.opportunity.id &&
    prevProps.opportunity.fitScore.score === nextProps.opportunity.fitScore.score &&
    prevProps.onAddSkillsToRoadmap === nextProps.onAddSkillsToRoadmap
  );
});
