import React, { useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../stores/userStore';
import { useRoadmapStore } from '../stores/roadmapStore';
import { OpportunityList } from '../components/opportunities';
import { Button } from '../components/shared/Button';
import { FeatureErrorBoundary } from '../components/shared/ErrorBoundary';
import { rankOpportunities, getAllOpportunities } from '../services/matching.service';
import { useSkillSync } from '../hooks/useSkillSync';
import type { Milestone } from '../types';

export const OpportunitiesPage: React.FC = () => {
  const profile = useUserStore((state) => state.profile);
  const roadmap = useRoadmapStore((state) => state.roadmap);
  const addMilestone = useRoadmapStore((state) => state.addMilestone);
  const navigate = useNavigate();

  // Sync completed milestone skills to user profile
  useSkillSync();

  // Get all opportunities and rank them based on student profile
  const rankedOpportunities = useMemo(() => {
    if (!profile) return [];
    
    const allOpportunities = getAllOpportunities();
    return rankOpportunities(profile, allOpportunities);
  }, [profile]);

  // Handle adding missing skills to roadmap
  const handleAddSkillsToRoadmap = useCallback(
    (skills: string[]) => {
      if (!roadmap || skills.length === 0) return;

      // Find the first phase in the first track to add the milestone
      const firstTrack = roadmap.tracks[0];
      if (!firstTrack || firstTrack.phases.length === 0) return;

      const firstPhase = firstTrack.phases[0];

      // Create a new milestone for the missing skills
      const newMilestone: Milestone = {
        id: `milestone-${Date.now()}`,
        name: `Develop Skills: ${skills.slice(0, 2).join(', ')}${skills.length > 2 ? '...' : ''}`,
        description: `Focus on building these skills to improve your fit for opportunities: ${skills.join(', ')}`,
        skills,
        projects: [],
        resources: [],
        sponsorTags: [],
        status: 'not_started',
      };

      addMilestone(firstPhase.id, newMilestone);

      // Show confirmation
      alert(
        `Added ${skills.length} skill${skills.length > 1 ? 's' : ''} to your roadmap! Check your roadmap to see the new milestone.`
      );
    },
    [roadmap, addMilestone]
  );

  // No profile state
  if (!profile) {
    return (
      <div className="min-h-screen bg-[#FFF8F0] flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-6">💼</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Complete Your Profile First
          </h1>
          <p className="text-gray-600 mb-6">
            To see personalized opportunity matches, you need to complete your onboarding profile.
          </p>
          <Button variant="primary" onClick={() => navigate('/onboarding')}>
            Complete Onboarding
          </Button>
        </div>
      </div>
    );
  }

  return (
    <FeatureErrorBoundary featureName="Opportunities">
      <div className="min-h-screen bg-[#FFF8F0] p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  Career Opportunities
                </h1>
                <p className="text-gray-600">
                  Discover opportunities that match your skills and goals. We've ranked them based on
                  your profile.
                </p>
              </div>
              <Button variant="ghost" onClick={() => navigate('/roadmap')}>
                View Roadmap
              </Button>
            </div>

          {/* Profile Summary */}
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Your Profile</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Target Roles:</span>
                <p className="font-medium text-gray-900">
                  {profile.targetRoles.join(', ')}
                </p>
              </div>
              <div>
                <span className="text-gray-600">Skill Level:</span>
                <p className="font-medium text-gray-900 capitalize">
                  {profile.skillLevel}
                </p>
              </div>
              <div>
                <span className="text-gray-600">Completed Skills:</span>
                <p className="font-medium text-gray-900">
                  {profile.completedSkills?.length || 0} skills
                </p>
              </div>
            </div>
          </div>

          {/* Info Banner */}
          {rankedOpportunities.length > 0 && (
            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4 mb-6">
              <div className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0"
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
                  <p className="text-sm text-blue-900">
                    <strong>Tip:</strong> Complete milestones in your roadmap to improve your fit
                    scores. Click "Add to Roadmap" on missing skills to create new learning goals.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Disclaimer */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-amber-900 leading-relaxed">
              <strong>Important:</strong> Fit scores and opportunity matches are suggestions based on your profile. 
              They do not guarantee job offers or admission to programs. Actual hiring decisions depend on many 
              factors beyond skills, including company needs, competition, and interview performance.
            </p>
          </div>
        </div>

        {/* Opportunities List */}
        <OpportunityList
          opportunities={rankedOpportunities}
          onAddSkillsToRoadmap={roadmap ? handleAddSkillsToRoadmap : undefined}
        />

        {/* Empty State */}
        {rankedOpportunities.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-6">🔍</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              No Opportunities Available
            </h2>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              We couldn't find any opportunities at the moment. Check back later or update your
              profile to see more matches.
            </p>
            <Button variant="primary" onClick={() => navigate('/roadmap')}>
              Build Your Skills
            </Button>
          </div>
        )}
        </div>
      </div>
    </FeatureErrorBoundary>
  );
};
