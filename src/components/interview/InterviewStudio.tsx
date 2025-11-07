import React, { useState } from 'react';
import { Play, RotateCcw, History, ChevronLeft, ChevronRight } from 'lucide-react';
import { QuestionPrompt } from './QuestionPrompt';
import { AnswerInput } from './AnswerInput';
import { FeedbackPanel } from './FeedbackPanel';
import { Button } from '../shared/Button';
import { Card } from '../shared/Card';
import { LoadingSpinner } from '../shared/LoadingSpinner';
import { useInterviewStore } from '../../stores/interviewStore';
import { useUserStore } from '../../stores/userStore';
import type { InterviewQuestion, InterviewAnswer, InterviewSession } from '../../types';

const ROLE_OPTIONS = [
  'Software Engineer',
  'Data Analyst',
  'Data Scientist',
  'Cybersecurity Analyst',
  'Product Manager',
  'UX Designer',
];

export const InterviewStudio: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<string>('');
  const [company, setCompany] = useState<string>('');
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [currentAnswer, setCurrentAnswer] = useState<string>('');
  const [answers, setAnswers] = useState<InterviewAnswer[]>([]);
  const [isGeneratingQuestions, setIsGeneratingQuestions] = useState<boolean>(false);
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState<boolean>(false);

  const { sessions, addSession } = useInterviewStore();
  const profile = useUserStore((state) => state.profile);

  const currentQuestion = questions[currentQuestionIndex];
  const currentAnswerData = answers.find((a) => a.questionId === currentQuestion?.id);
  const isSessionComplete = questions.length > 0 && answers.length === questions.length;
  const canNavigateNext = currentQuestionIndex < questions.length - 1;
  const canNavigatePrev = currentQuestionIndex > 0;

  // Load LLM service dynamically
  const getLLMService = async () => {
    try {
      const { llmService } = await import('../../services/llm.service');
      return llmService;
    } catch {
      // Fallback to mock service
      const { mockLLMService } = await import('../../services/mock-llm.service');
      return mockLLMService;
    }
  };

  const handleStartInterview = async () => {
    if (!selectedRole) {
      setError('Please select a role');
      return;
    }

    setIsGeneratingQuestions(true);
    setError(null);
    setQuestions([]);
    setAnswers([]);
    setCurrentQuestionIndex(0);
    setCurrentAnswer('');

    try {
      const llmService = await getLLMService();
      const generatedQuestions = await llmService.generateInterviewQuestions(
        selectedRole,
        company || undefined
      );
      
      setQuestions(generatedQuestions);
    } catch (err) {
      console.error('Failed to generate questions:', err);
      setError('Failed to generate interview questions. Please try again.');
    } finally {
      setIsGeneratingQuestions(false);
    }
  };

  const handleSubmitAnswer = async () => {
    if (!currentAnswer.trim()) {
      setError('Please provide an answer before submitting');
      return;
    }

    if (!currentQuestion) return;

    setIsEvaluating(true);
    setError(null);

    try {
      const llmService = await getLLMService();
      const evaluation = await llmService.evaluateAnswer(
        currentQuestion.text,
        currentAnswer,
        currentQuestion.id
      );

      setAnswers((prev) => [...prev, evaluation]);
      setCurrentAnswer('');

      // Auto-advance to next question if available
      if (canNavigateNext) {
        setCurrentQuestionIndex((prev) => prev + 1);
      }
    } catch (err) {
      console.error('Failed to evaluate answer:', err);
      setError('Failed to evaluate your answer. Please try again.');
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleNavigateQuestion = (direction: 'prev' | 'next') => {
    if (direction === 'next' && canNavigateNext) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else if (direction === 'prev' && canNavigatePrev) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
    setCurrentAnswer('');
  };

  const handleSaveSession = () => {
    if (!isSessionComplete || !profile) return;

    const overallScore = Math.round(
      answers.reduce((sum, answer) => sum + answer.score, 0) / answers.length
    );

    const session: InterviewSession = {
      id: `session-${Date.now()}`,
      role: selectedRole,
      company: company || undefined,
      questions,
      answers,
      overallScore,
      createdAt: new Date().toISOString(),
    };

    addSession(session);
    
    // Reset for new session
    handleReset();
    
    alert(`Session saved! Overall score: ${overallScore}/100`);
  };

  const handleReset = () => {
    setQuestions([]);
    setAnswers([]);
    setCurrentQuestionIndex(0);
    setCurrentAnswer('');
    setError(null);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Interview Studio</h1>
        <p className="text-lg text-gray-600">
          Practice interview questions and get AI-powered feedback to improve your performance
        </p>
      </div>

      {/* Setup Section */}
      {questions.length === 0 && (
        <Card variant="elevated" className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Start a Practice Interview</h2>
          
          <div className="space-y-4 mb-6">
            <div>
              <label htmlFor="role-select" className="block text-sm font-semibold text-gray-700 mb-2">
                Select Role <span className="text-red-500">*</span>
              </label>
              <select
                id="role-select"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F44336] focus:border-transparent"
                aria-required="true"
              >
                <option value="">Choose a role...</option>
                {ROLE_OPTIONS.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="company-input" className="block text-sm font-semibold text-gray-700 mb-2">
                Company (Optional)
              </label>
              <input
                id="company-input"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g., Google, Microsoft, Fidelity"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F44336] focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">
                Adding a company will generate company-specific questions
              </p>
            </div>
          </div>

          <Button
            variant="primary"
            onClick={handleStartInterview}
            isLoading={isGeneratingQuestions}
            disabled={!selectedRole || isGeneratingQuestions}
            className="w-full sm:w-auto"
          >
            <Play className="w-5 h-5 mr-2" aria-hidden="true" />
            Start Interview
          </Button>
        </Card>
      )}

      {/* Loading State */}
      {isGeneratingQuestions && (
        <Card variant="elevated" className="text-center py-12">
          <LoadingSpinner size="lg" color="primary" label="Generating interview questions..." />
        </Card>
      )}

      {/* Interview Session */}
      {questions.length > 0 && !isSessionComplete && (
        <>
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                Progress: {answers.length} of {questions.length} answered
              </span>
              <span className="text-sm text-gray-500">
                {Math.round((answers.length / questions.length) * 100)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-[#F44336] h-2 rounded-full transition-all duration-300"
                style={{ width: `${(answers.length / questions.length) * 100}%` }}
                role="progressbar"
                aria-valuenow={answers.length}
                aria-valuemin={0}
                aria-valuemax={questions.length}
              />
            </div>
          </div>

          {/* Current Question */}
          <QuestionPrompt
            question={currentQuestion}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={questions.length}
          />

          {/* Show feedback if already answered */}
          {currentAnswerData ? (
            <>
              <FeedbackPanel answer={currentAnswerData} />
              
              {/* Navigation */}
              <div className="flex items-center justify-between mb-6">
                <Button
                  variant="ghost"
                  onClick={() => handleNavigateQuestion('prev')}
                  disabled={!canNavigatePrev}
                >
                  <ChevronLeft className="w-5 h-5 mr-1" aria-hidden="true" />
                  Previous
                </Button>
                
                <Button
                  variant="ghost"
                  onClick={() => handleNavigateQuestion('next')}
                  disabled={!canNavigateNext}
                >
                  Next
                  <ChevronRight className="w-5 h-5 ml-1" aria-hidden="true" />
                </Button>
              </div>
            </>
          ) : (
            <>
              {/* Answer Input */}
              <AnswerInput
                value={currentAnswer}
                onChange={setCurrentAnswer}
                onSubmit={handleSubmitAnswer}
                disabled={isEvaluating}
              />

              {/* Submit Button */}
              <div className="flex items-center gap-3 mb-6">
                <Button
                  variant="primary"
                  onClick={handleSubmitAnswer}
                  isLoading={isEvaluating}
                  disabled={!currentAnswer.trim() || isEvaluating}
                >
                  Submit Answer
                </Button>
                
                <Button variant="ghost" onClick={handleReset}>
                  <RotateCcw className="w-5 h-5 mr-2" aria-hidden="true" />
                  Start Over
                </Button>
              </div>
            </>
          )}
        </>
      )}

      {/* Session Complete */}
      {isSessionComplete && (
        <Card variant="elevated" className="text-center py-12">
          <div className="inline-block p-4 bg-green-100 rounded-full mb-4">
            <svg
              className="w-12 h-12 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Interview Complete!
          </h2>
          <p className="text-gray-600 mb-6">
            You've answered all {questions.length} questions. Great job!
          </p>
          
          <div className="flex items-center justify-center gap-3">
            <Button variant="primary" onClick={handleSaveSession}>
              Save Session
            </Button>
            <Button variant="secondary" onClick={handleReset}>
              Start New Interview
            </Button>
          </div>
        </Card>
      )}

      {/* Error Display */}
      {error && (
        <div
          className="bg-red-50 border-2 border-red-200 rounded-lg px-4 py-3 text-red-800 mb-6"
          role="alert"
        >
          <p className="font-medium">Error</p>
          <p className="text-sm">{error}</p>
        </div>
      )}

      {/* Session History */}
      {sessions.length > 0 && (
        <Card variant="outlined" className="mt-8">
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="w-full flex items-center justify-between text-left"
          >
            <div className="flex items-center gap-2">
              <History className="w-5 h-5 text-gray-600" aria-hidden="true" />
              <h3 className="text-lg font-bold text-gray-900">
                Session History ({sessions.length})
              </h3>
            </div>
            <ChevronRight
              className={`w-5 h-5 text-gray-600 transition-transform ${
                showHistory ? 'rotate-90' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {showHistory && (
            <div className="mt-4 space-y-3">
              {sessions.slice().reverse().map((session) => (
                <div
                  key={session.id}
                  className="p-4 bg-gray-50 rounded-lg border border-gray-200"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        {session.role}
                        {session.company && (
                          <span className="text-gray-600"> at {session.company}</span>
                        )}
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        {session.questions.length} questions • Score: {session.overallScore}/100
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(session.createdAt).toLocaleDateString()} at{' '}
                        {new Date(session.createdAt).toLocaleTimeString()}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        session.overallScore >= 80
                          ? 'bg-green-100 text-green-800'
                          : session.overallScore >= 60
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {session.overallScore >= 80
                        ? 'Excellent'
                        : session.overallScore >= 60
                        ? 'Good'
                        : 'Needs Work'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}
    </div>
  );
};
