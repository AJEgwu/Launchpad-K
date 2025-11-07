import React from 'react';
import { CheckCircle, AlertCircle, TrendingUp } from 'lucide-react';
import { Card } from '../shared/Card';
import type { InterviewAnswer } from '../../types';

export interface FeedbackPanelProps {
  answer: InterviewAnswer;
}

export const FeedbackPanel: React.FC<FeedbackPanelProps> = ({ answer }) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    return 'Needs Improvement';
  };

  return (
    <Card variant="elevated" className="mb-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">Feedback</h3>
        
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-600">Score:</span>
          <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${getScoreBgColor(answer.score)}`}>
            <span className={`text-2xl font-bold ${getScoreColor(answer.score)}`}>
              {answer.score}
            </span>
            <span className="text-sm font-medium text-gray-600">/100</span>
          </div>
        </div>
      </div>

      {/* Score Label */}
      <div className="flex items-center gap-2 mb-4">
        {answer.score >= 80 ? (
          <CheckCircle className="w-5 h-5 text-green-600" aria-hidden="true" />
        ) : (
          <AlertCircle className="w-5 h-5 text-yellow-600" aria-hidden="true" />
        )}
        <span className={`font-semibold ${getScoreColor(answer.score)}`}>
          {getScoreLabel(answer.score)}
        </span>
      </div>

      {/* Feedback Text */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-gray-700 mb-2">Overall Feedback</h4>
        <p className="text-gray-700 leading-relaxed">{answer.feedback}</p>
      </div>

      {/* Improvements */}
      {answer.improvements && answer.improvements.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-5 h-5 text-[#1565C0]" aria-hidden="true" />
            <h4 className="text-sm font-semibold text-gray-700">
              Areas for Improvement
            </h4>
          </div>
          <ul className="space-y-2" role="list">
            {answer.improvements.map((improvement, index) => (
              <li
                key={index}
                className="flex items-start gap-3 text-sm text-gray-700"
              >
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#1565C0] text-white flex items-center justify-center text-xs font-medium mt-0.5">
                  {index + 1}
                </span>
                <span className="flex-1">{improvement}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
};
