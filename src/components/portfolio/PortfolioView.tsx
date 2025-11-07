import React, { useState } from 'react';
import { useUserStore } from '../../stores/userStore';
import { usePortfolio } from '../../hooks/usePortfolio';
import {
  exportPortfolioAsJSON,
  exportPortfolioAsText,
  copyPortfolioLink,
} from '../../utils/portfolio-export';
import { Card } from '../shared/Card';
import { Button } from '../shared/Button';
import { ReadinessScore } from './ReadinessScore';
import { SkillsSection } from './SkillsSection';
import { ProjectsSection } from './ProjectsSection';

export const PortfolioView: React.FC = () => {
  const profile = useUserStore((state) => state.profile);
  const { portfolioData, lastUpdate, isReady } = usePortfolio();
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  const handleExportJSON = () => {
    if (!profile) return;
    exportPortfolioAsJSON(profile, portfolioData);
    setShowExportMenu(false);
  };

  const handleExportText = () => {
    if (!profile) return;
    exportPortfolioAsText(profile, portfolioData);
    setShowExportMenu(false);
  };

  const handleCopyLink = async () => {
    const success = await copyPortfolioLink();
    if (success) {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  if (!isReady || !profile) {
    return (
      <div className="min-h-screen bg-[#FFF8F0] flex items-center justify-center p-6">
        <Card className="max-w-md text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">No Profile Found</h2>
          <p className="text-gray-600 mb-6">
            Complete your onboarding to create your portfolio.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF8F0] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <Card variant="elevated" className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{profile.name}</h1>
          <p className="text-lg text-gray-600 mb-4">
            {profile.major} • {profile.location}
          </p>
          <p className="text-sm text-gray-500 mb-2">
            Graduating: {new Date(profile.graduationDate).toLocaleDateString()}
          </p>
          <p className="text-xs text-gray-400 mb-6">
            Last updated: {new Date(lastUpdate).toLocaleString()}
          </p>
          
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {profile.targetRoles.map((role) => (
              <span
                key={role}
                className="px-4 py-2 bg-[#1565C0] text-white rounded-full text-sm font-medium"
              >
                {role}
              </span>
            ))}
          </div>

          <div className="flex justify-center gap-4 relative">
            <div className="relative">
              <Button
                variant="primary"
                onClick={() => setShowExportMenu(!showExportMenu)}
                aria-haspopup="true"
                aria-expanded={showExportMenu}
              >
                Export Portfolio
              </Button>
              
              {showExportMenu && (
                <div
                  className="absolute top-full mt-2 left-0 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-10 min-w-[200px]"
                  role="menu"
                >
                  <button
                    className="w-full px-4 py-2 text-left hover:bg-gray-100 transition-colors"
                    onClick={handleExportJSON}
                    role="menuitem"
                  >
                    Export as JSON
                  </button>
                  <button
                    className="w-full px-4 py-2 text-left hover:bg-gray-100 transition-colors"
                    onClick={handleExportText}
                    role="menuitem"
                  >
                    Export as Text
                  </button>
                </div>
              )}
            </div>
            
            <Button
              variant="secondary"
              onClick={handleCopyLink}
              aria-label={copySuccess ? 'Link copied!' : 'Copy portfolio link'}
            >
              {copySuccess ? (
                <span className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Link Copied!
                </span>
              ) : (
                'Copy Link'
              )}
            </Button>
          </div>
        </Card>

        {/* Readiness Scores */}
        {portfolioData.roleReadiness.length > 0 && (
          <Card>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Role Readiness</h2>
            <div className="space-y-4">
              {portfolioData.roleReadiness.map((readiness) => (
                <ReadinessScore
                  key={readiness.role}
                  role={readiness.role}
                  score={readiness.score}
                  completedMilestones={readiness.completedMilestones}
                  totalMilestones={readiness.totalMilestones}
                />
              ))}
            </div>
          </Card>
        )}

        {/* Interview Performance */}
        {Object.keys(portfolioData.interviewScores).length > 0 && (
          <Card>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Interview Performance</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(portfolioData.interviewScores).map(([role, score]) => (
                <div
                  key={role}
                  className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200"
                >
                  <span className="font-semibold text-gray-900">{role}</span>
                  <span className="text-2xl font-bold text-[#1565C0]">{Math.round(score)}</span>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Skills Section */}
        <Card>
          <SkillsSection skills={portfolioData.skills} />
        </Card>

        {/* Projects Section */}
        <Card>
          <ProjectsSection projects={portfolioData.projects} />
        </Card>
      </div>
    </div>
  );
};
