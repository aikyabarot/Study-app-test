/**
 * FIRESTORE DATABASE SCHEMA
 * 
 * Collections & Documents for NEET PG + AIMS Exam Prep Platform
 */

// 1. USERS Collection
export interface User {
  uid: string; // Firebase Auth UID
  email: string;
  name: string;
  avatar?: string;
  createdAt: string; // ISO timestamp
  exam: 'NEETPG' | 'AIMS' | 'BOTH';
  streak: number; // Consecutive days studied
  totalQuestionsAttempted: number;
  totalCorrect: number;
  averageAccuracy: number;
  targetScore?: number;
  notes?: string;
}

// 2. TOPICS Collection
export interface Topic {
  id: string;
  name: string; // e.g., "Anatomy: Cardiovascular System"
  subject: string; // e.g., "Anatomy", "Physiology", "Pharmacology"
  exam: 'NEETPG' | 'AIMS' | 'BOTH';
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  totalQuestions: number;
  createdAt: string;
  icon?: string; // emoji or icon name
}

// 3. QUESTIONS Collection
export interface Question {
  id: string;
  topicId: string; // Foreign key to Topics
  subject: string;
  text: string; // Question stem
  options: string[]; // Array of 4 options (A, B, C, D)
  correctOption: 0 | 1 | 2 | 3; // Index of correct answer
  explanation: string; // Detailed explanation
  difficulty: 'Easy' | 'Medium' | 'Hard';
  keywords: string[]; // For search
  exam: 'NEETPG' | 'AIMS' | 'BOTH';
  year?: number; // Year from past papers
  createdAt: string;
  updatedAt: string;
  image?: string; // URL to image if question has diagrams
}

// 4. USER_PROGRESS Collection (Document per User)
export interface UserProgress {
  uid: string; // Document ID = user's UID
  totalQuestionsAttempted: number;
  correctAnswers: number;
  currentStreak: number;
  maxStreak: number;
  lastStudyDate: string;
  accuracy: number;
  topicWiseProgress: TopicProgress[]; // Subcollection or array
  updatedAt: string;
}

export interface TopicProgress {
  topicId: string;
  questionsAttempted: number;
  correctAnswers: number;
  accuracy: number;
  lastAttempted: string;
  status: 'NotStarted' | 'InProgress' | 'Completed' | 'Mastered';
}

// 5. USER_RESPONSES Collection (Document per User)
export interface UserResponse {
  uid: string; // Document ID = user's UID
  // Subcollection: "responses" with documents per question attempt
  responses: QuestionResponse[];
}

export interface QuestionResponse {
  id: string; // Document ID = UUID
  questionId: string;
  topicId: string;
  selectedOption: 0 | 1 | 2 | 3;
  isCorrect: boolean;
  timeSpent: number; // seconds
  difficulty: 'Easy' | 'Medium' | 'Hard';
  markedForReview: boolean;
  reviewNote?: string;
  attemptDate: string;
  confidence: 1 | 2 | 3 | 4 | 5; // 1=very low, 5=very high
  studyPhase: 'Learning' | 'Practice' | 'Revision' | 'Mock';
}

// 6. QUIZZES Collection
export interface Quiz {
  id: string;
  title: string;
  description: string;
  topicId?: string;
  questionIds: string[]; // Array of question IDs
  duration: number; // minutes
  passingScore: number; // percentage
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Mixed';
  type: 'Topic' | 'Mock' | 'Custom' | 'Daily';
  exam: 'NEETPG' | 'AIMS' | 'BOTH';
  createdAt: string;
  updatedAt: string;
  createdBy: string; // admin or user ID
}

// 7. QUIZ_ATTEMPTS Collection (Document per User)
export interface QuizAttempt {
  uid: string; // Document ID = user's UID
  // Subcollection: "attempts" with documents per quiz attempt
  attempts: QuizAttemptDetail[];
}

export interface QuizAttemptDetail {
  id: string; // Document ID = UUID
  quizId: string;
  score: number;
  maxScore: number;
  accuracy: number; // percentage
  timeSpent: number; // seconds
  attemptDate: string;
  status: 'InProgress' | 'Completed' | 'Abandoned';
  responses: QuestionResponse[];
}

// 8. DOUBTS Collection
export interface Doubt {
  id: string;
  userId: string;
  questionId: string;
  questionText: string;
  doubtDescription: string;
  status: 'Open' | 'Answered' | 'Resolved';
  createdAt: string;
  updatedAt: string;
  upvotes: number;
  // Subcollection: "answers" with tutor responses
}

export interface DoubtAnswer {
  id: string;
  doubtId: string;
  answeredBy: string; // 'AI' or tutor user ID
  answerText: string;
  videoUrl?: string;
  imageUrl?: string;
  createdAt: string;
  upvotes: number;
  isAccepted: boolean;
}

// 9. STUDY_SESSIONS Collection (Document per User)
export interface StudySession {
  uid: string; // Document ID = user's UID
  // Subcollection: "sessions" with documents per study session
  sessions: StudySessionDetail[];
}

export interface StudySessionDetail {
  id: string; // Document ID = UUID
  startTime: string; // ISO timestamp
  endTime: string;
  duration: number; // minutes
  phase: 'Learning' | 'Practice' | 'Revision' | 'Mock';
  topicIds: string[]; // Topics studied
  questionsAttempted: number;
  correctAnswers: number;
  accuracy: number;
  notes: string;
}

// 10. GOALS Collection (Document per User)
export interface UserGoals {
  uid: string; // Document ID = user's UID
  exam: 'NEETPG' | 'AIMS' | 'BOTH';
  targetScore: number; // out of 300
  currentScore: number;
  deadline: string; // ISO date
  studyHoursPerDay: number;
  topicPriorities: Record<string, number>; // topicId -> priority (1-5)
  milestones: Milestone[];
  createdAt: string;
  updatedAt: string;
}

export interface Milestone {
  id: string;
  title: string;
  targetDate: string;
  targetScore: number;
  isCompleted: boolean;
  completedDate?: string;
}

// 11. NOTIFICATIONS Collection (Document per User)
export interface UserNotifications {
  uid: string; // Document ID = user's UID
  // Subcollection: "notifications" with documents per notification
  notifications: Notification[];
}

export interface Notification {
  id: string; // Document ID = UUID
  title: string;
  message: string;
  type: 'Reminder' | 'Achievement' | 'NewTopic' | 'QuizAvailable' | 'DoubtAnswered' | 'System';
  read: boolean;
  createdAt: string;
  actionUrl?: string;
  icon?: string;
}

// 12. ANALYTICS Collection (Global/Document per User)
export interface Analytics {
  uid: string; // Document ID = user's UID OR 'global' for global stats
  totalUsers: number;
  totalQuestionsAttempted: number;
  averageAccuracy: number;
  topPerformers: TopPerformer[];
  dailyActiveUsers: number;
  updatedAt: string;
}

export interface TopPerformer {
  userId: string;
  name: string;
  accuracy: number;
  rank: number;
}

/**
 * FIRESTORE INDEXES
 * 
 * For queries across collections:
 * - users: email (unique)
 * - questions: (topicId, difficulty), (exam, subject)
 * - userProgress: (userId, accuracy DESC), (userId, lastStudyDate DESC)
 * - userResponses: (userId, attemptDate DESC), (userId, questionId)
 * - quizzes: (type, exam), (exam, difficulty)
 * - doubts: (status, createdAt DESC), (questionId, status)
 * - studySessions: (userId, startTime DESC)
 */

/**
 * SECURITY RULES OVERVIEW
 * 
 * - Users can only access/modify their own documents
 * - Admin can create/update questions and topics
 * - Public read access to questions and topics
 * - AI tutor has write access to answers
 * - Real-time listeners on user's own data only
 */

export type { User, Topic, Question, UserProgress, UserResponse, Quiz, QuizAttempt, Doubt, StudySession, UserGoals, UserNotifications, Analytics };
