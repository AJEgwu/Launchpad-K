import type { EngagementMetrics } from '../../services/analytics.service';
import { Users, Target, MessageSquare, Briefcase, Eye, Send } from 'lucide-react';

interface EngagementStatsProps {
  metrics: EngagementMetrics;
}

export function EngagementStats({ metrics }: EngagementStatsProps) {
  const stats = [
    {
      label: 'Avg Sessions per Student',
      value: metrics.averageSessionsPerStudent.toFixed(1),
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      label: 'Avg Milestones Completed',
      value: metrics.averageMilestonesCompleted.toFixed(1),
      icon: Target,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      label: 'Chat Interactions',
      value: metrics.chatInteractions.toLocaleString(),
      icon: MessageSquare,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      label: 'Interview Sessions',
      value: metrics.interviewSessionsCompleted.toLocaleString(),
      icon: Briefcase,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
    {
      label: 'Portfolio Views',
      value: metrics.portfolioViews.toLocaleString(),
      icon: Eye,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100',
    },
    {
      label: 'Opportunity Applications',
      value: metrics.opportunityApplications.toLocaleString(),
      icon: Send,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-xl font-semibold mb-4">Engagement Statistics</h3>
      <p className="text-sm text-gray-600 mb-6">
        Platform usage and student activity metrics
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div 
              key={stat.label}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-3">
                <div className={`${stat.bgColor} p-3 rounded-lg`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className="flex-1">
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
