import { db } from './firebase';
import { doc, setDoc, getDoc, updateDoc, increment } from 'firebase/firestore';

export interface UserProgress {
  uid: string;
  totalQuestionsAttempted: number;
  correctAnswers: number;
  currentStreak: number;
  maxStreak: number;
  lastStudyDate: string;
  accuracy: number;
  topicProgress: Record<
    string,
    {
      questionsAttempted: number;
      correctAnswers: number;
      accuracy: number;
      lastAttempted: string;
    }
  >;
  updatedAt: string;
}

// Get or create user progress
export const getUserProgress = async (uid: string): Promise<UserProgress> => {
  try {
    const progressRef = doc(db, 'user_progress', uid);
    const progressDoc = await getDoc(progressRef);

    if (progressDoc.exists()) {
      return progressDoc.data() as UserProgress;
    }

    // Create new progress record
    const newProgress: UserProgress = {
      uid,
      totalQuestionsAttempted: 0,
      correctAnswers: 0,
      currentStreak: 0,
      maxStreak: 0,
      lastStudyDate: new Date().toISOString(),
      accuracy: 0,
      topicProgress: {},
      updatedAt: new Date().toISOString(),
    };

    await setDoc(progressRef, newProgress);
    return newProgress;
  } catch (error) {
    console.error('Error getting user progress:', error);
    throw error;
  }
};

// Update progress after a quiz attempt
export const updateProgressAfterQuiz = async (
  uid: string,
  topicId: string | undefined,
  questionsAttempted: number,
  correctAnswers: number
): Promise<void> => {
  try {
    const progressRef = doc(db, 'user_progress', uid);
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();

    // Get current progress
    const currentProgress = await getUserProgress(uid);
    const lastStudyDate = new Date(currentProgress.lastStudyDate).toDateString();

    // Calculate streak
    let currentStreak = currentProgress.currentStreak;
    if (lastStudyDate === today) {
      // Already studied today, maintain streak
      currentStreak = currentProgress.currentStreak;
    } else if (lastStudyDate === yesterday) {
      // Studied yesterday, increment streak
      currentStreak = currentProgress.currentStreak + 1;
    } else {
      // Broke the streak
      currentStreak = 1;
    }

    const maxStreak = Math.max(currentStreak, currentProgress.maxStreak);

    // Update overall progress
    const newTotalAttempted = currentProgress.totalQuestionsAttempted + questionsAttempted;
    const newTotalCorrect = currentProgress.correctAnswers + correctAnswers;
    const newAccuracy = newTotalAttempted > 0 ? (newTotalCorrect / newTotalAttempted) * 100 : 0;

    // Update topic progress if provided
    const topicProgress = { ...currentProgress.topicProgress };
    if (topicId) {
      const currentTopic = topicProgress[topicId] || {
        questionsAttempted: 0,
        correctAnswers: 0,
        accuracy: 0,
        lastAttempted: new Date().toISOString(),
      };

      const newTopicAttempted = currentTopic.questionsAttempted + questionsAttempted;
      const newTopicCorrect = currentTopic.correctAnswers + correctAnswers;
      const topicAccuracy = newTopicAttempted > 0 ? (newTopicCorrect / newTopicAttempted) * 100 : 0;

      topicProgress[topicId] = {
        questionsAttempted: newTopicAttempted,
        correctAnswers: newTopicCorrect,
        accuracy: topicAccuracy,
        lastAttempted: new Date().toISOString(),
      };
    }

    // Update document
    await updateDoc(progressRef, {
      totalQuestionsAttempted: newTotalAttempted,
      correctAnswers: newTotalCorrect,
      accuracy: Math.round(newAccuracy * 100) / 100,
      currentStreak,
      maxStreak,
      lastStudyDate: new Date().toISOString(),
      topicProgress,
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error updating progress:', error);
    throw error;
  }
};

// Get topic-wise accuracy
export const getTopicAccuracy = async (uid: string): Promise<Record<string, number>> => {
  try {
    const progress = await getUserProgress(uid);
    const topicAccuracy: Record<string, number> = {};

    Object.entries(progress.topicProgress).forEach(([topicId, data]) => {
      topicAccuracy[topicId] = Math.round(data.accuracy * 100) / 100;
    });

    return topicAccuracy;
  } catch (error) {
    console.error('Error getting topic accuracy:', error);
    return {};
  }
};

// Get streak info
export const getStreakInfo = async (
  uid: string
): Promise<{ currentStreak: number; maxStreak: number; lastStudyDate: string }> => {
  try {
    const progress = await getUserProgress(uid);
    return {
      currentStreak: progress.currentStreak,
      maxStreak: progress.maxStreak,
      lastStudyDate: progress.lastStudyDate,
    };
  } catch (error) {
    console.error('Error getting streak info:', error);
    return { currentStreak: 0, maxStreak: 0, lastStudyDate: new Date().toISOString() };
  }
};

// Calculate overall statistics
export const calculateStats = async (uid: string) => {
  try {
    const progress = await getUserProgress(uid);

    return {
      totalQuestionsAttempted: progress.totalQuestionsAttempted,
      correctAnswers: progress.correctAnswers,
      accuracy: progress.accuracy,
      currentStreak: progress.currentStreak,
      maxStreak: progress.maxStreak,
      lastStudyDate: progress.lastStudyDate,
      topicsStudied: Object.keys(progress.topicProgress).length,
    };
  } catch (error) {
    console.error('Error calculating stats:', error);
    return {
      totalQuestionsAttempted: 0,
      correctAnswers: 0,
      accuracy: 0,
      currentStreak: 0,
      maxStreak: 0,
      lastStudyDate: new Date().toISOString(),
      topicsStudied: 0,
    };
  }
};
