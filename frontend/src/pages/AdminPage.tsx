import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '@/components/Card'
import { Button } from '@/components/Button'
import { loadSampleQuestionsToFirebase, getAllQuestions } from '@/services/quizService'

export default function AdminPage() {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')
    const [questionCount, setQuestionCount] = useState(0)

    useEffect(() => {
        const loadCount = async () => {
            const questions = await getAllQuestions()
            setQuestionCount(questions.length)
        }
        loadCount()
    }, [])

    const handleLoadQuestions = async () => {
        setLoading(true)
        setMessage('')
        try {
            await loadSampleQuestionsToFirebase()
            const questions = await getAllQuestions()
            setQuestionCount(questions.length)
            setMessage(`✅ Successfully loaded ${questions.length} questions!`)
        } catch (error) {
            setMessage(`❌ Error: ${error instanceof Error ? error.message : 'Unknown error'}`)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
            <div className="max-w-2xl mx-auto">
                <Button variant="outline" onClick={() => navigate('/dashboard')} className="mb-6">
                    ← Back to Dashboard
                </Button>

                <Card>
                    <div className="space-y-6">
                        <div className="text-center">
                            <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
                            <p className="text-gray-600 mt-2">Manage the question database</p>
                        </div>

                        <div className="bg-blue-50 p-4 rounded-lg text-center">
                            <p className="text-sm text-gray-600">Current Questions in Database</p>
                            <p className="text-4xl font-bold text-blue-600 mt-2">{questionCount}</p>
                        </div>

                        {message && (
                            <div className={`p-4 rounded-lg ${message.includes('✅') ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
                                }`}>
                                {message}
                            </div>
                        )}

                        <Button
                            variant="primary"
                            size="lg"
                            className="w-full"
                            onClick={handleLoadQuestions}
                            loading={loading}
                        >
                            {loading ? 'Loading Questions...' : '📚 Load Sample Questions'}
                        </Button>

                        <p className="text-sm text-gray-500 text-center">
                            This will generate 500+ sample questions for testing purposes.
                            Data is stored in your browser's localStorage.
                        </p>
                    </div>
                </Card>
            </div>
        </div>
    )
}
