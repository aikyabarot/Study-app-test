// Simple local progress service - No Firebase required
// Uses localStorage to track user progress

export interface UserProgress {
  userId: string;
  totalQuestionsAttempted: number;
  correctAnswers: number;
  currentStreak: number;
  maxStreak: number;
  lastStudyDate: string | null;
  topicsStudied: Record<string, {
    attempted: number;
    correct: number;
    lastStudied: string;
  }>;
  weeklyGoal: number;
  questionsThisWeek: number;
}

const PROGRESS_KEY = 'neet_pg_user_progress';

// Default progress for new users
const getDefaultProgress = (userId: string): UserProgress => ({
  userId,
  totalQuestionsAttempted: 0,
  correctAnswers: 0,
  currentStreak: 0,
  maxStreak: 0,
  lastStudyDate: null,
  topicsStudied: {},
  weeklyGoal: 50,
  questionsThisWeek: 0,
});

// Get user progress from localStorage
export const getUserProgress = async (userId: string): Promise<UserProgress> => {
  if (typeof window === 'undefined') return getDefaultProgress(userId);

  const stored = localStorage.getItem(PROGRESS_KEY);
  if (stored) {
    try {
      return JSON.parse(stored) as UserProgress;
    } catch {
      // If parse fails, return default
    }
  }

  return getDefaultProgress(userId);
};

// Update progress after a quiz
export const updateProgressAfterQuiz = async (
  userId: string,
  questionsAttempted: number,
  correctAnswers: number,
  topicId?: string
): Promise<void> => {
  if (typeof window === 'undefined') return;

  const progress = await getUserProgress(userId);
  const today = new Date().toISOString().split('T')[0];

  // Update totals
  progress.totalQuestionsAttempted += questionsAttempted;
  progress.correctAnswers += correctAnswers;
  progress.questionsThisWeek += questionsAttempted;

  // Update streak
  const lastDate = progress.lastStudyDate;
  if (lastDate) {
    const lastStudy = new Date(lastDate);
    const todayDate = new Date(today);
    const diffDays = Math.floor((todayDate.getTime() - lastStudy.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      // Consecutive day - increase streak
      progress.currentStreak += 1;
    } else if (diffDays > 1) {
      // Streak broken
      progress.currentStreak = 1;
    }
    // Same day - no change to streak
  } else {
    // First study day
    progress.currentStreak = 1;
  }

  // Update max streak
  if (progress.currentStreak > progress.maxStreak) {
    progress.maxStreak = progress.currentStreak;
  }

  progress.lastStudyDate = today;

  // Update topic stats
  if (topicId) {
    if (!progress.topicsStudied[topicId]) {
      progress.topicsStudied[topicId] = {
        attempted: 0,
        correct: 0,
        lastStudied: today,
      };
    }
    progress.topicsStudied[topicId].attempted += questionsAttempted;
    progress.topicsStudied[topicId].correct += correctAnswers;
    progress.topicsStudied[topicId].lastStudied = today;
  }

  // Save to localStorage
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
};

// Get topic-wise accuracy
export const getTopicAccuracy = async (userId: string): Promise<Record<string, number>> => {
  const progress = await getUserProgress(userId);
  const accuracy: Record<string, number> = {};

  for (const [topicId, stats] of Object.entries(progress.topicsStudied)) {
    if (stats.attempted > 0) {
      accuracy[topicId] = Math.round((stats.correct / stats.attempted) * 100);
    }
  }

  return accuracy;
};

// Get streak info
export const getStreakInfo = async (userId: string): Promise<{ current: number; max: number }> => {
  const progress = await getUserProgress(userId);
  return {
    current: progress.currentStreak,
    max: progress.maxStreak,
  };
};

// Calculate stats from progress
export const calculateStats = async (userId: string) => {
  const progress = await getUserProgress(userId);

  return {
    totalQuestionsAttempted: progress.totalQuestionsAttempted,
    correctAnswers: progress.correctAnswers,
    accuracy: progress.totalQuestionsAttempted > 0
      ? Math.round((progress.correctAnswers / progress.totalQuestionsAttempted) * 100)
      : 0,
    currentStreak: progress.currentStreak,
    maxStreak: progress.maxStreak,
    topicsStudied: Object.keys(progress.topicsStudied).length,
    weeklyProgress: progress.questionsThisWeek,
    weeklyGoal: progress.weeklyGoal,
  };
};
