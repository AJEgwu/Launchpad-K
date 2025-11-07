import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../../stores/userStore';
import { QuestionStep } from './QuestionStep';
import { ProgressIndicator } from '../shared/ProgressIndicator';
import type { ProgressStep } from '../shared/ProgressIndicator';
import { Button } from '../shared/Button';
import type { StudentProfile, Constraint } from '../../types';
import skillsCatalog from '../../data/skills-catalog.json';

interface FormData {
  name: string;
  major: string;
  interests: string[];
  skillLevel: 'beginner' | 'intermediate' | 'advanced' | '';
  graduationDate: string;
  location: string;
  constraints: Constraint[];
  targetRoles: string[];
}

const INITIAL_FORM_DATA: FormData = {
  name: '',
  major: '',
  interests: [],
  skillLevel: '',
  graduationDate: '',
  location: '',
  constraints: [],
  targetRoles: [],
};

const PROGRESS_STEPS: ProgressStep[] = [
  { id: 'basics', label: 'Basics' },
  { id: 'interests', label: 'Interests' },
  { id: 'goals', label: 'Goals' },
  { id: 'constraints', label: 'Constraints' },
  { id: 'roles', label: 'Roles' },
];

export const OnboardingFlow: React.FC = () => {
  const navigate = useNavigate();
  const setProfile = useUserStore((state) => state.setProfile);
  
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showRoleSuggestions, setShowRoleSuggestions] = useState(false);

  const updateField = <K extends keyof FormData>(field: K, value: FormData[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 0: // Basics
        if (!formData.name.trim()) {
          newErrors.name = 'Please enter your name';
        }
        if (!formData.major.trim()) {
          newErrors.major = 'Please enter your major or area of study';
        }
        break;

      case 1: // Interests
        if (formData.interests.length === 0) {
          newErrors.interests = 'Please select at least one interest';
        }
        break;

      case 2: // Goals
        if (!formData.skillLevel) {
          newErrors.skillLevel = 'Please select your current skill level';
        }
        if (!formData.graduationDate) {
          newErrors.graduationDate = 'Please select your expected graduation date';
        }
        if (!formData.location.trim()) {
          newErrors.location = 'Please enter your location or region';
        }
        break;

      case 3: // Constraints - optional, no validation needed
        break;

      case 4: // Roles
        if (formData.targetRoles.length === 0 && !showRoleSuggestions) {
          newErrors.targetRoles = 'Please select at least one role or choose "I am not sure"';
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < PROGRESS_STEPS.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        handleComplete();
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setShowRoleSuggestions(false);
    }
  };

  const handleComplete = () => {
    const profile: StudentProfile = {
      id: crypto.randomUUID(),
      name: formData.name,
      major: formData.major,
      interests: formData.interests,
      skillLevel: formData.skillLevel as 'beginner' | 'intermediate' | 'advanced',
      graduationDate: formData.graduationDate,
      location: formData.location,
      constraints: formData.constraints,
      targetRoles: formData.targetRoles,
      completedSkills: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setProfile(profile);
    navigate('/dashboard');
  };

  const handleNotSure = () => {
    setShowRoleSuggestions(true);
    setErrors({});
  };

  const getSuggestedRoles = (): Array<{ value: string; label: string; description: string; reason: string }> => {
    const suggestions: Array<{ value: string; label: string; description: string; reason: string }> = [];
    const roles = skillsCatalog.roles;

    // Simple matching logic based on interests and major
    const interestKeywords = formData.interests.join(' ').toLowerCase();
    const majorKeywords = formData.major.toLowerCase();

    // Software Engineer
    if (
      interestKeywords.includes('coding') ||
      interestKeywords.includes('programming') ||
      interestKeywords.includes('software') ||
      majorKeywords.includes('computer') ||
      majorKeywords.includes('software') ||
      majorKeywords.includes('engineering')
    ) {
      suggestions.push({
        value: 'SWE',
        label: roles.SWE.name,
        description: roles.SWE.description,
        reason: 'Based on your interest in coding and technical problem-solving',
      });
    }

    // Data roles
    if (
      interestKeywords.includes('data') ||
      interestKeywords.includes('analytics') ||
      interestKeywords.includes('statistics') ||
      majorKeywords.includes('data') ||
      majorKeywords.includes('statistics') ||
      majorKeywords.includes('math')
    ) {
      suggestions.push({
        value: 'Data',
        label: roles.Data.name,
        description: roles.Data.description,
        reason: 'Based on your interest in data and analytical thinking',
      });
    }

    // Cybersecurity
    if (
      interestKeywords.includes('security') ||
      interestKeywords.includes('cyber') ||
      interestKeywords.includes('hacking') ||
      majorKeywords.includes('security') ||
      majorKeywords.includes('cyber')
    ) {
      suggestions.push({
        value: 'Cyber',
        label: roles.Cyber.name,
        description: roles.Cyber.description,
        reason: 'Based on your interest in security and protecting systems',
      });
    }

    // Product Manager
    if (
      interestKeywords.includes('product') ||
      interestKeywords.includes('business') ||
      interestKeywords.includes('strategy') ||
      interestKeywords.includes('management') ||
      majorKeywords.includes('business') ||
      majorKeywords.includes('management')
    ) {
      suggestions.push({
        value: 'PM',
        label: roles.PM.name,
        description: roles.PM.description,
        reason: 'Based on your interest in product strategy and leadership',
      });
    }

    // UX Designer
    if (
      interestKeywords.includes('design') ||
      interestKeywords.includes('creative') ||
      interestKeywords.includes('user') ||
      interestKeywords.includes('art') ||
      majorKeywords.includes('design') ||
      majorKeywords.includes('art')
    ) {
      suggestions.push({
        value: 'UX',
        label: roles.UX.name,
        description: roles.UX.description,
        reason: 'Based on your interest in design and user experience',
      });
    }

    // If no matches, suggest all roles
    if (suggestions.length === 0) {
      return Object.entries(roles).map(([key, role]) => ({
        value: key,
        label: role.name,
        description: role.description,
        reason: 'Explore this career path',
      }));
    }

    return suggestions;
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0: // Basics
        return (
          <div className="space-y-6">
            <QuestionStep
              question="What's your name?"
              type="text"
              value={formData.name}
              onChange={(value) => updateField('name', value as string)}
              error={errors.name}
              placeholder="Enter your full name"
            />
            <QuestionStep
              question="What's your major or area of study?"
              type="text"
              value={formData.major}
              onChange={(value) => updateField('major', value as string)}
              error={errors.major}
              placeholder="e.g., Computer Science, Business, Undecided"
            />
          </div>
        );

      case 1: // Interests
        return (
          <QuestionStep
            question="What are you interested in?"
            description="Select all that apply"
            type="multiselect"
            options={[
              { value: 'coding', label: 'Coding & Programming', description: 'Building software and applications' },
              { value: 'data', label: 'Data & Analytics', description: 'Working with data to find insights' },
              { value: 'design', label: 'Design & Creativity', description: 'Creating visual and user experiences' },
              { value: 'business', label: 'Business & Strategy', description: 'Product management and business decisions' },
              { value: 'security', label: 'Security & Privacy', description: 'Protecting systems and data' },
              { value: 'hardware', label: 'Hardware & Systems', description: 'Physical computing and infrastructure' },
              { value: 'ai', label: 'AI & Machine Learning', description: 'Artificial intelligence and automation' },
            ]}
            value={formData.interests}
            onChange={(value) => updateField('interests', value as string[])}
            error={errors.interests}
          />
        );

      case 2: // Goals
        return (
          <div className="space-y-6">
            <QuestionStep
              question="What's your current skill level?"
              type="select"
              options={[
                { value: 'beginner', label: 'Beginner - Just starting out' },
                { value: 'intermediate', label: 'Intermediate - Some experience' },
                { value: 'advanced', label: 'Advanced - Significant experience' },
              ]}
              value={formData.skillLevel}
              onChange={(value) => updateField('skillLevel', value as FormData['skillLevel'])}
              error={errors.skillLevel}
            />
            <QuestionStep
              question="When do you expect to graduate?"
              type="date"
              value={formData.graduationDate}
              onChange={(value) => updateField('graduationDate', value as string)}
              error={errors.graduationDate}
            />
            <QuestionStep
              question="What's your location or region?"
              description="This helps us suggest relevant opportunities"
              type="text"
              value={formData.location}
              onChange={(value) => updateField('location', value as string)}
              error={errors.location}
              placeholder="e.g., Atlanta, GA or Remote"
            />
          </div>
        );

      case 3: // Constraints
        return (
          <QuestionStep
            question="Do you have any constraints we should know about?"
            description="Select all that apply (optional)"
            type="multiselect"
            options={[
              { value: 'time', label: 'Limited Time', description: 'Balancing school, work, or other commitments' },
              { value: 'money', label: 'Budget Constraints', description: 'Need free or low-cost resources' },
              { value: 'workload', label: 'Heavy Course Load', description: 'Managing demanding academic schedule' },
              { value: 'access', label: 'Limited Access', description: 'Limited access to technology or internet' },
            ]}
            value={formData.constraints.map((c) => c.type)}
            onChange={(value) => {
              const types = value as Array<'time' | 'money' | 'workload' | 'access'>;
              const constraints: Constraint[] = types.map((type) => ({
                type,
                description: '',
              }));
              updateField('constraints', constraints);
            }}
            required={false}
          />
        );

      case 4: // Roles
        if (showRoleSuggestions) {
          const suggestions = getSuggestedRoles();
          return (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                  Based on your profile, we suggest these roles:
                </h2>
                <p className="text-gray-600 mb-4">Select one or more that interest you</p>
              </div>
              
              <div className="space-y-3">
                {suggestions.map((suggestion) => {
                  const isSelected = formData.targetRoles.includes(suggestion.value);
                  return (
                    <button
                      key={suggestion.value}
                      type="button"
                      onClick={() => {
                        if (isSelected) {
                          updateField(
                            'targetRoles',
                            formData.targetRoles.filter((r) => r !== suggestion.value)
                          );
                        } else {
                          updateField('targetRoles', [...formData.targetRoles, suggestion.value]);
                        }
                      }}
                      className={`
                        w-full text-left px-6 py-4 rounded-lg border-2 transition-all
                        focus:outline-none focus:ring-2 focus:ring-[#F44336] focus:ring-offset-2
                        ${
                          isSelected
                            ? 'border-[#D32F2F] bg-[#D32F2F] bg-opacity-5'
                            : 'border-gray-300 hover:border-[#D32F2F]'
                        }
                      `}
                      aria-pressed={isSelected}
                      aria-label={`${suggestion.label} - ${suggestion.description}. ${isSelected ? 'Selected' : 'Not selected'}`}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`
                            flex-shrink-0 w-6 h-6 rounded border-2 mt-1 transition-colors
                            ${
                              isSelected
                                ? 'bg-[#D32F2F] border-[#D32F2F]'
                                : 'bg-white border-gray-300'
                            }
                          `}
                        >
                          {isSelected && (
                            <svg
                              className="w-full h-full text-white"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={3}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-lg text-gray-900">{suggestion.label}</div>
                          <div className="text-sm text-gray-600 mt-1">{suggestion.description}</div>
                          <div className="text-sm text-[#C62828] mt-2 italic font-medium">{suggestion.reason}</div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <Button
                variant="ghost"
                onClick={() => setShowRoleSuggestions(false)}
                className="w-full"
              >
                Back to role selection
              </Button>
            </div>
          );
        }

        return (
          <div className="space-y-6">
            <QuestionStep
              question="What roles are you interested in?"
              description="Select all that apply"
              type="multiselect"
              options={Object.entries(skillsCatalog.roles).map(([key, role]) => ({
                value: key,
                label: role.name,
                description: role.description,
              }))}
              value={formData.targetRoles}
              onChange={(value) => updateField('targetRoles', value as string[])}
              error={errors.targetRoles}
            />

            <div className="text-center">
              <Button variant="ghost" onClick={handleNotSure}>
                I'm not sure - Help me decide
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0] py-8 px-4">
      <a href="#onboarding-form" className="skip-to-main">
        Skip to onboarding form
      </a>
      <main id="main-content" role="main">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <header className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome to LaunchPad 🚀</h1>
            <p className="text-lg text-gray-600">
              Let's build your personalized career roadmap in just a few minutes
            </p>
          </header>

          {/* Disclaimer - shown on first step */}
          {currentStep === 0 && (
            <aside className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6" role="note" aria-label="Important information about recommendations">
              <p className="text-sm text-blue-800 leading-relaxed">
                <strong>Note:</strong> The recommendations you'll receive are suggestions to help guide your career exploration. 
                They are not guarantees of employment or success. Your journey is unique and will depend on your effort and circumstances.
              </p>
            </aside>
          )}

          {/* Progress Indicator */}
          <nav aria-label="Onboarding progress" className="mb-12">
            <ProgressIndicator steps={PROGRESS_STEPS} currentStep={currentStep} />
          </nav>

          {/* Form Content */}
          <section id="onboarding-form" className="bg-white rounded-2xl shadow-lg p-8 mb-6" aria-labelledby="current-step-heading">
            <h2 id="current-step-heading" className="sr-only">
              Step {currentStep + 1} of {PROGRESS_STEPS.length}: {PROGRESS_STEPS[currentStep].label}
            </h2>
            {renderStep()}
          </section>

          {/* Navigation Buttons */}
          <nav aria-label="Form navigation" className="flex justify-between gap-4">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={currentStep === 0}
              className="min-w-[120px]"
              aria-label={currentStep === 0 ? 'Back button disabled - first step' : 'Go back to previous step'}
            >
              Back
            </Button>
            <Button
              variant="primary"
              onClick={handleNext}
              className="min-w-[120px]"
              aria-label={currentStep === PROGRESS_STEPS.length - 1 ? 'Complete onboarding' : 'Continue to next step'}
            >
              {currentStep === PROGRESS_STEPS.length - 1 ? 'Complete' : 'Next'}
            </Button>
          </nav>
        </div>
      </main>
    </div>
  );
};
