import React, { useState } from 'react';
import {
  Button,
  Card,
  Modal,
  LoadingSpinner,
  ProgressIndicator,
} from '../components/shared';
import type { ProgressStep } from '../components/shared';
import { SkillDetailView, RoleSkillsView } from '../components/skills';

export const ComponentDemo: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isSkillModalOpen, setIsSkillModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string>('SWE');

  const steps: ProgressStep[] = [
    { id: '1', label: 'Personal Info', description: 'Basic details' },
    { id: '2', label: 'Experience', description: 'Work history' },
    { id: '3', label: 'Skills', description: 'Your expertise' },
    { id: '4', label: 'Review', description: 'Confirm details' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto space-y-12">
        <h1 className="text-4xl font-bold text-gray-900">Component Demo</h1>

        {/* Buttons */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Buttons</h2>
          <Card>
            <div className="space-y-4">
              <div className="flex gap-4 flex-wrap">
                <Button variant="primary">Primary Button</Button>
                <Button variant="secondary">Secondary Button</Button>
                <Button variant="ghost">Ghost Button</Button>
              </div>
              <div className="flex gap-4 flex-wrap">
                <Button variant="primary" disabled>
                  Disabled Primary
                </Button>
                <Button variant="primary" isLoading>
                  Loading
                </Button>
              </div>
            </div>
          </Card>
        </section>

        {/* Cards */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card variant="default">
              <h3 className="font-semibold mb-2">Default Card</h3>
              <p className="text-gray-600">With shadow-md styling</p>
            </Card>
            <Card variant="elevated">
              <h3 className="font-semibold mb-2">Elevated Card</h3>
              <p className="text-gray-600">Hover for shadow effect</p>
            </Card>
            <Card variant="outlined">
              <h3 className="font-semibold mb-2">Outlined Card</h3>
              <p className="text-gray-600">With border styling</p>
            </Card>
          </div>
        </section>

        {/* Modal */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Modal</h2>
          <Card>
            <Button variant="primary" onClick={() => setIsModalOpen(true)}>
              Open Modal
            </Button>
            <Modal
              isOpen={isModalOpen}
              onClose={() => setIsModalOpen(false)}
              title="Example Modal"
              size="md"
            >
              <div className="space-y-4">
                <p>This is a modal dialog with keyboard navigation support.</p>
                <p className="text-sm text-gray-600">
                  Try pressing ESC to close, or TAB to navigate between elements.
                </p>
                <div className="flex gap-3 justify-end">
                  <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
                    Cancel
                  </Button>
                  <Button variant="primary" onClick={() => setIsModalOpen(false)}>
                    Confirm
                  </Button>
                </div>
              </div>
            </Modal>
          </Card>
        </section>

        {/* Loading Spinner */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Loading Spinner</h2>
          <Card>
            <div className="flex gap-8 items-center flex-wrap">
              <div>
                <p className="text-sm text-gray-600 mb-2">Small</p>
                <LoadingSpinner size="sm" />
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Medium</p>
                <LoadingSpinner size="md" />
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Large</p>
                <LoadingSpinner size="lg" />
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Extra Large</p>
                <LoadingSpinner size="xl" />
              </div>
            </div>
            <div className="mt-6 flex gap-8 items-center flex-wrap">
              <div>
                <p className="text-sm text-gray-600 mb-2">Primary Color</p>
                <LoadingSpinner color="primary" />
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Secondary Color</p>
                <LoadingSpinner color="secondary" />
              </div>
              <div className="bg-gray-800 p-4 rounded">
                <p className="text-sm text-white mb-2">White Color</p>
                <LoadingSpinner color="white" />
              </div>
            </div>
          </Card>
        </section>

        {/* Progress Indicator - Horizontal */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Progress Indicator - Horizontal</h2>
          <Card>
            <ProgressIndicator steps={steps} currentStep={currentStep} variant="horizontal" />
            <div className="flex gap-3 mt-6">
              <Button
                variant="secondary"
                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                disabled={currentStep === 0}
              >
                Previous
              </Button>
              <Button
                variant="primary"
                onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                disabled={currentStep === steps.length - 1}
              >
                Next
              </Button>
              <Button variant="ghost" onClick={() => setCurrentStep(0)}>
                Reset
              </Button>
            </div>
          </Card>
        </section>

        {/* Progress Indicator - Vertical */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Progress Indicator - Vertical</h2>
          <Card>
            <ProgressIndicator steps={steps} currentStep={currentStep} variant="vertical" />
          </Card>
        </section>

        {/* Skill Detail View */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Skill Detail View</h2>
          <Card>
            <p className="text-gray-600 mb-4">
              Click to view detailed information about a skill, including learning resources.
            </p>
            <Button variant="primary" onClick={() => setIsSkillModalOpen(true)}>
              View Data Structures Skill
            </Button>
            <SkillDetailView
              skillId="data-structures"
              isOpen={isSkillModalOpen}
              onClose={() => setIsSkillModalOpen(false)}
              onAddToRoadmap={(skillId) => {
                console.log('Add skill to roadmap:', skillId);
                alert(`Added ${skillId} to roadmap!`);
              }}
            />
          </Card>
        </section>

        {/* Role Skills View */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Role Skills View</h2>
          <Card>
            <div className="mb-4">
              <label htmlFor="role-select" className="block text-sm font-medium text-gray-700 mb-2">
                Select a role to view its skills:
              </label>
              <select
                id="role-select"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F44336]"
              >
                <option value="SWE">Software Engineer</option>
                <option value="Data">Data Analyst/Scientist</option>
                <option value="Cyber">Cybersecurity Specialist</option>
                <option value="PM">Product Manager</option>
                <option value="UX">UX/UI Designer</option>
              </select>
            </div>
            <RoleSkillsView
              roleId={selectedRole}
              completedSkills={['git', 'web-basics']}
              onAddSkillToRoadmap={(skillId) => {
                console.log('Add skill to roadmap:', skillId);
                alert(`Added ${skillId} to roadmap!`);
              }}
            />
          </Card>
        </section>
      </div>
    </div>
  );
};
