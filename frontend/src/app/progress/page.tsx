'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import {
  getUserProgress,
  getTopicAccuracy,
  getStreakInfo,
  calculateStats,
  UserProgress,
} from '@/services/progressService';
import { getUserQuizHistory, QuizAttempt } from '@/services/quizService';

export default function ProgressPage() {
  const { user, loading, isAuthenticated } = useAuth();
  const router = useRouter();

  const [userProgress, setUserProgress] = useState<UserProgress | null>(null);
  const [topicAccuracy, setTopicAccuracy] = useState<Record<string, number>>({});
  const [streakInfo, setStreakInfo] = useState<{ currentStreak: number; maxStreak: number; lastStudyDate: string | null }>({
    currentStreak: 0,
    maxStreak: 0,
    lastStudyDate: null,
  });
  const [stats, setStats] = useState<any>(null);
  const [quizHistory, setQuizHistory] = useState<QuizAttempt[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/auth/login');
    }
  }, [loading, isAuthenticated, router]);

  useEffect(() => {
    if (!user) return;

    const loadProgressData = async () => {
      try {
        setLoadingData(true);
        const [progress, topics, streak, allStats, history] = await Promise.all([
          getUserProgress(user.uid),
          getTopicAccuracy(user.uid),
          getStreakInfo(user.uid),
          calculateStats(user.uid),
          getUserQuizHistory(user.uid),
        ]);

        setUserProgress(progress);
        setTopicAccuracy(topics);
        setStreakInfo(streak);
        setStats(allStats);
        setQuizHistory(history.slice(0, 10)); // Last 10 attempts
      } catch (error) {
        console.error('Error loading progress data:', error);
      } finally {
        setLoadingData(false);
      }
    };

    loadProgressData();
  }, [user]);

  if (loading || loadingData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <div className="text-center space-y-4">
            <div className="animate-spin">
              <p className="text-4xl">⏳</p>
            </div>
            <p className="text-xl text-gray-600">Loading Progress Data...</p>
          </div>
        </Card>
      </div>
    );
  }

  if (!isAuthenticated || !userProgress) return null;

  const overallAccuracy = userProgress.accuracy || 0;
  const accuracyColor =
    overallAccuracy >= 80 ? 'text-green-600' : overallAccuracy >= 60 ? 'text-yellow-600' : 'text-red-600';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📊 Your Progress Dashboard</h1>
            <p className="text-gray-600 mt-1">Track your NEET PG exam preparation journey</p>
          </div>
          <div className="space-y-2">
            <Button onClick={() => router.push('/dashboard')} variant="secondary">
              ← Back to Dashboard
            </Button>
            <Button onClick={() => router.push('/quiz')} variant="primary">
              📝 Take Another Quiz
            </Button>
          </div>
        </div>

        {/* Overall Stats - Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Accuracy Card */}
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-300">
            <div className="text-center space-y-3">
              <div className={`text-5xl font-bold ${accuracyColor}`}>{Math.round(overallAccuracy)}%</div>
              <p className="text-sm font-semibold text-gray-700">Overall Accuracy</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all ${
                    overallAccuracy >= 80
                      ? 'bg-green-500'
                      : overallAccuracy >= 60
                        ? 'bg-yellow-500'
                        : 'bg-red-500'
                  }`}
                  style={{ width: `${overallAccuracy}%` }}
                />
              </div>
            </div>
          </Card>

          {/* Streak Card */}
          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-2 border-orange-300">
            <div className="text-center space-y-3">
              <div className="text-5xl font-bold text-orange-600">{streakInfo.currentStreak}</div>
              <p className="text-sm font-semibold text-gray-700">Current Streak 🔥</p>
              <p className="text-xs text-gray-600">Max: {streakInfo.maxStreak}</p>
            </div>
          </Card>

          {/* Questions Attempted */}
          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-300">
            <div className="text-center space-y-3">
              <div className="text-5xl font-bold text-purple-600">{userProgress.totalQuestionsAttempted}</div>
              <p className="text-sm font-semibold text-gray-700">Questions Attempted</p>
              <p className="text-xs text-gray-600">Correct: {userProgress.correctAnswers}</p>
            </div>
          </Card>

          {/* Correct Answers */}
          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-300">
            <div className="text-center space-y-3">
              <div className="text-5xl font-bold text-green-600">{userProgress.correctAnswers}</div>
              <p className="text-sm font-semibold text-gray-700">Correct Answers</p>
              <p className="text-xs text-gray-600">
                {((userProgress.correctAnswers / userProgress.totalQuestionsAttempted) * 100).toFixed(1)}%
              </p>
            </div>
          </Card>
        </div>

        {/* Detailed Statistics */}
        {stats && (
          <Card header={<h2 className="text-xl font-bold text-gray-900">📈 Detailed Statistics</h2>}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-600">Total Quizzes</p>
                <p className="text-2xl font-bold text-blue-600">{stats.totalAttempts || 0}</p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <p className="text-sm text-gray-600">Best Accuracy</p>
                <p className="text-2xl font-bold text-green-600">{stats.bestAccuracy ? Math.round(stats.bestAccuracy) : 0}%</p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <p className="text-sm text-gray-600">Total Time</p>
                <p className="text-2xl font-bold text-purple-600">
                  {Math.floor((stats.totalTimeSpent || 0) / 3600)}h {Math.floor(((stats.totalTimeSpent || 0) % 3600) / 60)}m
                </p>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <p className="text-sm text-gray-600">Avg Time/Question</p>
                <p className="text-2xl font-bold text-orange-600">
                  {stats.totalAttempts ? Math.round((stats.totalTimeSpent || 0) / (stats.totalAttempts * 10)) : 0}s
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Topic-wise Accuracy */}
        {Object.keys(topicAccuracy).length > 0 && (
          <Card header={<h2 className="text-xl font-bold text-gray-900">🎯 Topic-wise Performance</h2>}>
            <div className="space-y-3">
              {Object.entries(topicAccuracy).map(([topic, accuracy]) => (
                <div key={topic}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700 capitalize">{topic.replace(/-/g, ' ')}</span>
                    <span className={`text-sm font-bold ${accuracy >= 70 ? 'text-green-600' : accuracy >= 50 ? 'text-yellow-600' : 'text-red-600'}`}>
                      {Math.round(accuracy)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        accuracy >= 70 ? 'bg-green-500' : accuracy >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Last 10 Quiz Attempts */}
        {quizHistory.length > 0 && (
          <Card header={<h2 className="text-xl font-bold text-gray-900">📝 Recent Quiz Attempts</h2>}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-2 px-3 font-semibold text-gray-700">Date</th>
                    <th className="text-left py-2 px-3 font-semibold text-gray-700">Topic</th>
                    <th className="text-right py-2 px-3 font-semibold text-gray-700">Questions</th>
                    <th className="text-right py-2 px-3 font-semibold text-gray-700">Correct</th>
                    <th className="text-right py-2 px-3 font-semibold text-gray-700">Accuracy</th>
                    <th className="text-right py-2 px-3 font-semibold text-gray-700">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {quizHistory.map((attempt, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-2 px-3 text-gray-600">
                        {new Date(attempt.startTime || '').toLocaleDateString()}
                      </td>
                      <td className="py-2 px-3 text-gray-600 capitalize">{attempt.topicId || 'Mixed'}</td>
                      <td className="py-2 px-3 text-right text-gray-600">{attempt.questionsAttempted}</td>
                      <td className="py-2 px-3 text-right text-green-600 font-semibold">{attempt.correctAnswers}</td>
                      <td className="py-2 px-3 text-right">
                        <span
                          className={`font-bold ${
                            attempt.accuracy >= 70 ? 'text-green-600' : attempt.accuracy >= 50 ? 'text-yellow-600' : 'text-red-600'
                          }`}
                        >
                          {Math.round(attempt.accuracy)}%
                        </span>
                      </td>
                      <td className="py-2 px-3 text-right text-gray-600">
                        {Math.floor(attempt.timeSpent / 60)}m {attempt.timeSpent % 60}s
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {/* Improvement Tips */}
        <Card header={<h2 className="text-xl font-bold text-gray-900">💡 Personalized Tips</h2>} className="bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="space-y-3">
            {overallAccuracy < 60 && (
              <div className="flex gap-3">
                <span className="text-2xl">📚</span>
                <div>
                  <p className="font-semibold text-gray-900">Focus on Weak Topics</p>
                  <p className="text-sm text-gray-600">Review topics where your accuracy is below 50%. Start with fundamentals.</p>
                </div>
              </div>
            )}
            {streakInfo.currentStreak < 5 && (
              <div className="flex gap-3">
                <span className="text-2xl">🔥</span>
                <div>
                  <p className="font-semibold text-gray-900">Build Your Streak</p>
                  <p className="text-sm text-gray-600">Try to study daily to build a consistent streak. You're on day {streakInfo.currentStreak}.</p>
                </div>
              </div>
            )}
            {userProgress.totalQuestionsAttempted < 100 && (
              <div className="flex gap-3">
                <span className="text-2xl">✍️</span>
                <div>
                  <p className="font-semibold text-gray-900">Practice More Questions</p>
                  <p className="text-sm text-gray-600">Aim for at least 100 questions attempted for a better overall assessment.</p>
                </div>
              </div>
            )}
            <div className="flex gap-3">
              <span className="text-2xl">⏰</span>
              <div>
                <p className="font-semibold text-gray-900">Practice Under Time Pressure</p>
                <p className="text-sm text-gray-600">Focus on accuracy first, then speed. Aim for ~90-120 seconds per question.</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
