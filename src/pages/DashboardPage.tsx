import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../stores/userStore';
import { useRoadmapStore } from '../stores/roadmapStore';
import { Button, Card } from '../components/shared';
import { 
  Map, 
  MessageSquare, 
  Briefcase, 
  Mic, 
  User, 
  BarChart3,
  Rocket,
  Target,
  CheckCircle2
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const profile = useUserStore((state) => state.profile);
  const roadmap = useRoadmapStore((state) => state.roadmap);

  // Calculate progress
  const totalMilestones = roadmap?.tracks.flatMap(t => 
    t.phases.flatMap(p => p.milestones)
  ).length || 0;
  
  const completedMilestones = roadmap?.tracks.flatMap(t => 
    t.phases.flatMap(p => p.milestones)
  ).filter(m => m.status === 'completed').length || 0;

  const progressPercentage = totalMilestones > 0 
    ? Math.round((completedMilestones / totalMilestones) * 100) 
    : 0;

  const quickActions = [
    {
      icon: Map,
      title: 'My Roadmap',
      description: 'View and track your career milestones',
      color: 'bg-blue-500',
      path: '/roadmap',
    },
    {
      icon: MessageSquare,
      title: 'Career Copilot',
      description: 'Get AI-powered career guidance',
      color: 'bg-purple-500',
      path: '/copilot',
    },
    {
      icon: Briefcase,
      title: 'Opportunities',
      description: 'Find matching internships and jobs',
      color: 'bg-green-500',
      path: '/opportunities',
    },
    {
      icon: Mic,
      title: 'Interview Studio',
      description: 'Practice interviews and get feedback',
      color: 'bg-orange-500',
      path: '/interview',
    },
    {
      icon: User,
      title: 'My Portfolio',
      description: 'Showcase your skills and projects',
      color: 'bg-pink-500',
      path: '/portfolio',
    },
    {
      icon: BarChart3,
      title: 'Analytics',
      description: 'View insights and trends',
      color: 'bg-indigo-500',
      path: '/analytics',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome back, {profile?.name || 'Student'}! 👋
          </h1>
          <p className="text-lg text-gray-600">
            Ready to continue your tech journey?
          </p>
        </div>

        {/* Progress Overview */}
        {roadmap && (
          <Card className="mb-8 bg-gradient-to-r from-[#F44336] to-[#F06263] text-white">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Rocket className="w-6 h-6" />
                  <h2 className="text-2xl font-semibold">Your Progress</h2>
                </div>
                <p className="text-white/90 mb-4">
                  {completedMilestones} of {totalMilestones} milestones completed
                </p>
                <div className="w-full bg-white/20 rounded-full h-3 mb-2">
                  <div 
                    className="bg-white rounded-full h-3 transition-all duration-500"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
                <p className="text-sm text-white/80">{progressPercentage}% complete</p>
              </div>
              <div className="hidden md:block">
                <div className="text-6xl font-bold opacity-20">
                  {progressPercentage}%
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-l-4 border-[#F44336]">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-red-100 rounded-lg">
                <Target className="w-6 h-6 text-[#F44336]" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Target Roles</p>
                <p className="text-2xl font-bold text-gray-900">
                  {profile?.targetRoles?.length || 0}
                </p>
              </div>
            </div>
          </Card>

          <Card className="border-l-4 border-green-500">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-100 rounded-lg">
                <CheckCircle2 className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Skills Acquired</p>
                <p className="text-2xl font-bold text-gray-900">
                  {profile?.completedSkills?.length || 0}
                </p>
              </div>
            </div>
          </Card>

          <Card className="border-l-4 border-blue-500">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Map className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Milestones</p>
                <p className="text-2xl font-bold text-gray-900">
                  {completedMilestones}/{totalMilestones}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Card
                  key={action.path}
                  className="cursor-pointer hover:shadow-xl transition-all duration-200 hover:-translate-y-1"
                  onClick={() => navigate(action.path)}
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-3 ${action.color} rounded-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {action.title}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {action.description}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Getting Started Tip */}
        {!roadmap && (
          <Card className="mt-8 bg-blue-50 border-2 border-blue-200">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-blue-500 rounded-lg">
                <Rocket className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  Ready to get started?
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  Generate your personalized career roadmap to begin your journey.
                </p>
                <Button 
                  variant="primary" 
                  onClick={() => navigate('/roadmap')}
                >
                  Generate My Roadmap
                </Button>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};
