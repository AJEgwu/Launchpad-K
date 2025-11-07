import React from 'react';
import { ChatInterface } from '../components/copilot';
import { FeatureErrorBoundary } from '../components/shared/ErrorBoundary';

export const CopilotPage: React.FC = () => {
  return (
    <FeatureErrorBoundary featureName="Career Copilot">
      <div className="min-h-screen bg-[#FFF8F0] py-8">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden" style={{ height: 'calc(100vh - 4rem)' }}>
            <ChatInterface />
          </div>
        </div>
      </div>
    </FeatureErrorBoundary>
  );
};
