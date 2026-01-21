'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { QuestionCard } from '@/components/QuestionCard';
import { QuizResults } from '@/components/QuizResults';
import {
  getAllQuestions,
  getRandomQuestions,
  QuizQuestion,
  saveQuizAttempt,
  UserResponse,
} from '@/services/quizService';
import { updateProgressAfterQuiz } from '@/services/progressService';

type QuizMode = 'select' | 'quiz' | 'results';

export default function QuizPage() {
  const { user, loading, isAuthenticated } = useAuth();
  const router = useRouter();

  // Quiz state
  const [mode, setMode] = useState<QuizMode>('select');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [responses, setResponses] = useState<UserResponse[]>([]);
  const [quizStartTime, setQuizStartTime] = useState<number>(0);
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [questionCount, setQuestionCount] = useState(10);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Results
  const [correctAnswers, setCorrectAnswers] = useState(0);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/auth/login');
    }
  }, [loading, isAuthenticated, router]);

  // Load all questions on mount
  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const allQuestions = await getAllQuestions();
        setQuestions(allQuestions.length > 0 ? allQuestions : []);
      } catch (error) {
        console.error('Error loading questions:', error);
      }
    };

    loadQuestions();
  }, []);

  const handleStartQuiz = () => {
    let selectedQuestions = questions;

    if (topicFilter !== 'all') {
      selectedQuestions = questions.filter((q) => q.topicId === topicFilter);
    }

    const randomQuestions = getRandomQuestions(selectedQuestions, questionCount);
    setQuestions(randomQuestions);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setResponses([]);
    setCorrectAnswers(0);
    setQuizStartTime(Date.now());
    setMode('quiz');
  };

  const handleNextQuestion = () => {
    if (selectedOption === null) return;

    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = selectedOption === currentQuestion.correctOption;

    const response: UserResponse = {
      questionId: currentQuestion.id,
      selectedOption: selectedOption as 0 | 1 | 2 | 3,
      isCorrect,
      timeSpent: Math.round((Date.now() - quizStartTime) / 1000),
      timestamp: new Date().toISOString(),
    };

    const newResponses = [...responses, response];
    setResponses(newResponses);

    if (isCorrect) {
      setCorrectAnswers(correctAnswers + 1);
    }

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(null);
    } else {
      // Quiz completed
      handleQuizComplete(newResponses);
    }
  };

  const handleQuizComplete = async (finalResponses: UserResponse[]) => {
    setMode('results');

    if (!user) return;

    try {
      setIsSubmitting(true);

      const totalTimeSpent = Math.round((Date.now() - quizStartTime) / 1000);
      const accuracy = (correctAnswers / questions.length) * 100;

      // Save quiz attempt
      await saveQuizAttempt(user.uid, {
        topicId: topicFilter !== 'all' ? topicFilter : undefined,
        questionsAttempted: questions.length,
        correctAnswers,
        accuracy,
        timeSpent: totalTimeSpent,
        responses: finalResponses,
        startTime: new Date(quizStartTime).toISOString(),
        endTime: new Date().toISOString(),
        status: 'Completed',
        userId: user.uid,
      });

      // Update progress
      await updateProgressAfterQuiz(
        user.uid,
        topicFilter !== 'all' ? topicFilter : undefined,
        questions.length,
        correctAnswers
      );
    } catch (error) {
      console.error('Error saving quiz results:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRetakeQuiz = () => {
    setMode('select');
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setResponses([]);
    setCorrectAnswers(0);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <div className="text-center space-y-4">
            <div className="animate-spin">
              <p className="text-4xl">⏳</p>
            </div>
            <p className="text-xl text-gray-600">Loading Quiz...</p>
          </div>
        </Card>
      </div>
    );
  }

  if (!isAuthenticated) return null;

  if (mode === 'select') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="max-w-2xl mx-auto space-y-6">
          <Card>
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">🎯 Start a Quiz</h1>
                <p className="text-gray-600 mt-2">Choose your preferences below</p>
              </div>

              {/* Topic Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Select Topic
                </label>
                <select
                  value={topicFilter}
                  onChange={(e) => setTopicFilter(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Topics</option>
                  <option value="anatomy-cardio">Anatomy - Cardiovascular</option>
                  <option value="anatomy-resp">Anatomy - Respiratory</option>
                  <option value="physiology-resp">Physiology - Respiration</option>
                  <option value="pharmacology-antibiotics">Pharmacology - Antibiotics</option>
                  <option value="medicine-diabetes">Medicine - Diabetes</option>
                </select>
              </div>

              {/* Question Count Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Number of Questions: <span className="font-bold text-blue-600">{questionCount}</span>
                </label>
                <input
                  type="range"
                  min="5"
                  max="100"
                  step="5"
                  value={questionCount}
                  onChange={(e) => setQuestionCount(parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>5 Questions</span>
                  <span>100 Questions</span>
                </div>
              </div>

              {/* Quiz Info */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-gray-700">
                  📊 <span className="font-semibold">{questionCount} questions</span> will be randomly selected
                  {topicFilter !== 'all' && ' from your chosen topic'}. Average time: ~{Math.round(questionCount * 1.5)} minutes.
                </p>
              </div>

              {/* Start Button */}
              <Button
                variant="primary"
                size="lg"
                onClick={handleStartQuiz}
                disabled={questions.length === 0}
                className="w-full"
              >
                🚀 Start Quiz
              </Button>
            </div>
          </Card>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card header={<h3 className="font-bold text-gray-900">Tips</h3>}>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ Read questions carefully</li>
                <li>✓ Take your time with hard ones</li>
                <li>✓ Review explanations after</li>
                <li>✓ Track your progress</li>
              </ul>
            </Card>
            <Card header={<h3 className="font-bold text-gray-900">Features</h3>}>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ Detailed explanations</li>
                <li>✓ Progress tracking</li>
                <li>✓ Difficulty levels</li>
                <li>✓ Topic filtering</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'quiz' && questions.length > 0) {
    const currentQuestion = questions[currentQuestionIndex];

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Quiz Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">📝 Quiz in Progress</h1>
              <p className="text-gray-600 mt-1">
                Question {currentQuestionIndex + 1} of {questions.length}
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => {
                if (confirm('Are you sure you want to exit this quiz?')) {
                  setMode('select');
                }
              }}
            >
              Exit
            </Button>
          </div>

          {/* Question Card */}
          <QuestionCard
            question={currentQuestion}
            selectedOption={selectedOption}
            onSelectOption={setSelectedOption}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={questions.length}
          />

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button
              variant="secondary"
              onClick={() => {
                if (currentQuestionIndex > 0) {
                  setCurrentQuestionIndex(currentQuestionIndex - 1);
                  setSelectedOption(null);
                  setResponses(responses.slice(0, -1));
                }
              }}
              disabled={currentQuestionIndex === 0}
              className="flex-1"
            >
              ← Previous
            </Button>
            <Button
              variant="primary"
              onClick={handleNextQuestion}
              disabled={selectedOption === null || isSubmitting}
              className="flex-1"
              loading={isSubmitting}
            >
              {currentQuestionIndex === questions.length - 1 ? '✓ Submit' : 'Next →'}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'results' && questions.length > 0) {
    const totalTimeSpent = Math.round((Date.now() - quizStartTime) / 1000);
    const accuracy = (correctAnswers / questions.length) * 100;

    return (
      <QuizResults
        questionsAttempted={questions.length}
        correctAnswers={correctAnswers}
        accuracy={accuracy}
        timeSpent={totalTimeSpent}
        onRetake={handleRetakeQuiz}
      />
    );
  }

  return null;
}
