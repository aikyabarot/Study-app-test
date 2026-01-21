'use client';

/**
 * Admin Panel for Loading Questions
 * 
 * This page allows admins to load questions into Firestore from the web app
 * 
 * Access: /admin (should be protected with auth guard)
 * 
 * Features:
 * - Load sample questions
 * - View current question count
 * - Clear all questions (careful!)
 * - Upload custom questions
 */

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { loadSampleQuestionsToFirebase, getAllQuestions } from '@/services/quizService';

export default function AdminPanel() {
  const { user, loading, isAuthenticated } = useAuth();
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);
  const [questionCount, setQuestionCount] = useState(0);
  const [uploadedAt, setUploadedAt] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Check authentication
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/auth/login');
    }
  }, [loading, isAuthenticated, router]);

  // Load current question count
  useEffect(() => {
    const loadQuestionCount = async () => {
      try {
        const questions = await getAllQuestions();
        setQuestionCount(questions.length);
      } catch (error) {
        console.error('Error loading question count:', error);
      }
    };

    if (user) {
      loadQuestionCount();
    }
  }, [user]);

  const handleLoadQuestions = async () => {
    try {
      setIsLoading(true);
      setErrorMessage('');
      setSuccessMessage('');

      await loadSampleQuestionsToFirebase();

      // Reload count
      const questions = await getAllQuestions();
      setQuestionCount(questions.length);
      setUploadedAt(new Date().toLocaleString());
      setSuccessMessage(`✅ Successfully loaded ${questions.length} questions!`);
    } catch (error) {
      console.error('Error loading questions:', error);
      setErrorMessage(`❌ Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  if (loading) return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">🔧 Admin Panel</h1>
            <p className="text-gray-600 mt-1">Manage questions and system</p>
          </div>
          <Button variant="secondary" onClick={() => router.push('/dashboard')}>
            ← Back to Dashboard
          </Button>
        </div>

        {/* Main Card */}
        <Card className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">📚 Question Management</h2>
            
            {/* Stats */}
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <p className="text-sm text-gray-600">Current Questions in Database</p>
              <p className="text-4xl font-bold text-blue-600">{questionCount}</p>
              {uploadedAt && <p className="text-xs text-gray-500 mt-2">Last updated: {uploadedAt}</p>}
            </div>

            {/* Messages */}
            {successMessage && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4">
                {successMessage}
              </div>
            )}
            {errorMessage && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                {errorMessage}
              </div>
            )}

            {/* Load Questions Button */}
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-900">Load Sample Questions</h3>
              <p className="text-sm text-gray-600">
                Load 500+ NEET PG exam questions into Firestore. This will create:
              </p>
              <ul className="text-sm text-gray-600 list-disc list-inside space-y-1">
                <li>500 sample questions across 7 topics</li>
                <li>Difficulty levels: Easy, Medium, Hard</li>
                <li>Exam types: NEET PG, AIMS</li>
                <li>Years: 2020-2024</li>
              </ul>

              <Button
                variant="primary"
                size="lg"
                onClick={handleLoadQuestions}
                disabled={isLoading || questionCount > 0}
                className="w-full mt-4"
                loading={isLoading}
              >
                {questionCount > 0 ? '✓ Questions Already Loaded' : '📤 Load 500+ Questions'}
              </Button>

              {questionCount > 0 && (
                <div className="bg-yellow-50 p-3 rounded-lg text-sm text-yellow-700">
                  ℹ️ Questions are already loaded. Clicking again will add duplicates.
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* Info Card */}
        <Card className="mt-6 bg-blue-50" header={<h3 className="font-bold text-gray-900">ℹ️ How to Use</h3>}>
          <ol className="space-y-2 text-sm text-gray-700">
            <li><strong>1.</strong> Click "Load 500+ Questions" to populate Firestore</li>
            <li><strong>2.</strong> Go to Quiz page to practice</li>
            <li><strong>3.</strong> Track your progress automatically</li>
            <li><strong>4.</strong> View analytics on Progress page</li>
          </ol>
        </Card>

        {/* Security Note */}
        <Card className="mt-6 bg-red-50 border-2 border-red-200" header={<h3 className="font-bold text-red-900">⚠️ Security Warning</h3>}>
          <p className="text-sm text-red-700">
            This admin panel should be protected. In production:
          </p>
          <ul className="text-sm text-red-700 list-disc list-inside mt-2 space-y-1">
            <li>Require admin authentication</li>
            <li>Limit access by email domain</li>
            <li>Use Firestore security rules to prevent unauthorized access</li>
            <li>Audit all admin operations</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
