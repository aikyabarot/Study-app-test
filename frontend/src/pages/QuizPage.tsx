import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { Card } from '@/components/Card'
import { Button } from '@/components/Button'
import { QuestionCard } from '@/components/QuestionCard'
import { QuizResults } from '@/components/QuizResults'
import {
    getAllQuestions,
    getRandomQuestions,
    saveQuizAttempt,
    QuizQuestion,
    UserResponse
} from '@/services/quizService'
import { updateProgressAfterQuiz } from '@/services/progressService'

type QuizMode = 'select' | 'quiz' | 'results'

export default function QuizPage() {
    const { user } = useAuth()
    const navigate = useNavigate()

    const [mode, setMode] = useState<QuizMode>('select')
    const [questions, setQuestions] = useState<QuizQuestion[]>([])
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
    const [selectedOption, setSelectedOption] = useState<number | null>(null)
    const [responses, setResponses] = useState<UserResponse[]>([])
    const [quizStartTime, setQuizStartTime] = useState<number>(0)
    const [questionStartTime, setQuestionStartTime] = useState<number>(0)
    const [questionCount, setQuestionCount] = useState(10)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [correctAnswers, setCorrectAnswers] = useState(0)
    const [allQuestions, setAllQuestions] = useState<QuizQuestion[]>([])

    useEffect(() => {
        const loadQuestions = async () => {
            const qs = await getAllQuestions()
            setAllQuestions(qs)
        }
        loadQuestions()
    }, [])

    const handleStartQuiz = () => {
        const randomQuestions = getRandomQuestions(allQuestions, questionCount)
        const now = Date.now()
        setQuestions(randomQuestions)
        setCurrentQuestionIndex(0)
        setSelectedOption(null)
        setResponses([])
        setCorrectAnswers(0)
        setQuizStartTime(now)
        setQuestionStartTime(now)
        setMode('quiz')
    }

    const handleNextQuestion = () => {
        if (selectedOption === null) return

        const currentQuestion = questions[currentQuestionIndex]
        const isCorrect = selectedOption === currentQuestion.correctOption

        const response: UserResponse = {
            questionId: currentQuestion.id,
            selectedOption: selectedOption as 0 | 1 | 2 | 3,
            isCorrect,
            timeSpent: Math.round((Date.now() - questionStartTime) / 1000),
            timestamp: new Date().toISOString(),
        }

        const newResponses = [...responses, response]
        setResponses(newResponses)

        if (isCorrect) {
            setCorrectAnswers(correctAnswers + 1)
        }

        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1)
            setSelectedOption(null)
            setQuestionStartTime(Date.now())
        } else {
            handleQuizComplete(newResponses)
        }
    }

    const handleQuizComplete = async (finalResponses: UserResponse[]) => {
        setMode('results')
        setIsSubmitting(true)

        try {
            const totalTime = Math.round((Date.now() - quizStartTime) / 1000)
            const correct = finalResponses.filter(r => r.isCorrect).length

            if (user) {
                await saveQuizAttempt(user.uid, {
                    userId: user.uid,
                    questionsAttempted: questions.length,
                    correctAnswers: correct,
                    accuracy: (correct / questions.length) * 100,
                    timeSpent: totalTime,
                    responses: finalResponses,
                    startTime: new Date(quizStartTime).toISOString(),
                    endTime: new Date().toISOString(),
                    status: 'Completed',
                })

                await updateProgressAfterQuiz(user.uid, questions.length, correct)
            }
        } catch (error) {
            console.error('Error saving quiz:', error)
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleRetakeQuiz = () => {
        setMode('select')
        setQuestions([])
        setCurrentQuestionIndex(0)
        setSelectedOption(null)
        setResponses([])
        setCorrectAnswers(0)
    }

    if (mode === 'select') {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
                <div className="max-w-2xl mx-auto">
                    <Button variant="outline" onClick={() => navigate('/dashboard')} className="mb-6">
                        ← Back to Dashboard
                    </Button>

                    <Card>
                        <div className="space-y-6">
                            <div className="text-center">
                                <h1 className="text-3xl font-bold text-gray-900">Start a Quiz</h1>
                                <p className="text-gray-600 mt-2">Test your knowledge with random questions</p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Number of Questions
                                </label>
                                <select
                                    value={questionCount}
                                    onChange={(e) => setQuestionCount(Number(e.target.value))}
                                    className="w-full p-3 border border-gray-300 rounded-lg"
                                >
                                    <option value={5}>5 Questions (Quick)</option>
                                    <option value={10}>10 Questions (Standard)</option>
                                    <option value={20}>20 Questions (Extended)</option>
                                    <option value={50}>50 Questions (Full Test)</option>
                                </select>
                            </div>

                            <div className="bg-blue-50 p-4 rounded-lg">
                                <p className="text-sm text-blue-800">
                                    📊 Available: {allQuestions.length} questions
                                </p>
                            </div>

                            <Button
                                variant="primary"
                                size="lg"
                                className="w-full"
                                onClick={handleStartQuiz}
                                disabled={allQuestions.length === 0}
                            >
                                🚀 Start Quiz
                            </Button>
                        </div>
                    </Card>
                </div>
            </div>
        )
    }

    if (mode === 'results') {
        const totalTime = Math.round((Date.now() - quizStartTime) / 1000)
        return (
            <QuizResults
                correctAnswers={correctAnswers}
                totalQuestions={questions.length}
                questionsAttempted={responses.length}
                timeSpent={totalTime}
                onRetake={handleRetakeQuiz}
                onViewProgress={() => navigate('/progress')}
            />
        )
    }

    const currentQuestion = questions[currentQuestionIndex]
    if (!currentQuestion) return null

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
            <div className="max-w-3xl mx-auto space-y-6">
                <QuestionCard
                    question={currentQuestion}
                    selectedOption={selectedOption}
                    onSelectOption={setSelectedOption}
                    questionNumber={currentQuestionIndex + 1}
                    totalQuestions={questions.length}
                />

                <div className="flex gap-4">
                    <Button
                        variant="secondary"
                        onClick={() => {
                            if (currentQuestionIndex > 0) {
                                setCurrentQuestionIndex(currentQuestionIndex - 1)
                                setSelectedOption(null)
                                setResponses(responses.slice(0, -1))
                                setQuestionStartTime(Date.now())
                            }
                        }}
                        disabled={currentQuestionIndex === 0}
                        className="flex-1"
                    >
                        ← Previous
                    </Button>
                    <Button
                        variant="primary"
                        onClick={handleNextQuestion}
                        disabled={selectedOption === null || isSubmitting}
                        className="flex-1"
                        loading={isSubmitting}
                    >
                        {currentQuestionIndex === questions.length - 1 ? '✓ Submit' : 'Next →'}
                    </Button>
                </div>
            </div>
        </div>
    )
}
