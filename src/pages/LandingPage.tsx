import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/shared/Button';
import { useUserStore } from '../stores/userStore';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const profile = useUserStore((state) => state.profile);

  const handleGetStarted = () => {
    if (profile) {
      navigate('/dashboard');
    } else {
      navigate('/onboarding');
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      <a href="#main-content" className="skip-to-main">
        Skip to main content
      </a>
      {/* Hero Section */}
      <main id="main-content" role="main">
        <section className="max-w-6xl mx-auto px-4 py-16" aria-labelledby="hero-heading">
          <div className="text-center mb-16">
            <h1 id="hero-heading" className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Launch your tech journey 🚀
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Get a personalized roadmap to your dream tech career. Build skills, find opportunities, 
              and prepare for interviews—all in one place.
            </p>
            <Button 
              variant="primary" 
              onClick={handleGetStarted} 
              className="text-lg px-8 py-4"
              aria-label={profile ? 'View your personalized roadmap' : 'Get started with LaunchPad'}
            >
              {profile ? 'View My Roadmap' : 'Get Started'}
            </Button>
          </div>

          {/* Feature Cards */}
          <section aria-labelledby="features-heading">
            <h2 id="features-heading" className="sr-only">Key Features</h2>
            <div className="grid md:grid-cols-3 gap-8 mt-16">
              <article className="bg-white rounded-xl shadow-md p-6 border-2 border-transparent hover:border-[#F44336] transition-all">
                <div className="text-4xl mb-4" role="img" aria-label="Map icon">🗺️</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Your Roadmap</h3>
                <p className="text-gray-600">
                  Get a personalized, semester-by-semester plan tailored to your goals and constraints.
                </p>
              </article>

              <article className="bg-white rounded-xl shadow-md p-6 border-2 border-transparent hover:border-[#F44336] transition-all">
                <div className="text-4xl mb-4" role="img" aria-label="Target icon">🎯</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Skill Milestones</h3>
                <p className="text-gray-600">
                  Track your progress with clear milestones, learning resources, and project ideas.
                </p>
              </article>

              <article 
                className="bg-white rounded-xl shadow-md p-6 border-2 border-transparent hover:border-[#D32F2F] transition-all cursor-pointer"
                onClick={() => profile && navigate('/opportunities')}
                onKeyDown={(e) => {
                  if ((e.key === 'Enter' || e.key === ' ') && profile) {
                    e.preventDefault();
                    navigate('/opportunities');
                  }
                }}
                tabIndex={profile ? 0 : -1}
                role="button"
                aria-label="View opportunities - Discover internships and jobs that match your skills"
              >
                <div className="text-4xl mb-4" role="img" aria-label="Briefcase icon">💼</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Opportunities Nearby</h3>
                <p className="text-gray-600">
                  Discover internships and jobs that match your skills, with clear fit scores.
                </p>
              </article>
            </div>
          </section>

          {/* Additional Features */}
          <section className="mt-16 text-center" aria-labelledby="additional-features-heading">
            <h2 id="additional-features-heading" className="text-3xl font-bold text-gray-900 mb-8">Everything you need to succeed</h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <article className="bg-white rounded-lg p-6 text-left">
                <div className="text-2xl mb-2" role="img" aria-label="Chat icon">💬</div>
                <h3 className="font-semibold text-gray-900 mb-1">Career Copilot</h3>
                <p className="text-sm text-gray-600">AI-powered guidance for your career questions</p>
              </article>
              <article className="bg-white rounded-lg p-6 text-left">
                <div className="text-2xl mb-2" role="img" aria-label="Microphone icon">🎤</div>
                <h3 className="font-semibold text-gray-900 mb-1">Interview Studio</h3>
                <p className="text-sm text-gray-600">Practice interviews and get instant feedback</p>
              </article>
              <article className="bg-white rounded-lg p-6 text-left">
                <div className="text-2xl mb-2" role="img" aria-label="Chart icon">📊</div>
                <h3 className="font-semibold text-gray-900 mb-1">Portfolio Builder</h3>
                <p className="text-sm text-gray-600">Showcase your skills and projects</p>
              </article>
              <article className="bg-white rounded-lg p-6 text-left">
                <div className="text-2xl mb-2" role="img" aria-label="Lock icon">🔒</div>
                <h3 className="font-semibold text-gray-900 mb-1">100% Private</h3>
                <p className="text-sm text-gray-600">All your data stays on your device</p>
              </article>
            </div>
          </section>

          {/* Disclaimer */}
          <aside className="mt-16 max-w-4xl mx-auto" aria-labelledby="disclaimer-heading">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6" role="note">
              <h3 id="disclaimer-heading" className="text-lg font-semibold text-blue-900 mb-2">
                Important Notice
              </h3>
              <p className="text-sm text-blue-800 leading-relaxed">
                LaunchPad provides personalized career guidance and recommendations based on your profile and goals. 
                All suggestions, including role recommendations, learning resources, and opportunity matches, are 
                intended as guidance to help you explore career paths. They are not guarantees of employment, 
                admission to programs, or career success. Your actual career journey will depend on many factors 
                including your effort, circumstances, and opportunities available to you.
              </p>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
};
