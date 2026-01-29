// Simple local quiz service - No Firebase required
// Uses localStorage to store quiz data

import { generateExtendedQuestions } from '@/data/questions';

export interface QuizQuestion {
  id: string;
  topicId: string;
  subject: string;
  text: string;
  options: string[];
  correctOption: 0 | 1 | 2 | 3;
  explanation: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  keywords: string[];
  exam: 'NEETPG' | 'AIMS' | 'BOTH';
  year?: number;
}

export interface UserResponse {
  questionId: string;
  selectedOption: 0 | 1 | 2 | 3;
  isCorrect: boolean;
  timeSpent: number;
  timestamp: string;
}

export interface QuizAttempt {
  id: string;
  userId: string;
  topicId?: string;
  questionsAttempted: number;
  correctAnswers: number;
  accuracy: number;
  timeSpent: number;
  responses: UserResponse[];
  startTime: string;
  endTime: string;
  status: 'InProgress' | 'Completed';
}

const QUESTIONS_KEY = 'neet_pg_questions';
const ATTEMPTS_KEY = 'neet_pg_quiz_attempts';

// Get all questions from localStorage or generate them
export const getAllQuestions = async (): Promise<QuizQuestion[]> => {
  if (typeof window === 'undefined') return [];

  // Check localStorage first
  const stored = localStorage.getItem(QUESTIONS_KEY);
  if (stored) {
    try {
      return JSON.parse(stored) as QuizQuestion[];
    } catch {
      // If parse fails, regenerate
    }
  }

  // Generate and store questions
  const questions = generateExtendedQuestions() as QuizQuestion[];
  localStorage.setItem(QUESTIONS_KEY, JSON.stringify(questions));
  return questions;
};

// Get questions by topic
export const getQuestionsByTopic = async (topicId: string): Promise<QuizQuestion[]> => {
  const allQuestions = await getAllQuestions();
  return allQuestions.filter(q => q.topicId === topicId);
};

// Get random questions for a quiz
export const getRandomQuestions = (questions: QuizQuestion[], count: number = 10): QuizQuestion[] => {
  const shuffled = [...questions].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, shuffled.length));
};

// Save quiz attempt to localStorage
export const saveQuizAttempt = async (_userId: string, attempt: Omit<QuizAttempt, 'id'>): Promise<string> => {
  if (typeof window === 'undefined') return '';

  const id = `attempt_${Date.now()}`;
  const fullAttempt: QuizAttempt = { ...attempt, id };

  // Get existing attempts
  const stored = localStorage.getItem(ATTEMPTS_KEY);
  const attempts: QuizAttempt[] = stored ? JSON.parse(stored) : [];

  // Add new attempt
  attempts.unshift(fullAttempt);

  // Keep only last 50 attempts
  const trimmed = attempts.slice(0, 50);
  localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(trimmed));

  return id;
};

// Get user's quiz history
export const getUserQuizHistory = async (_userId: string): Promise<QuizAttempt[]> => {
  if (typeof window === 'undefined') return [];

  const stored = localStorage.getItem(ATTEMPTS_KEY);
  if (!stored) return [];

  try {
    const attempts = JSON.parse(stored) as QuizAttempt[];
    return attempts.sort(
      (a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime()
    );
  } catch {
    return [];
  }
};

// Get user's statistics
export const getUserStats = async (userId: string) => {
  const attempts = await getUserQuizHistory(userId);

  if (attempts.length === 0) {
    return {
      totalAttempts: 0,
      averageAccuracy: 0,
      totalQuestions: 0,
      totalCorrect: 0,
      totalTime: 0,
    };
  }

  const totalAttempts = attempts.length;
  const totalQuestions = attempts.reduce((sum, a) => sum + a.questionsAttempted, 0);
  const totalCorrect = attempts.reduce((sum, a) => sum + a.correctAnswers, 0);
  const totalTime = attempts.reduce((sum, a) => sum + a.timeSpent, 0);
  const averageAccuracy = totalQuestions > 0 ? (totalCorrect / totalQuestions) * 100 : 0;

  return {
    totalAttempts,
    averageAccuracy: Math.round(averageAccuracy),
    totalQuestions,
    totalCorrect,
    totalTime: Math.round(totalTime / 60),
  };
};

// Load sample questions (for admin page compatibility)
export const loadSampleQuestionsToFirebase = async (): Promise<void> => {
  const questions = generateExtendedQuestions() as QuizQuestion[];
  localStorage.setItem(QUESTIONS_KEY, JSON.stringify(questions));
  console.log(`Loaded ${questions.length} questions to localStorage`);
};
