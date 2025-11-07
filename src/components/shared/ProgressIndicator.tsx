import React from 'react';

export interface ProgressStep {
  id: string;
  label: string;
  description?: string;
}

export interface ProgressIndicatorProps {
  steps: ProgressStep[];
  currentStep: number;
  variant?: 'horizontal' | 'vertical';
  showLabels?: boolean;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  steps,
  currentStep,
  variant = 'horizontal',
  showLabels = true,
}) => {
  const getStepStatus = (index: number): 'completed' | 'current' | 'upcoming' => {
    if (index < currentStep) return 'completed';
    if (index === currentStep) return 'current';
    return 'upcoming';
  };

  if (variant === 'vertical') {
    return (
      <nav aria-label="Progress" className="flex flex-col gap-4">
        {steps.map((step, index) => {
          const status = getStepStatus(index);
          const isCompleted = status === 'completed';
          const isCurrent = status === 'current';
          
          return (
            <div key={step.id} className="flex items-start gap-4">
              {/* Step Circle */}
              <div className="flex flex-col items-center">
                <div
                  className={`
                    flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all
                    ${isCompleted ? 'bg-[#2E7D32] border-[#2E7D32] text-white' : ''}
                    ${isCurrent ? 'bg-[#D32F2F] border-[#D32F2F] text-white ring-4 ring-[#D32F2F] ring-opacity-20' : ''}
                    ${status === 'upcoming' ? 'bg-white border-gray-300 text-gray-400' : ''}
                  `}
                  aria-current={isCurrent ? 'step' : undefined}
                >
                  {isCompleted ? (
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  ) : (
                    <span className="text-sm font-semibold">{index + 1}</span>
                  )}
                </div>
                
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div
                    className={`w-0.5 h-12 mt-2 ${
                      isCompleted ? 'bg-[#2E7D32]' : 'bg-gray-300'
                    }`}
                    aria-hidden="true"
                  />
                )}
              </div>
              
              {/* Step Content */}
              {showLabels && (
                <div className="flex-1 pt-1">
                  <p
                    className={`text-sm font-medium ${
                      isCurrent ? 'text-[#D32F2F]' : isCompleted ? 'text-gray-900' : 'text-gray-500'
                    }`}
                  >
                    {step.label}
                  </p>
                  {step.description && (
                    <p className="text-xs text-gray-500 mt-1">{step.description}</p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    );
  }

  // Horizontal variant
  return (
    <nav aria-label="Progress" className="w-full">
      <ol className="flex items-center justify-between">
        {steps.map((step, index) => {
          const status = getStepStatus(index);
          const isCompleted = status === 'completed';
          const isCurrent = status === 'current';
          const isLast = index === steps.length - 1;
          
          return (
            <li
              key={step.id}
              className={`flex items-center ${isLast ? '' : 'flex-1'}`}
            >
              <div className="flex flex-col items-center">
                {/* Step Circle */}
                <div
                  className={`
                    flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all
                    ${isCompleted ? 'bg-[#2E7D32] border-[#2E7D32] text-white' : ''}
                    ${isCurrent ? 'bg-[#D32F2F] border-[#D32F2F] text-white ring-4 ring-[#D32F2F] ring-opacity-20' : ''}
                    ${status === 'upcoming' ? 'bg-white border-gray-300 text-gray-400' : ''}
                  `}
                  aria-current={isCurrent ? 'step' : undefined}
                >
                  {isCompleted ? (
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  ) : (
                    <span className="text-sm font-semibold">{index + 1}</span>
                  )}
                </div>
                
                {/* Step Label */}
                {showLabels && (
                  <div className="mt-2 text-center max-w-[120px]">
                    <p
                      className={`text-xs font-medium ${
                        isCurrent ? 'text-[#D32F2F]' : isCompleted ? 'text-gray-900' : 'text-gray-500'
                      }`}
                    >
                      {step.label}
                    </p>
                    {step.description && (
                      <p className="text-xs text-gray-500 mt-1">{step.description}</p>
                    )}
                  </div>
                )}
              </div>
              
              {/* Connector Line */}
              {!isLast && (
                <div
                  className={`flex-1 h-0.5 mx-4 ${
                    isCompleted ? 'bg-[#2E7D32]' : 'bg-gray-300'
                  }`}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
