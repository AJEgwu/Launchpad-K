import React from 'react';

export interface ProjectItem {
  name: string;
  description: string;
  skills: string[];
  phase: string;
  milestoneName: string;
}

export interface ProjectsSectionProps {
  projects: ProjectItem[];
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects }) => {
  if (projects.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>No projects completed yet. Complete milestones to showcase your work!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-900">Projects</h2>
      <div className="space-y-4">
        {projects.map((project, index) => (
          <div
            key={`${project.name}-${index}`}
            className="p-6 bg-white rounded-lg border border-gray-200 hover:border-[#1565C0] transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
              <span className="px-3 py-1 bg-[#F4E1C1] text-gray-700 rounded-full text-xs font-medium whitespace-nowrap ml-3">
                {project.phase}
              </span>
            </div>
            
            <p className="text-gray-700 mb-3">{project.description}</p>
            
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
              <span>From: {project.milestoneName}</span>
            </div>
            
            {project.skills.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {project.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
