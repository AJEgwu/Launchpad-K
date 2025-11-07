import React, { useState } from 'react';
import { Modal } from '../shared/Modal';
import { Card } from '../shared/Card';
import { Button } from '../shared/Button';
import { ResourceList } from './ResourceList';
import { getSkillInfo, getResourcesForSkill } from '../../services/skills.service';

export interface SkillDetailViewProps {
  skillId: string;
  isOpen: boolean;
  onClose: () => void;
  onAddToRoadmap?: (skillId: string) => void;
  sponsorFilter?: string | null;
  isInRoadmap?: boolean;
}

export const SkillDetailView: React.FC<SkillDetailViewProps> = ({
  skillId,
  isOpen,
  onClose,
  onAddToRoadmap,
  sponsorFilter,
  isInRoadmap = false,
}) => {
  const skillInfo = getSkillInfo(skillId);
  const [selectedSponsor, setSelectedSponsor] = useState<string | null>(sponsorFilter || null);

  if (!skillInfo) {
    return null;
  }

  const resources = getResourcesForSkill(skillId, selectedSponsor);
  const sponsorResources = resources.filter((r) => r.sponsorTag !== null);
  const hasSponsorContent = sponsorResources.length > 0;

  const handleAddToRoadmap = () => {
    if (onAddToRoadmap) {
      onAddToRoadmap(skillId);
      onClose();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={skillInfo.name} size="lg">
      <div className="space-y-6">
        {/* Skill Description */}
        <div>
          <p className="text-gray-700 text-base leading-relaxed">{skillInfo.description}</p>
          <div className="mt-2">
            <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-700">
              {skillInfo.category}
            </span>
          </div>
        </div>

        {/* Sponsor Filter */}
        {hasSponsorContent && (
          <div className="flex items-center gap-3 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <svg
              className="w-5 h-5 text-amber-600 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <div className="flex-1">
              <p className="text-sm font-medium text-amber-900">
                Sponsor-aligned resources available
              </p>
              <p className="text-xs text-amber-700 mt-0.5">
                These resources are suggested by our partner companies
              </p>
            </div>
            <button
              onClick={() => setSelectedSponsor(selectedSponsor ? null : 'all')}
              className="text-xs font-medium text-amber-700 hover:text-amber-900 underline"
              aria-label={selectedSponsor ? 'Show all resources' : 'Show only sponsor resources'}
            >
              {selectedSponsor ? 'Show all' : 'Filter'}
            </button>
          </div>
        )}

        {/* Learning Resources */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Recommended Learning Resources
          </h3>
          {resources.length > 0 ? (
            <ResourceList resources={resources.slice(0, 5)} />
          ) : (
            <Card variant="outlined" padding="md">
              <p className="text-gray-500 text-sm text-center">
                No resources available for this skill at the moment.
              </p>
            </Card>
          )}
        </div>

        {/* Action Buttons */}
        {!isInRoadmap && onAddToRoadmap && (
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <Button variant="secondary" onClick={onClose}>
              Close
            </Button>
            <Button variant="primary" onClick={handleAddToRoadmap}>
              Add to Roadmap
            </Button>
          </div>
        )}

        {isInRoadmap && (
          <div className="flex items-center justify-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
            <svg
              className="w-5 h-5 text-green-600"
              fill="currentColor"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-sm font-medium text-green-800">
              This skill is already in your roadmap
            </span>
          </div>
        )}
      </div>
    </Modal>
  );
};
