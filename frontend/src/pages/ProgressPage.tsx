import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { Card } from '@/components/Card'
import { Button } from '@/components/Button'
import { getUserProgress, UserProgress } from '@/services/progressService'
import { getUserQuizHistory, QuizAttempt } from '@/services/quizService'

export default function ProgressPage() {
    const { user } = useAuth()
    const navigate = useNavigate()
    const [userProgress, setUserProgress] = useState<UserProgress | null>(null)
    const [quizHistory, setQuizHistory] = useState<QuizAttempt[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const loadData = async () => {
            if (!user) return
            try {
                const progress = await getUserProgress(user.uid)
                setUserProgress(progress)
                const history = await getUserQuizHistory(user.uid)
                setQuizHistory(history)
            } catch (error) {
                console.error('Error loading progress:', error)
            } finally {
                setLoading(false)
            }
        }
        loadData()
    }, [user])

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-xl text-gray-600">Loading progress...</p>
            </div>
        )
    }

    const accuracy = userProgress && userProgress.totalQuestionsAttempted > 0
        ? Math.round((userProgress.correctAnswers / userProgress.totalQuestionsAttempted) * 100)
        : 0

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
            <div className="max-w-4xl mx-auto">
                <Button variant="outline" onClick={() => navigate('/dashboard')} className="mb-6">
                    ← Back to Dashboard
                </Button>

                <h1 className="text-3xl font-bold text-gray-900 mb-6">Your Progress</h1>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <Card>
                        <div className="text-center">
                            <p className="text-gray-600 text-sm">Total Questions</p>
                            <p className="text-3xl font-bold text-blue-600 mt-2">
                                {userProgress?.totalQuestionsAttempted || 0}
                            </p>
                        </div>
                    </Card>

                    <Card>
                        <div className="text-center">
                            <p className="text-gray-600 text-sm">Correct Answers</p>
                            <p className="text-3xl font-bold text-green-600 mt-2">
                                {userProgress?.correctAnswers || 0}
                            </p>
                        </div>
                    </Card>

                    <Card>
                        <div className="text-center">
                            <p className="text-gray-600 text-sm">Accuracy</p>
                            <p className="text-3xl font-bold text-purple-600 mt-2">{accuracy}%</p>
                        </div>
                    </Card>

                    <Card>
                        <div className="text-center">
                            <p className="text-gray-600 text-sm">Current Streak</p>
                            <p className="text-3xl font-bold text-orange-600 mt-2">
                                {userProgress?.currentStreak || 0} 🔥
                            </p>
                        </div>
                    </Card>
                </div>

                {/* Recent Quizzes */}
                <Card>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Quiz Attempts</h2>
                    {quizHistory.length === 0 ? (
                        <div className="text-center py-8">
                            <p className="text-gray-500">No quiz attempts yet</p>
                            <Button
                                variant="primary"
                                className="mt-4"
                                onClick={() => navigate('/quiz')}
                            >
                                Take Your First Quiz
                            </Button>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b">
                                        <th className="text-left py-2 px-4">Date</th>
                                        <th className="text-left py-2 px-4">Questions</th>
                                        <th className="text-left py-2 px-4">Score</th>
                                        <th className="text-left py-2 px-4">Time</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {quizHistory.slice(0, 10).map((attempt) => (
                                        <tr key={attempt.id} className="border-b hover:bg-gray-50">
                                            <td className="py-2 px-4">
                                                {new Date(attempt.startTime).toLocaleDateString()}
                                            </td>
                                            <td className="py-2 px-4">{attempt.questionsAttempted}</td>
                                            <td className="py-2 px-4">
                                                <span className={`font-medium ${attempt.accuracy >= 70 ? 'text-green-600' :
                                                        attempt.accuracy >= 50 ? 'text-yellow-600' : 'text-red-600'
                                                    }`}>
                                                    {Math.round(attempt.accuracy)}%
                                                </span>
                                            </td>
                                            <td className="py-2 px-4">{Math.round(attempt.timeSpent / 60)}m</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    )
}
