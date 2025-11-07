import React, { useState } from 'react';
import type { Roadmap } from '../../types';
import { PhaseColumn } from './PhaseColumn';
import { Button } from '../shared/Button';
import { calculateRoadmapProgress } from '../../services/roadmap.service';

export interface RoadmapViewProps {
  roadmap: Roadmap;
  onMilestoneToggle?: (milestoneId: string) => void;
  onRegenerateRoadmap?: () => void;
  isLoading?: boolean;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  roadmap,
  onMilestoneToggle,
  onRegenerateRoadmap,
  isLoading = false,
}) => {
  const [viewMode, setViewMode] = useState<'columns' | 'timeline'>('columns');
  const [showSponsorDisclaimer, setShowSponsorDisclaimer] = useState(true);
  
  const overallProgress = calculateRoadmapProgress(roadmap);
  
  // Check if roadmap has any sponsor-aligned content
  const hasSponsoredContent = roadmap.tracks.some(track =>
    track.phases.some(phase =>
      phase.milestones.some(milestone =>
        (milestone.sponsorTags && milestone.sponsorTags.length > 0) ||
        (milestone.resources && milestone.resources.some(r => r.sponsorTag))
      )
    )
  );
  
  // Get all phases from all tracks (typically just one track)
  const allPhases = roadmap.tracks.flatMap(track => 
    track.phases.sort((a, b) => a.order - b.order)
  );

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Your Career Roadmap
            </h1>
            <p className="text-gray-600">
              Track your progress and complete milestones to reach your career goals
            </p>
          </div>
          
          {onRegenerateRoadmap && (
            <Button
              variant="secondary"
              onClick={onRegenerateRoadmap}
              disabled={isLoading}
              aria-label="Regenerate roadmap"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Regenerate
            </Button>
          )}
        </div>

        {/* Overall Progress */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-gray-900">
              Overall Progress
            </h2>
            <span className="text-2xl font-bold text-[#F44336]">
              {overallProgress}%
            </span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
              className="bg-gradient-to-r from-[#F44336] to-[#FF6B6B] h-full transition-all duration-500 ease-out"
              style={{ width: `${overallProgress}%` }}
              role="progressbar"
              aria-valuenow={overallProgress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Overall roadmap progress: ${overallProgress}%`}
            />
          </div>
          
          <p className="text-sm text-gray-600 mt-2">
            {overallProgress === 100 
              ? '🎉 Congratulations! You\'ve completed your roadmap!' 
              : overallProgress >= 75
              ? 'Almost there! Keep up the great work!'
              : overallProgress >= 50
              ? 'You\'re halfway there! Stay focused!'
              : overallProgress >= 25
              ? 'Great start! Keep building momentum!'
              : 'Let\'s get started on your journey!'}
          </p>
        </div>

        {/* Sponsor Disclaimer */}
        {hasSponsoredContent && showSponsorDisclaimer && (
          <div className="mt-6 bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <svg
                className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-amber-900 mb-1">
                  About Partner Resources
                </h3>
                <p className="text-sm text-amber-800">
                  Your roadmap includes resources from our partner companies. These are <strong>suggestions to help you learn</strong>, 
                  not requirements. You're free to use any learning resources that work best for you. Partner content is clearly labeled with "Sponsored" badges.
                </p>
              </div>
              <button
                onClick={() => setShowSponsorDisclaimer(false)}
                className="text-amber-600 hover:text-amber-800 transition-colors"
                aria-label="Dismiss disclaimer"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* View Mode Toggle */}
        <div className="mt-6 flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700">View:</span>
          <div className="inline-flex rounded-lg border border-gray-300 bg-white p-1">
            <button
              onClick={() => setViewMode('columns')}
              className={`
                px-4 py-2 text-sm font-medium rounded-md transition-all
                ${viewMode === 'columns' 
                  ? 'bg-[#F44336] text-white' 
                  : 'text-gray-700 hover:bg-gray-100'}
              `}
              aria-pressed={viewMode === 'columns'}
              aria-label="Column view"
            >
              Columns
            </button>
            <button
              onClick={() => setViewMode('timeline')}
              className={`
                px-4 py-2 text-sm font-medium rounded-md transition-all
                ${viewMode === 'timeline' 
                  ? 'bg-[#F44336] text-white' 
                  : 'text-gray-700 hover:bg-gray-100'}
              `}
              aria-pressed={viewMode === 'timeline'}
              aria-label="Timeline view"
            >
              Timeline
            </button>
          </div>
        </div>
      </div>

      {/* Roadmap Content */}
      {viewMode === 'columns' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allPhases.map((phase) => (
            <div key={phase.id} className="min-h-[400px]">
              <PhaseColumn
                phase={phase}
                onMilestoneToggle={onMilestoneToggle}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-8">
          {allPhases.map((phase, index) => (
            <div key={phase.id}>
              {/* Phase Timeline Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#F44336] text-white font-bold text-lg">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {phase.name}
                  </h2>
                  <p className="text-sm text-gray-600">
                    {phase.milestones.filter(m => m.status === 'completed').length} of {phase.milestones.length} milestones completed
                  </p>
                </div>
              </div>

              {/* Milestones in Timeline */}
              <div className="ml-6 border-l-4 border-gray-300 pl-8 space-y-6">
                {phase.milestones.map((milestone, mIndex) => (
                  <div key={milestone.id} className="relative">
                    {/* Timeline Dot */}
                    <div className="absolute -left-[42px] top-4 w-6 h-6 rounded-full bg-white border-4 border-[#F44336]" />
                    
                    <div className="pb-6">
                      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                        Milestone {mIndex + 1}
                      </div>
                      <div className="max-w-3xl">
                        <PhaseColumn
                          phase={{
                            ...phase,
                            milestones: [milestone],
                          }}
                          onMilestoneToggle={onMilestoneToggle}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {allPhases.length === 0 && (
        <div className="text-center py-12">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No roadmap yet</h3>
          <p className="mt-1 text-sm text-gray-500">
            Complete your profile to generate a personalized roadmap.
          </p>
        </div>
      )}
    </div>
  );
};
