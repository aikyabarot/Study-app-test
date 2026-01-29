import { Card } from '../components/Card'
import { LoginForm } from '../components/LoginForm'

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center p-8">
            <div className="w-full max-w-md">
                <Card header={<h2 className="text-2xl font-bold text-center text-gray-900">Welcome Back!</h2>}>
                    <LoginForm />
                </Card>
            </div>
        </div>
    )
}
