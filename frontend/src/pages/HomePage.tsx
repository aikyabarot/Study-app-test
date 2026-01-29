import { Link } from 'react-router-dom'
import { Button } from '../components/Button'

export default function HomePage() {
    return (
        <div className="min-h-screen flex items-center justify-center p-8">
            <div className="max-w-2xl mx-auto text-center space-y-8">
                <div className="space-y-4">
                    <h1 className="text-5xl font-bold text-gray-900">
                        🩺 NEET PG + AIMS
                        <span className="block text-blue-600">Exam Prep Platform</span>
                    </h1>
                    <p className="text-xl text-gray-600">
                        Master your medical entrance exams with our comprehensive question bank,
                        progress tracking, and personalized study plans.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                    <div className="bg-white p-6 rounded-xl shadow-md">
                        <div className="text-3xl mb-2">📚</div>
                        <h3 className="font-semibold text-gray-900">500+ Questions</h3>
                        <p className="text-sm text-gray-600">Comprehensive question bank covering all subjects</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-md">
                        <div className="text-3xl mb-2">📊</div>
                        <h3 className="font-semibold text-gray-900">Track Progress</h3>
                        <p className="text-sm text-gray-600">Monitor your performance and identify weak areas</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-md">
                        <div className="text-3xl mb-2">🎯</div>
                        <h3 className="font-semibold text-gray-900">Smart Learning</h3>
                        <p className="text-sm text-gray-600">Personalized study recommendations</p>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/login">
                        <Button variant="primary" size="lg" className="w-full sm:w-auto px-8">
                            Login
                        </Button>
                    </Link>
                    <Link to="/signup">
                        <Button variant="secondary" size="lg" className="w-full sm:w-auto px-8">
                            Sign Up
                        </Button>
                    </Link>
                </div>

                <p className="text-sm text-gray-500">
                    Start your journey to medical excellence today!
                </p>
            </div>
        </div>
    )
}
