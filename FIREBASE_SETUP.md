# Firebase Setup Guide for NEET PG Exam Prep

## Overview
This guide will help you set up Firebase for the NEET PG exam preparation application.

## Prerequisites
- Firebase account (free tier is sufficient)
- Google Cloud Console access
- Node.js v20+ installed
- Project admin access

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name: `neet-pg-exam-prep` (or your preferred name)
4. Enable Google Analytics (optional)
5. Click "Create project"
6. Wait for project creation to complete

## Step 2: Create a Web App

1. In the Firebase Console, go to Project Settings
2. Click the Web app icon (</> symbol)
3. Register app name: `NEET PG Exam Prep`
4. Check "Also set up Firebase Hosting for this app" (optional)
5. Click "Register app"
6. Copy the Firebase config (you'll need this in Step 4)

## Step 3: Enable Authentication

1. In Firebase Console, go to "Authentication" section
2. Click "Get started"
3. Enable the following sign-in methods:
   - **Email/Password**: 
     - Click "Email/Password"
     - Enable "Email/Password" toggle
     - Save
   - **Google** (optional):
     - Click "Google"
     - Enable toggle
     - Enter support email
     - Save

## Step 4: Create Firestore Database

1. Go to "Firestore Database" in Firebase Console
2. Click "Create database"
3. Choose region: `asia-south1` (India) or closest to your users
4. Select security rules: **Start in test mode** (for development)
   - ⚠️ For production, you MUST deploy security rules (see Step 6)
5. Click "Enable"

## Step 5: Configure Environment Variables

1. Create `.env.local` file in the `frontend/` directory:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=<your-api-key>
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=<your-project>.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=<your-project-id>
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=<your-project>.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=<your-sender-id>
NEXT_PUBLIC_FIREBASE_APP_ID=<your-app-id>
```

### Finding Your Firebase Config:
1. Go to Project Settings in Firebase Console
2. Scroll down to "Your apps"
3. Click on your web app
4. Copy the config object and extract the values above

Example config from Firebase:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyDx...",
  authDomain: "neet-pg-exam-prep.firebaseapp.com",
  projectId: "neet-pg-exam-prep",
  storageBucket: "neet-pg-exam-prep.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc..."
};
```

## Step 6: Deploy Security Rules

### For Development (Testing):
```firestore
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    // Allow all reads and writes for development
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

### For Production (Recommended):
```firestore
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection - only user can read/write their own document
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
      
      // Questions subcollection - public read, only admin write
      match /questions/{questionId} {
        allow read: if true;
        allow write: if false; // Use admin SDK or console to upload
      }
      
      // Quiz attempts subcollection - only user can access
      match /quiz_attempts/{attemptId} {
        allow read, write: if request.auth.uid == userId;
      }
    }
    
    // Questions collection - public read, admin write
    match /questions/{questionId} {
      allow read: if true;
      allow write: if false;
    }
    
    // User progress - only user can access
    match /user_progress/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
  }
}
```

To deploy rules:
1. Go to Firestore > Rules
2. Paste the rules above
3. Click "Publish"

## Step 7: Load Sample Questions (Optional)

### Option A: Using the Admin SDK (Recommended)

Create `scripts/load-questions.ts`:

```typescript
import * as admin from 'firebase-admin';
import { generateExtendedQuestions } from '../frontend/src/data/questions';

// Initialize Firebase Admin SDK
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

async function loadQuestions() {
  try {
    const questions = generateExtendedQuestions();
    
    const batch = db.batch();
    let count = 0;

    questions.forEach((question) => {
      const docRef = db.collection('questions').doc(question.id);
      batch.set(docRef, question);
      count++;

      // Firestore allows max 500 operations per batch
      if (count % 500 === 0) {
        batch.commit();
        console.log(`Uploaded ${count} questions...`);
      }
    });

    await batch.commit();
    console.log(`✅ Successfully uploaded ${questions.length} questions!`);
  } catch (error) {
    console.error('❌ Error loading questions:', error);
  } finally {
    process.exit(0);
  }
}

loadQuestions();
```

To use:
1. Download your service account key from Firebase Console
2. Save to `scripts/serviceAccountKey.json`
3. Run: `npx ts-node scripts/load-questions.ts`

### Option B: Using Firebase Console

1. Go to Firestore > Collections
2. Click "Start collection"
3. Collection ID: `questions`
4. Manually add questions (tedious for 500+ questions)

### Option C: Using the Web App

The app includes a function to load questions when you click "Load Sample Questions" on the admin panel.

## Step 8: Test the Setup

1. Start the development server:
```bash
cd frontend
npm run dev
```

2. Go to `http://localhost:3000`

3. Sign up with an email address

4. Navigate to the quiz section

5. You should see the questions load successfully

## Troubleshooting

### ❌ "Firebase API key is missing"
- Check that `.env.local` file is in the `frontend/` directory
- Verify all environment variables are set correctly
- Restart the dev server after updating `.env.local`

### ❌ "Permission denied" errors
- Check Firestore security rules
- For development, use the permissive rules from Step 6
- Make sure you're logged in with the correct user

### ❌ "No questions appearing"
- Verify questions were uploaded to Firestore
- Check the Firestore console to see if `questions` collection exists
- Run the load-questions script again if needed

### ❌ "Authentication not working"
- Verify Email/Password is enabled in Firebase Console
- Check that Auth domain matches your environment

## Next Steps

1. ✅ Complete the setup above
2. Upload 500+ questions to Firestore
3. Test the quiz functionality
4. Deploy security rules for production
5. Deploy frontend to Firebase Hosting or Vercel

## References

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
- [Firebase Authentication](https://firebase.google.com/docs/auth)

---

**Questions?** Contact the development team or check the project README.
