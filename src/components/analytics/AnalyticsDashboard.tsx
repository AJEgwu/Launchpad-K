import { useEffect, useState } from 'react';
import { analyticsService, type AnalyticsData } from '../../services/analytics.service';
import { RolePopularityChart } from './RolePopularityChart';
import { SkillGapSummary } from './SkillGapSummary';
import { EngagementStats } from './EngagementStats';
import { LoadingSpinner } from '../shared/LoadingSpinner';
import { BarChart3, TrendingUp } from 'lucide-react';

export function AnalyticsDashboard() {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay for better UX
    const timer = setTimeout(() => {
      const data = analyticsService.getAnalyticsData();
      setAnalyticsData(data);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner />
      </div>
    );
  }

  if (!analyticsData) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-600">No analytics data available</p>
      </div>
    );
  }

  const { summary, rolePopularity, skillGaps, engagementMetrics } = analyticsData;

  return (
    <div className="min-h-screen bg-[#FFF8F0] p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <BarChart3 className="w-8 h-8 text-[#F44336]" />
            <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
          </div>
          <p className="text-gray-600">
            Insights and metrics across the LaunchPad platform
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Last updated: {new Date(summary.lastUpdated).toLocaleDateString()}
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Total Students</p>
              <TrendingUp className="w-4 h-4 text-green-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{summary.totalStudents}</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Active Students</p>
              <TrendingUp className="w-4 h-4 text-green-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{summary.activeStudents}</p>
            <p className="text-xs text-gray-500 mt-1">
              {Math.round((summary.activeStudents / summary.totalStudents) * 100)}% of total
            </p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Completed Roadmaps</p>
              <TrendingUp className="w-4 h-4 text-green-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{summary.completedRoadmaps}</p>
            <p className="text-xs text-gray-500 mt-1">
              {Math.round((summary.completedRoadmaps / summary.totalStudents) * 100)}% completion rate
            </p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Avg Completion</p>
              <TrendingUp className="w-4 h-4 text-blue-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{summary.averageCompletionRate}%</p>
            <p className="text-xs text-gray-500 mt-1">Across all roadmaps</p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Role Popularity Chart */}
          <div className="lg:col-span-2">
            <RolePopularityChart data={rolePopularity} />
          </div>

          {/* Skill Gaps */}
          <div>
            <SkillGapSummary skillGaps={skillGaps} limit={8} />
          </div>

          {/* Engagement Stats */}
          <div>
            <EngagementStats metrics={engagementMetrics} />
          </div>
        </div>

        {/* Footer Note */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> This dashboard displays aggregated, anonymized data from simulated student profiles 
            for demonstration purposes. All data is stored locally in your browser.
          </p>
        </div>
      </div>
    </div>
  );
}
