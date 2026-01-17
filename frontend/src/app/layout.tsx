import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NEET PG + AIMS Exam Prep',
  description: 'Personalized exam preparation for NEET PG and AIMS exams',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">{children}</body>
    </html>
  );
}
