import React from 'react'
import { Card } from './Card'
import { Button } from './Button'

interface QuizResultsProps {
  questionsAttempted: number
  correctAnswers: number
  totalQuestions: number
  timeSpent: number
  onRetake: () => void
  onViewProgress: () => void
}

export const QuizResults: React.FC<QuizResultsProps> = ({
  questionsAttempted,
  correctAnswers,
  totalQuestions,
  timeSpent,
  onRetake,
  onViewProgress,
}) => {
  const accuracy = totalQuestions > 0 ? (correctAnswers / totalQuestions) * 100 : 0

  const getPerformanceMessage = () => {
    if (accuracy >= 80) return '🎉 Excellent! Keep up the great work!'
    if (accuracy >= 60) return '👍 Good effort! Review weak areas for next time.'
    if (accuracy >= 40) return "📚 Keep practicing! You're improving."
    return "💪 Don't give up! More practice will help."
  }

  const getPerformanceColor = () => {
    if (accuracy >= 80) return 'text-green-600'
    if (accuracy >= 60) return 'text-blue-600'
    if (accuracy >= 40) return 'text-yellow-600'
    return 'text-orange-600'
  }

  const minutes = Math.floor(timeSpent / 60)
  const seconds = timeSpent % 60

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Results Card */}
        <Card className="w-full">
          <div className="space-y-8">
            {/* Score Circle */}
            <div className="flex justify-center">
              <div className="relative w-40 h-40">
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: `conic-gradient(
                      ${accuracy >= 80 ? '#22c55e' : accuracy >= 60 ? '#3b82f6' : accuracy >= 40 ? '#eab308' : '#f97316'} ${accuracy * 3.6}deg, 
                      #e5e7eb ${accuracy * 3.6}deg
                    )`,
                  }}
                />
                <div className="absolute inset-2 flex items-center justify-center bg-white rounded-full">
                  <div className="text-center">
                    <p className={`text-5xl font-bold ${getPerformanceColor()}`}>{Math.round(accuracy)}%</p>
                    <p className="text-gray-600 text-sm">Accuracy</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Performance Message */}
            <div className="text-center">
              <p className={`text-xl font-semibold ${getPerformanceColor()}`}>
                {getPerformanceMessage()}
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg text-center">
                <p className="text-gray-600 text-sm">Questions Correct</p>
                <p className="text-3xl font-bold text-blue-600 mt-2">
                  {correctAnswers}/{questionsAttempted}
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg text-center">
                <p className="text-gray-600 text-sm">Time Spent</p>
                <p className="text-3xl font-bold text-green-600 mt-2">
                  {minutes}m {seconds}s
                </p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg text-center">
                <p className="text-gray-600 text-sm">Avg Time/Q</p>
                <p className="text-3xl font-bold text-purple-600 mt-2">
                  {questionsAttempted > 0 ? Math.round(timeSpent / questionsAttempted) : 0}s
                </p>
              </div>
            </div>

            {/* Analysis */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-3">Summary</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ Attempted: <span className="font-semibold">{questionsAttempted} questions</span></li>
                <li>✓ Correct: <span className="font-semibold text-green-600">{correctAnswers} answers</span></li>
                <li>✓ Incorrect: <span className="font-semibold text-red-600">{questionsAttempted - correctAnswers} answers</span></li>
                <li>✓ Time: <span className="font-semibold">{minutes} minutes {seconds} seconds</span></li>
              </ul>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-4">
              <Button variant="secondary" onClick={onRetake} className="w-full">
                📚 Retake Quiz
              </Button>
              <Button
                variant="primary"
                onClick={onViewProgress}
                className="w-full"
              >
                📈 View Progress
              </Button>
            </div>
          </div>
        </Card>

        {/* Tips Section */}
        <Card header={<h3 className="font-bold text-gray-900">Tips for Better Performance</h3>}>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>📖 Review incorrect answers and read the explanations</li>
            <li>📝 Take notes on weak topics</li>
            <li>🔄 Practice similar questions multiple times</li>
            <li>⏱️ Work on improving your speed while maintaining accuracy</li>
            <li>💪 Practice regularly to build consistency</li>
          </ul>
        </Card>
      </div>
    </div>
  )
}
