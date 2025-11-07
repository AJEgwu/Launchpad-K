import React from 'react';
import { Card } from '../shared/Card';
import type { Resource } from '../../types';

export interface ResourceListProps {
  resources: Resource[];
}

const resourceTypeIcons: Record<string, string> = {
  course: '📚',
  article: '📄',
  video: '🎥',
  book: '📖',
  certification: '🏆',
  tutorial: '💡',
  practice: '⚡',
  interactive: '🎮',
  documentation: '📋',
  bootcamp: '🚀',
  program: '🎓',
  workshop: '🔧',
  library: '📦',
  tool: '🛠️',
  organization: '🏢',
};

const sponsorNames: Record<string, string> = {
  fidelity: 'Fidelity',
  toyota: 'Toyota',
  verizon: 'Verizon',
  mcdonalds: "McDonald's",
  pepsico: 'PepsiCo',
  'american-airlines': 'American Airlines',
};

export const ResourceList: React.FC<ResourceListProps> = ({ resources }) => {
  if (resources.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      {resources.map((resource, index) => (
        <ResourceCard key={index} resource={resource} />
      ))}
    </div>
  );
};

interface ResourceCardProps {
  resource: Resource;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ resource }) => {
  const icon = resourceTypeIcons[resource.type] || '📌';
  const hasSponsor = resource.sponsorTag !== null;
  const sponsorName = resource.sponsorTag ? sponsorNames[resource.sponsorTag] : null;

  return (
    <Card variant="outlined" padding="sm" className="hover:shadow-md transition-shadow">
      <a
        href={resource.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block group"
        aria-label={`Open ${resource.title} in new tab`}
      >
        <div className="flex items-start gap-3">
          {/* Icon */}
          <span className="text-2xl flex-shrink-0" aria-hidden="true">
            {icon}
          </span>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h4 className="text-sm font-semibold text-gray-900 group-hover:text-[#F44336] transition-colors line-clamp-2">
                {resource.title}
              </h4>
              <svg
                className="w-4 h-4 text-gray-400 group-hover:text-[#F44336] flex-shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </div>

            {/* Type and Sponsor Badge */}
            <div className="flex items-center gap-2 mt-2">
              <span className="inline-block px-2 py-0.5 text-xs font-medium rounded bg-gray-100 text-gray-600 capitalize">
                {resource.type}
              </span>
              {hasSponsor && sponsorName && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded bg-amber-100 text-amber-800 border border-amber-300">
                  <svg
                    className="w-3 h-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span>Sponsored by {sponsorName}</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </a>
    </Card>
  );
};
