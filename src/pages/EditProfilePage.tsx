import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../stores/userStore';
import { useRoadmapStore } from '../stores/roadmapStore';
import { QuestionStep } from '../components/onboarding/QuestionStep';
import { Button, Modal, ExplanationBox } from '../components/shared';
import type { StudentProfile, Constraint } from '../types';
import { regenerateRoadmap } from '../services/roadmap.service';
import skillsCatalog from '../data/skills-catalog.json';
import { ArrowLeft, RefreshCw } from 'lucide-react';

export const EditProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const profile = useUserStore((state) => state.profile);
  const updateProfile = useUserStore((state) => state.updateProfile);
  const roadmap = useRoadmapStore((state) => state.roadmap);
  const setRoadmap = useRoadmapStore((state) => state.setRoadmap);
  const setLoading = useRoadmapStore((state) => state.setLoading);
  const setError = useRoadmapStore((state) => state.setError);

  const [formData, setFormData] = useState<Partial<StudentProfile>>({});
  const [hasChanges, setHasChanges] = useState(false);
  const [showRegenerateModal, setShowRegenerateModal] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!profile) {
      navigate('/onboarding');
      return;
    }

    // Initialize form with current profile data
    setFormData({
      name: profile.name,
      major: profile.major,
      interests: profile.interests,
      skillLevel: profile.skillLevel,
      graduationDate: profile.graduationDate,
      location: profile.location,
      constraints: profile.constraints,
      targetRoles: profile.targetRoles,
    });
  }, [profile, navigate]);

  const updateField = <K extends keyof StudentProfile>(
    field: K,
    value: StudentProfile[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setHasChanges(true);
    
    // Clear error when user starts editing
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name?.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.major?.trim()) {
      newErrors.major = 'Major or area of study is required';
    }
    if (!formData.interests || formData.interests.length === 0) {
      newErrors.interests = 'Please select at least one interest';
    }
    if (!formData.skillLevel) {
      newErrors.skillLevel = 'Skill level is required';
    }
    if (!formData.graduationDate) {
      newErrors.graduationDate = 'Graduation date is required';
    }
    if (!formData.location?.trim()) {
      newErrors.location = 'Location is required';
    }
    if (!formData.targetRoles || formData.targetRoles.length === 0) {
      newErrors.targetRoles = 'Please select at least one target role';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) {
      return;
    }

    updateProfile(formData);
    setHasChanges(false);

    // Show regenerate modal if roadmap exists
    if (roadmap) {
      setShowRegenerateModal(true);
    } else {
      navigate('/dashboard');
    }
  };

  const handleRegenerateRoadmap = async () => {
    if (!profile) return;

    setIsRegenerating(true);
    setLoading(true);
    setShowRegenerateModal(false);

    try {
      const newRoadmap = await regenerateRoadmap({
        ...profile,
        ...formData,
      } as StudentProfile);
      
      setRoadmap(newRoadmap);
      setError(null);
      navigate('/roadmap');
    } catch (error) {
      console.error('Failed to regenerate roadmap:', error);
      setError(error instanceof Error ? error.message : 'Failed to regenerate roadmap');
    } finally {
      setIsRegenerating(false);
      setLoading(false);
    }
  };

  const handleKeepCurrentRoadmap = () => {
    setShowRegenerateModal(false);
    navigate('/dashboard');
  };

  const handleCancel = () => {
    if (hasChanges) {
      const confirmLeave = window.confirm(
        'You have unsaved changes. Are you sure you want to leave?'
      );
      if (!confirmLeave) return;
    }
    navigate('/dashboard');
  };

  if (!profile) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#FFF8F0] py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={handleCancel}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
            aria-label="Back to dashboard"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Dashboard</span>
          </button>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Edit Your Profile</h1>
          <p className="text-lg text-gray-600">
            Update your information to get better recommendations
          </p>
        </div>

        {/* Explanation */}
        <ExplanationBox
          title="Why edit your profile?"
          explanation="Updating your profile helps us provide more accurate career recommendations, better opportunity matches, and a roadmap that fits your current goals and constraints."
          variant="info"
          className="mb-6"
        />

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6 space-y-8">
          {/* Basic Information */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Basic Information</h2>
            <div className="space-y-6">
              <QuestionStep
                question="What's your name?"
                type="text"
                value={formData.name || ''}
                onChange={(value) => updateField('name', value as string)}
                error={errors.name}
                placeholder="Enter your full name"
              />
              <QuestionStep
                question="What's your major or area of study?"
                type="text"
                value={formData.major || ''}
                onChange={(value) => updateField('major', value as string)}
                error={errors.major}
                placeholder="e.g., Computer Science, Business, Undecided"
              />
            </div>
          </section>

          {/* Interests */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Interests</h2>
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
              value={formData.interests || []}
              onChange={(value) => updateField('interests', value as string[])}
              error={errors.interests}
            />
          </section>

          {/* Goals & Timeline */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Goals & Timeline</h2>
            <div className="space-y-6">
              <QuestionStep
                question="What's your current skill level?"
                type="select"
                options={[
                  { value: 'beginner', label: 'Beginner - Just starting out' },
                  { value: 'intermediate', label: 'Intermediate - Some experience' },
                  { value: 'advanced', label: 'Advanced - Significant experience' },
                ]}
                value={formData.skillLevel || ''}
                onChange={(value) => updateField('skillLevel', value as StudentProfile['skillLevel'])}
                error={errors.skillLevel}
              />
              <QuestionStep
                question="When do you expect to graduate?"
                type="date"
                value={formData.graduationDate || ''}
                onChange={(value) => updateField('graduationDate', value as string)}
                error={errors.graduationDate}
              />
              <QuestionStep
                question="What's your location or region?"
                description="This helps us suggest relevant opportunities"
                type="text"
                value={formData.location || ''}
                onChange={(value) => updateField('location', value as string)}
                error={errors.location}
                placeholder="e.g., Atlanta, GA or Remote"
              />
            </div>
          </section>

          {/* Constraints */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Constraints</h2>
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
              value={formData.constraints?.map((c) => c.type) || []}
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
          </section>

          {/* Target Roles */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Target Roles</h2>
            <QuestionStep
              question="What roles are you interested in?"
              description="Select all that apply"
              type="multiselect"
              options={Object.entries(skillsCatalog.roles).map(([key, role]) => ({
                value: key,
                label: role.name,
                description: role.description,
              }))}
              value={formData.targetRoles || []}
              onChange={(value) => updateField('targetRoles', value as string[])}
              error={errors.targetRoles}
            />
          </section>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between gap-4">
          <Button variant="ghost" onClick={handleCancel}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleSave}
            disabled={!hasChanges}
            className="min-w-[120px]"
          >
            Save Changes
          </Button>
        </div>

        {/* Regenerate Roadmap Modal */}
        <Modal
          isOpen={showRegenerateModal}
          onClose={() => setShowRegenerateModal(false)}
          title="Regenerate Your Roadmap?"
        >
          <div className="space-y-4">
            <p className="text-gray-700">
              Your profile has been updated. Would you like to regenerate your roadmap based on
              your new information?
            </p>
            
            <ExplanationBox
              title="What happens when you regenerate?"
              explanation="A new roadmap will be created based on your updated profile. Your current roadmap and progress will be replaced. This helps ensure your plan aligns with your current goals and constraints."
              variant="warning"
            />

            <div className="flex gap-3 pt-4">
              <Button
                variant="ghost"
                onClick={handleKeepCurrentRoadmap}
                className="flex-1"
                disabled={isRegenerating}
              >
                Keep Current Roadmap
              </Button>
              <Button
                variant="primary"
                onClick={handleRegenerateRoadmap}
                className="flex-1 flex items-center justify-center gap-2"
                disabled={isRegenerating}
              >
                {isRegenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Regenerating...
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4" />
                    Regenerate Roadmap
                  </>
                )}
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
};
