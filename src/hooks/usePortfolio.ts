import { useMemo, useEffect, useState } from 'react';
import { useUserStore } from '../stores/userStore';
import { useRoadmapStore } from '../stores/roadmapStore';
import { useInterviewStore } from '../stores/interviewStore';
import { aggregatePortfolioData, type PortfolioData } from '../services/portfolio.service';

/**
 * Custom hook that provides portfolio data with automatic updates
 * when roadmap milestones or interview sessions change
 */
export function usePortfolio() {
  const profile = useUserStore((state) => state.profile);
  const roadmap = useRoadmapStore((state) => state.roadmap);
  const sessions = useInterviewStore((state) => state.sessions);
  
  const [lastUpdate, setLastUpdate] = useState<string>(new Date().toISOString());

  // Aggregate portfolio data
  const portfolioData: PortfolioData = useMemo(() => {
    if (!profile) {
      return {
        skills: [],
        projects: [],
        roleReadiness: [],
        interviewScores: {},
      };
    }

    return aggregatePortfolioData(profile, roadmap, sessions);
  }, [profile, roadmap, sessions]);

  // Track when portfolio data changes
  useEffect(() => {
    setLastUpdate(new Date().toISOString());
  }, [portfolioData]);

  // Subscribe to roadmap changes
  useEffect(() => {
    if (!roadmap) return;

    // This effect will run whenever roadmap changes
    // The portfolioData will automatically recalculate due to useMemo
    console.log('Portfolio: Roadmap updated, recalculating portfolio data');
  }, [roadmap]);

  // Subscribe to interview session changes
  useEffect(() => {
    if (sessions.length === 0) return;

    // This effect will run whenever sessions change
    console.log('Portfolio: Interview sessions updated, recalculating portfolio data');
  }, [sessions]);

  return {
    portfolioData,
    lastUpdate,
    isReady: !!profile,
  };
}
