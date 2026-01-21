'use client';

import React from 'react';
import { QuizQuestion } from '@/services/quizService';
import { Card } from './Card';
import { Button } from './Button';

interface QuestionCardProps {
  question: QuizQuestion;
  selectedOption: number | null;
  onSelectOption: (optionIndex: number) => void;
  questionNumber: number;
  totalQuestions: number;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedOption,
  onSelectOption,
  questionNumber,
  totalQuestions,
}) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100 text-green-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'Hard':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="w-full">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-gray-600">
              Question {questionNumber} of {totalQuestions}
            </p>
            <h2 className="text-2xl font-bold text-gray-900 mt-2">{question.text}</h2>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getDifficultyColor(question.difficulty)}`}>
            {question.difficulty}
          </span>
        </div>

        {/* Topic & Subject */}
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
            {question.subject}
          </span>
          {question.keywords && question.keywords.length > 0 && (
            <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
              {question.keywords[0]}
            </span>
          )}
        </div>

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => onSelectOption(index)}
              className={`w-full p-4 text-left border-2 rounded-lg transition-all ${
                selectedOption === index
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-300 bg-white hover:border-blue-400'
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mt-0.5 flex-shrink-0 ${
                    selectedOption === index
                      ? 'border-blue-600 bg-blue-600'
                      : 'border-gray-400'
                  }`}
                >
                  {selectedOption === index && (
                    <div className="w-2 h-2 bg-white rounded-full" />
                  )}
                </div>
                <span className="text-gray-700">{option}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ width: `${((questionNumber) / totalQuestions) * 100}%` }}
          />
        </div>
      </div>
    </Card>
  );
};
