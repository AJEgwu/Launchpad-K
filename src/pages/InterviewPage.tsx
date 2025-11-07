import React from 'react';
import { InterviewStudio } from '../components/interview';
import { FeatureErrorBoundary } from '../components/shared/ErrorBoundary';

export const InterviewPage: React.FC = () => {
  return (
    <FeatureErrorBoundary featureName="Interview Studio">
      <div className="min-h-screen bg-[#FFF8F0]">
        <InterviewStudio />
      </div>
    </FeatureErrorBoundary>
  );
};
