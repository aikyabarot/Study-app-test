#!/bin/bash
# Quick Setup Instructions for Week 2-3 to 100%
# Run these commands to get from 70% to 100% completion

echo "🚀 NEET PG Exam Prep - Final Setup Guide"
echo "========================================"
echo ""
echo "✅ Week 2-3 Complete (70%)"
echo "⏳ Firebase Setup Needed (30%)"
echo ""
echo "Time to complete: ~60 minutes"
echo ""

# Step 1: Firebase Project Creation
echo "📝 STEP 1: Create Firebase Project"
echo "1. Go to https://console.firebase.google.com/"
echo "2. Click 'Add project'"
echo "3. Enter project name: neet-pg-exam-prep"
echo "4. Click 'Create project'"
echo "5. Wait for project creation"
echo ""

# Step 2: Firestore Database
echo "🗄️ STEP 2: Set up Firestore Database"
echo "1. Go to 'Firestore Database'"
echo "2. Click 'Create database'"
echo "3. Choose region: asia-south1 (or your region)"
echo "4. Select 'Start in test mode' (for development)"
echo "5. Click 'Enable'"
echo ""

# Step 3: Authentication
echo "🔐 STEP 3: Enable Authentication"
echo "1. Go to 'Authentication'"
echo "2. Click 'Get started'"
echo "3. Enable 'Email/Password'"
echo ""

# Step 4: Environment Variables
echo "⚙️ STEP 4: Configure Environment"
echo "1. Get your Firebase config from Project Settings"
echo "2. Copy to frontend/.env.local:"
echo ""
echo "   NEXT_PUBLIC_FIREBASE_API_KEY=your_key"
echo "   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain"
echo "   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id"
echo "   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket"
echo "   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id"
echo "   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id"
echo ""

# Step 5: Start Dev Server
echo "🚀 STEP 5: Start Development Server"
echo "Run these commands:"
echo ""
echo "   cd frontend"
echo "   export PATH=\"/opt/homebrew/opt/node@20/bin:\$PATH\""
echo "   npm run dev"
echo ""
echo "Then open http://localhost:3000"
echo ""

# Step 6: Upload Questions
echo "📚 STEP 6: Upload Questions to Firestore"
echo "1. Sign up on the app"
echo "2. Go to console (if there's an admin panel)"
echo "3. Click 'Load Sample Questions'"
echo "4. Or use the function in quizService.ts"
echo ""

# Step 7: Deploy Rules
echo "🔒 STEP 7: Deploy Security Rules"
echo "1. Go to Firestore > Rules"
echo "2. Paste production rules from FIREBASE_SETUP.md"
echo "3. Click 'Publish'"
echo ""

# Step 8: Test
echo "✅ STEP 8: Test Everything"
echo "1. Sign up with email"
echo "2. Take a quiz (5 questions)"
echo "3. Check progress dashboard"
echo "4. Verify data in Firestore"
echo ""

# Complete
echo "🎉 COMPLETE!"
echo "=========="
echo "You now have a fully functional NEET PG exam prep platform!"
echo ""
echo "Next: Deploy to Vercel or Firebase Hosting"
echo ""
echo "For detailed instructions, see FIREBASE_SETUP.md"
