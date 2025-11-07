import React from 'react';
import { Card } from '../shared/Card';
import type { InterviewQuestion } from '../../types';

export interface QuestionPromptProps {
  question: InterviewQuestion;
  questionNumber: number;
  totalQuestions: number;
}

export const QuestionPrompt: React.FC<QuestionPromptProps> = ({
  question,
  questionNumber,
  totalQuestions,
}) => {
  const categoryColors = {
    technical: 'bg-blue-100 text-blue-800',
    behavioral: 'bg-green-100 text-green-800',
    situational: 'bg-purple-100 text-purple-800',
    general: 'bg-gray-100 text-gray-800',
  };

  const categoryColor = categoryColors[question.category as keyof typeof categoryColors] || categoryColors.general;

  return (
    <Card variant="elevated" className="mb-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-gray-500">
            Question {questionNumber} of {totalQuestions}
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColor}`}>
            {question.category.charAt(0).toUpperCase() + question.category.slice(1)}
          </span>
        </div>
      </div>
      
      <p className="text-lg text-gray-900 leading-relaxed">
        {question.text}
      </p>
    </Card>
  );
};
