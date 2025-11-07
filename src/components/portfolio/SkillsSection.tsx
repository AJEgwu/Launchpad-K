import React from 'react';

export interface SkillWithProficiency {
  name: string;
  proficiency: 'beginner' | 'intermediate' | 'advanced';
  source: string; // e.g., "Completed in Phase 1"
}

export interface SkillsSectionProps {
  skills: SkillWithProficiency[];
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills }) => {
  const getProficiencyColor = (proficiency: string): string => {
    switch (proficiency) {
      case 'advanced':
        return 'bg-[#4CAF50] text-white';
      case 'intermediate':
        return 'bg-[#FFB74D] text-white';
      case 'beginner':
        return 'bg-[#1565C0] text-white';
      default:
        return 'bg-gray-300 text-gray-700';
    }
  };

  const getProficiencyLabel = (proficiency: string): string => {
    return proficiency.charAt(0).toUpperCase() + proficiency.slice(1);
  };

  if (skills.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>No skills completed yet. Start working on your roadmap milestones!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-900">Skills</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {skills.map((skill, index) => (
          <div
            key={`${skill.name}-${index}`}
            className="flex items-start justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-[#1565C0] transition-colors"
          >
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">{skill.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{skill.source}</p>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ml-3 ${getProficiencyColor(
                skill.proficiency
              )}`}
            >
              {getProficiencyLabel(skill.proficiency)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
