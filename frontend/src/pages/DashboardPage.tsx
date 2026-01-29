import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { Card } from '@/components/Card'
import { Button } from '@/components/Button'
import { logOut } from '@/services/authService'

export default function DashboardPage() {
    const { user } = useAuth()
    const navigate = useNavigate()

    const handleLogout = async () => {
        await logOut()
        navigate('/login')
    }

    const aimsDate = new Date('2026-05-31')
    const neetDate = new Date('2026-08-31')
    const today = new Date()

    const daysTillAims = Math.ceil((aimsDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    const daysTillNeet = Math.ceil((neetDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-4xl font-bold text-gray-900">Welcome, {user?.name || 'Student'}! 👋</h1>
                        <p className="text-gray-600 mt-2">Your personalized exam preparation dashboard</p>
                    </div>
                    <Button variant="outline" onClick={handleLogout}>
                        Logout
                    </Button>
                </div>

                {/* Key Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <Card>
                        <div className="text-center">
                            <p className="text-gray-600 text-sm">Current Streak</p>
                            <p className="text-3xl font-bold text-blue-600 mt-2">{user?.streak || 0}</p>
                            <p className="text-xs text-gray-500 mt-1">🔥 days</p>
                        </div>
                    </Card>

                    <Card>
                        <div className="text-center">
                            <p className="text-gray-600 text-sm">Days to AIMS</p>
                            <p className="text-3xl font-bold text-green-600 mt-2">{daysTillAims}</p>
                            <p className="text-xs text-gray-500 mt-1">May 31, 2026</p>
                        </div>
                    </Card>

                    <Card>
                        <div className="text-center">
                            <p className="text-gray-600 text-sm">Days to NEET PG</p>
                            <p className="text-3xl font-bold text-purple-600 mt-2">{daysTillNeet}</p>
                            <p className="text-xs text-gray-500 mt-1">August 31, 2026</p>
                        </div>
                    </Card>

                    <Card>
                        <div className="text-center">
                            <p className="text-gray-600 text-sm">Questions Solved</p>
                            <p className="text-3xl font-bold text-orange-600 mt-2">0</p>
                            <p className="text-xs text-gray-500 mt-1">This week</p>
                        </div>
                    </Card>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Quick Actions */}
                    <Card className="lg:col-span-2">
                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold text-gray-900">Quick Actions</h2>
                            <div className="grid grid-cols-2 gap-3">
                                <Button
                                    variant="primary"
                                    className="w-full"
                                    onClick={() => navigate('/quiz')}
                                >
                                    📝 Start Quiz
                                </Button>
                                <Button
                                    variant="primary"
                                    className="w-full"
                                    onClick={() => navigate('/progress')}
                                >
                                    📊 View Progress
                                </Button>
                                <Button variant="secondary" className="w-full">
                                    🤖 AI Tutor
                                </Button>
                                <Button variant="secondary" className="w-full">
                                    ❓ Doubts
                                </Button>
                            </div>
                        </div>
                    </Card>

                    {/* Study Stats */}
                    <Card header={<h3 className="font-bold">This Week</h3>}>
                        <div className="space-y-3">
                            <div>
                                <p className="text-sm text-gray-600">Questions</p>
                                <p className="text-2xl font-bold text-blue-600">0/100</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Accuracy</p>
                                <p className="text-2xl font-bold text-green-600">0%</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Topics</p>
                                <p className="text-2xl font-bold text-purple-600">0/50</p>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Recent Topics */}
                <Card className="mt-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Recommended Topics</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {['Anatomy', 'Physiology', 'Pharmacology'].map((topic) => (
                            <div key={topic} className="p-4 border border-gray-200 rounded-lg hover:bg-blue-50 cursor-pointer">
                                <p className="font-semibold text-gray-900">{topic}</p>
                                <p className="text-sm text-gray-600 mt-1">0 questions done</p>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    )
}
