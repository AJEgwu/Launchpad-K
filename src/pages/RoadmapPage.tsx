import React, { useEffect, useState, useCallback } from 'react';
import { useUserStore } from '../stores/userStore';
import { useRoadmapStore } from '../stores/roadmapStore';
import { Button } from '../components/shared/Button';
import { LoadingSpinner } from '../components/shared/LoadingSpinner';
import { FeatureErrorBoundary } from '../components/shared/ErrorBoundary';
import { RoadmapView } from '../components/roadmap';
import { generateRoadmap } from '../services/roadmap.service';
import { useNavigate } from 'react-router-dom';
import { useSkillSync } from '../hooks/useSkillSync';

export const RoadmapPage: React.FC = () => {
  const profile = useUserStore((state) => state.profile);
  const roadmap = useRoadmapStore((state) => state.roadmap);
  const loading = useRoadmapStore((state) => state.loading);
  const error = useRoadmapStore((state) => state.error);
  const setRoadmap = useRoadmapStore((state) => state.setRoadmap);
  const setLoading = useRoadmapStore((state) => state.setLoading);
  const setError = useRoadmapStore((state) => state.setError);
  const toggleMilestone = useRoadmapStore((state) => state.toggleMilestone);
  const clearProfile = useUserStore((state) => state.clearProfile);
  const clearRoadmap = useRoadmapStore((state) => state.clearRoadmap);
  const navigate = useNavigate();

  const [isGenerating, setIsGenerating] = useState(false);

  // Sync completed milestone skills to user profile
  useSkillSync();

  // Generate roadmap on mount if profile exists but no roadmap
  useEffect(() => {
    if (profile && !roadmap && !loading && !isGenerating) {
      handleGenerateRoadmap();
    }
  }, [profile, roadmap, loading]);

  const handleGenerateRoadmap = async () => {
    if (!profile) return;

    setIsGenerating(true);
    setLoading(true);
    setError(null);

    try {
      const newRoadmap = await generateRoadmap(profile);
      setRoadmap(newRoadmap);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate roadmap';
      setError(errorMessage);
      console.error('Error generating roadmap:', err);
    } finally {
      setLoading(false);
      setIsGenerating(false);
    }
  };

  const handleRegenerateRoadmap = async () => {
    if (!profile) return;

    const confirmed = window.confirm(
      'Are you sure you want to regenerate your roadmap? This will replace your current roadmap and reset all progress.'
    );

    if (confirmed) {
      clearRoadmap();
      await handleGenerateRoadmap();
    }
  };

  const handleMilestoneToggle = useCallback((milestoneId: string) => {
    toggleMilestone(milestoneId);
  }, [toggleMilestone]);

  const handleReset = () => {
    const confirmed = window.confirm(
      'Are you sure you want to reset your profile? This will delete all your data including your roadmap and progress.'
    );

    if (confirmed) {
      clearProfile();
      clearRoadmap();
      navigate('/onboarding');
    }
  };

  // No profile state
  if (!profile) {
    return (
      <div className="min-h-screen bg-[#FFF8F0] flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">No profile found</h1>
          <p className="text-gray-600 mb-6">
            Complete your onboarding to get started with your personalized career roadmap.
          </p>
          <Button variant="primary" onClick={() => navigate('/onboarding')}>
            Complete Onboarding
          </Button>
        </div>
      </div>
    );
  }

  // Loading state
  if (loading && !roadmap) {
    return (
      <div className="min-h-screen bg-[#FFF8F0] flex items-center justify-center p-4">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-2">
            Generating Your Roadmap
          </h2>
          <p className="text-gray-600">
            Creating a personalized career plan based on your profile...
          </p>
        </div>
      </div>
    );
  }

  // Error state
  if (error && !roadmap) {
    return (
      <div className="min-h-screen bg-[#FFF8F0] flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-6">
            <svg
              className="w-12 h-12 text-red-500 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Failed to Generate Roadmap
            </h2>
            <p className="text-gray-600 mb-4">{error}</p>
          </div>
          <div className="flex gap-3 justify-center">
            <Button variant="primary" onClick={handleGenerateRoadmap}>
              Try Again
            </Button>
            <Button variant="ghost" onClick={() => navigate('/')}>
              Go Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Main roadmap view
  return (
    <FeatureErrorBoundary featureName="Roadmap" onReset={handleGenerateRoadmap}>
      <div className="min-h-screen bg-[#FFF8F0] p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {roadmap && (
            <RoadmapView
              roadmap={roadmap}
              onMilestoneToggle={handleMilestoneToggle}
              onRegenerateRoadmap={handleRegenerateRoadmap}
              isLoading={loading}
            />
          )}

          {/* Debug/Admin Actions */}
          <div className="mt-8 pt-8 border-t border-gray-300">
            <details className="bg-white rounded-lg shadow-md p-4">
              <summary className="cursor-pointer font-semibold text-gray-700 hover:text-gray-900">
                Profile & Settings
              </summary>
              <div className="mt-4 space-y-4">
                <div className="text-sm text-gray-600">
                  <p><strong>Name:</strong> {profile.name}</p>
                  <p><strong>Major:</strong> {profile.major}</p>
                  <p><strong>Target Roles:</strong> {profile.targetRoles.join(', ')}</p>
                  <p><strong>Skill Level:</strong> {profile.skillLevel}</p>
                </div>
                <div className="flex gap-3">
                  <Button variant="ghost" onClick={handleReset} className="text-sm">
                    Reset Profile
                  </Button>
                </div>
              </div>
            </details>
          </div>
        </div>
      </div>
    </FeatureErrorBoundary>
  );
};
