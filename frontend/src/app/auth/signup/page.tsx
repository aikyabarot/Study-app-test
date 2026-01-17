import { Card } from '@/components/Card';
import { SignupForm } from '@/components/SignupForm';

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <div className="space-y-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900">Get Started</h1>
            <p className="text-gray-600 mt-2">Create your account for NEET PG prep</p>
          </div>
          <SignupForm />
        </div>
      </Card>
    </div>
  );
}
