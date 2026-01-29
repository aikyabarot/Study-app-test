import { Card } from '../components/Card'
import { SignupForm } from '../components/SignupForm'

export default function SignupPage() {
    return (
        <div className="min-h-screen flex items-center justify-center p-8">
            <div className="w-full max-w-md">
                <Card header={<h2 className="text-2xl font-bold text-center text-gray-900">Create Account</h2>}>
                    <SignupForm />
                </Card>
            </div>
        </div>
    )
}
