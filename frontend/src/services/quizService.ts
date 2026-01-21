import { db } from './firebase';
import { collection, addDoc, getDocs, doc, updateDoc, query, where } from 'firebase/firestore';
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
  timeSpent: number; // in seconds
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

// Load all questions
export const getAllQuestions = async (): Promise<QuizQuestion[]> => {
  try {
    const questionsRef = collection(db, 'questions');
    const querySnapshot = await getDocs(questionsRef);
    const questions: QuizQuestion[] = [];

    querySnapshot.forEach((doc) => {
      questions.push({ id: doc.id, ...doc.data() } as QuizQuestion);
    });

    return questions;
  } catch (error) {
    console.error('Error fetching questions:', error);
    return [];
  }
};

// Load questions by topic
export const getQuestionsByTopic = async (topicId: string): Promise<QuizQuestion[]> => {
  try {
    const questionsRef = collection(db, 'questions');
    const q = query(questionsRef, where('topicId', '==', topicId));
    const querySnapshot = await getDocs(q);
    const questions: QuizQuestion[] = [];

    querySnapshot.forEach((doc) => {
      questions.push({ id: doc.id, ...doc.data() } as QuizQuestion);
    });

    return questions;
  } catch (error) {
    console.error('Error fetching questions by topic:', error);
    return [];
  }
};

// Load random questions for a quiz
export const getRandomQuestions = (questions: QuizQuestion[], count: number = 10): QuizQuestion[] => {
  const shuffled = [...questions].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, shuffled.length));
};

// Save quiz attempt
export const saveQuizAttempt = async (userId: string, attempt: Omit<QuizAttempt, 'id'>): Promise<string> => {
  try {
    const attemptsRef = collection(db, 'users', userId, 'quiz_attempts');
    const docRef = await addDoc(attemptsRef, attempt);
    return docRef.id;
  } catch (error) {
    console.error('Error saving quiz attempt:', error);
    throw error;
  }
};

// Get user's quiz history
export const getUserQuizHistory = async (userId: string): Promise<QuizAttempt[]> => {
  try {
    const attemptsRef = collection(db, 'users', userId, 'quiz_attempts');
    const querySnapshot = await getDocs(attemptsRef);
    const attempts: QuizAttempt[] = [];

    querySnapshot.forEach((doc) => {
      attempts.push({ id: doc.id, ...doc.data() } as QuizAttempt);
    });

    // Sort by date descending
    return attempts.sort(
      (a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime()
    );
  } catch (error) {
    console.error('Error fetching quiz history:', error);
    return [];
  }
};

// Get user's statistics
export const getUserStats = async (userId: string) => {
  try {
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
      totalTime: Math.round(totalTime / 60), // Convert to minutes
    };
  } catch (error) {
    console.error('Error calculating stats:', error);
    return {
      totalAttempts: 0,
      averageAccuracy: 0,
      totalQuestions: 0,
      totalCorrect: 0,
      totalTime: 0,
    };
  }
};

// Load sample questions to Firestore (for initial setup)
export const loadSampleQuestionsToFirebase = async (): Promise<void> => {
  try {
    const questions = generateExtendedQuestions();
    const questionsRef = collection(db, 'questions');

    for (const question of questions) {
      await addDoc(questionsRef, question);
    }

    console.log(`Loaded ${questions.length} questions to Firebase`);
  } catch (error) {
    console.error('Error loading questions to Firebase:', error);
    throw error;
  }
};
