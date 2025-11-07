import type { SkillGap } from '../../services/analytics.service';
import { TrendingUp, AlertCircle } from 'lucide-react';

interface SkillGapSummaryProps {
  skillGaps: SkillGap[];
  limit?: number;
}

export function SkillGapSummary({ skillGaps, limit = 10 }: SkillGapSummaryProps) {
  const topGaps = skillGaps.slice(0, limit);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center gap-2 mb-4">
        <AlertCircle className="w-5 h-5 text-orange-500" />
        <h3 className="text-xl font-semibold">Top Skill Gaps</h3>
      </div>
      <p className="text-sm text-gray-600 mb-4">
        Most common missing skills across all students
      </p>

      <div className="space-y-3">
        {topGaps.map((gap, index) => (
          <div 
            key={gap.skill}
            className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-gray-900">
                    {index + 1}. {gap.skillName}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-full border ${getPriorityColor(gap.priority)}`}>
                    {gap.priority}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <TrendingUp className="w-4 h-4" />
                  <span>{gap.missingCount} students ({gap.percentage}%)</span>
                </div>
              </div>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
              <div 
                className="bg-red-500 h-2 rounded-full transition-all"
                style={{ width: `${Math.min(gap.percentage, 100)}%` }}
              />
            </div>

            {/* Related roles */}
            <div className="flex flex-wrap gap-1">
              {gap.relatedRoles.map(role => (
                <span 
                  key={role}
                  className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {skillGaps.length > limit && (
        <p className="text-sm text-gray-500 mt-4 text-center">
          Showing top {limit} of {skillGaps.length} skill gaps
        </p>
      )}
    </div>
  );
}
