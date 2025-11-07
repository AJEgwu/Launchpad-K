import React from 'react';

interface SkeletonProps {
  className?: string;
}

/**
 * Basic skeleton loading component for shimmer effect
 */
export const Skeleton: React.FC<SkeletonProps> = ({ className = '' }) => {
  return (
    <div
      className={`animate-pulse bg-gray-200 rounded ${className}`}
      role="status"
      aria-label="Loading"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
};

/**
 * Skeleton loader for milestone cards
 */
export const MilestoneCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-4">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <Skeleton className="h-6 w-3/4 mb-2" />
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-5/6" />
        </div>
        <Skeleton className="h-6 w-6 rounded-full ml-4" />
      </div>
      
      <div className="mb-4">
        <Skeleton className="h-4 w-24 mb-2" />
        <div className="flex flex-wrap gap-2">
          <Skeleton className="h-6 w-20" />
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-6 w-16" />
        </div>
      </div>
      
      <div className="mb-4">
        <Skeleton className="h-4 w-24 mb-2" />
        <Skeleton className="h-4 w-full mb-1" />
        <Skeleton className="h-4 w-4/5" />
      </div>
      
      <div>
        <Skeleton className="h-4 w-32 mb-2" />
        <Skeleton className="h-4 w-full mb-1" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    </div>
  );
};

/**
 * Skeleton loader for roadmap view
 */
export const RoadmapSkeleton: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="mb-8">
        <Skeleton className="h-10 w-64 mb-4" />
        <Skeleton className="h-6 w-96" />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div>
          <Skeleton className="h-8 w-48 mb-4" />
          <MilestoneCardSkeleton />
          <MilestoneCardSkeleton />
        </div>
        <div>
          <Skeleton className="h-8 w-48 mb-4" />
          <MilestoneCardSkeleton />
          <MilestoneCardSkeleton />
        </div>
        <div>
          <Skeleton className="h-8 w-48 mb-4" />
          <MilestoneCardSkeleton />
        </div>
      </div>
    </div>
  );
};

/**
 * Skeleton loader for opportunity cards
 */
export const OpportunityCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-4">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <Skeleton className="h-6 w-3/4 mb-2" />
          <Skeleton className="h-4 w-1/2 mb-2" />
          <Skeleton className="h-4 w-2/3" />
        </div>
        <Skeleton className="h-16 w-16 rounded-lg ml-4" />
      </div>
      
      <div className="mb-4">
        <Skeleton className="h-4 w-32 mb-2" />
        <div className="flex flex-wrap gap-2">
          <Skeleton className="h-6 w-20" />
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-6 w-20" />
        </div>
      </div>
      
      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-10 w-28" />
      </div>
    </div>
  );
};

/**
 * Skeleton loader for opportunities list
 */
export const OpportunitiesListSkeleton: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="mb-6">
        <Skeleton className="h-10 w-64 mb-4" />
        <Skeleton className="h-6 w-96" />
      </div>
      
      <OpportunityCardSkeleton />
      <OpportunityCardSkeleton />
      <OpportunityCardSkeleton />
      <OpportunityCardSkeleton />
      <OpportunityCardSkeleton />
    </div>
  );
};

/**
 * Skeleton loader for chat messages
 */
export const ChatMessageSkeleton: React.FC = () => {
  return (
    <div className="mb-4">
      <div className="flex items-start gap-3">
        <Skeleton className="h-8 w-8 rounded-full flex-shrink-0" />
        <div className="flex-1">
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-5/6 mb-2" />
          <Skeleton className="h-4 w-4/6" />
        </div>
      </div>
    </div>
  );
};

/**
 * Skeleton loader for interview questions
 */
export const InterviewQuestionSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-4">
      <Skeleton className="h-6 w-32 mb-4" />
      <Skeleton className="h-5 w-full mb-2" />
      <Skeleton className="h-5 w-4/5 mb-6" />
      <Skeleton className="h-32 w-full mb-4" />
      <Skeleton className="h-10 w-32" />
    </div>
  );
};
