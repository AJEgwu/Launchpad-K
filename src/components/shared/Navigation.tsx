import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useUserStore } from '../../stores/userStore';
import { 
  Home,
  Map, 
  MessageSquare, 
  Briefcase, 
  Mic, 
  User, 
  BarChart3,
  Menu,
  X,
  LogOut,
  Settings
} from 'lucide-react';
import { Button } from './Button';

interface NavLinkItem {
  path: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const Navigation: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const profile = useUserStore((state) => state.profile);
  const clearProfile = useUserStore((state) => state.clearProfile);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks: NavLinkItem[] = [
    { path: '/dashboard', label: 'Dashboard', icon: Home },
    { path: '/roadmap', label: 'Roadmap', icon: Map },
    { path: '/copilot', label: 'Copilot', icon: MessageSquare },
    { path: '/opportunities', label: 'Opportunities', icon: Briefcase },
    { path: '/interview', label: 'Interview', icon: Mic },
    { path: '/portfolio', label: 'Portfolio', icon: User },
    { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  ];

  const handleLogout = () => {
    if (confirm('Are you sure you want to clear all your data and start over?')) {
      clearProfile();
      navigate('/');
    }
  };

  const isActive = (path: string) => location.pathname === path;

  if (!profile) {
    return null;
  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50" aria-label="Main navigation">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center gap-2" aria-label="LaunchPad home">
            <span className="text-2xl" role="img" aria-label="Rocket">🚀</span>
            <span className="text-xl font-bold text-gray-900">LaunchPad</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1" role="navigation" aria-label="Primary navigation">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`
                    flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium
                    transition-colors duration-200
                    ${isActive(link.path)
                      ? 'bg-[#D32F2F] text-white'
                      : 'text-gray-900 hover:bg-gray-100'
                    }
                  `}
                  aria-current={isActive(link.path) ? 'page' : undefined}
                  aria-label={`${link.label}${isActive(link.path) ? ' - current page' : ''}`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* User Menu */}
          <div className="hidden md:flex items-center gap-3" role="navigation" aria-label="User menu">
            <span className="text-sm text-gray-600" aria-label={`Logged in as ${profile.name}`}>
              {profile.name}
            </span>
            <Link
              to="/edit-profile"
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Edit your profile settings"
            >
              <Settings className="w-4 h-4 text-gray-600" aria-hidden="true" />
            </Link>
            <Button
              variant="ghost"
              onClick={handleLogout}
              className="flex items-center gap-2"
              aria-label="Clear all data and logout"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div id="mobile-menu" className="md:hidden py-4 border-t" role="navigation" aria-label="Mobile navigation menu">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`
                      flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium
                      transition-colors duration-200
                      ${isActive(link.path)
                        ? 'bg-[#D32F2F] text-white'
                        : 'text-gray-900 hover:bg-gray-100'
                      }
                    `}
                    aria-current={isActive(link.path) ? 'page' : undefined}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
              <Link
                to="/edit-profile"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-gray-900 hover:bg-gray-100"
                aria-label="Edit your profile"
              >
                <Settings className="w-5 h-5" aria-hidden="true" />
                <span>Edit Profile</span>
              </Link>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  handleLogout();
                }}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-gray-900 hover:bg-gray-100 text-left"
                aria-label="Clear all data and logout"
              >
                <LogOut className="w-5 h-5" aria-hidden="true" />
                <span>Clear Data & Logout</span>
              </button>
            </nav>
          </div>
        )}
      </div>
    </nav>
  );
};
