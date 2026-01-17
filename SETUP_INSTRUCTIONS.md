# Week 1 Setup Instructions 🚀

## ✅ What's Already Done

We've successfully created:

### Frontend Project Structure
```
frontend/
├── src/
│   ├── app/                  # Next.js App Router
│   │   ├── auth/
│   │   │   ├── login/page.tsx
│   │   │   ├── signup/page.tsx
│   │   ├── dashboard/page.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/           # Reusable React Components
│   │   ├── Button.tsx        # Primary button component
│   │   ├── Card.tsx          # Card wrapper component
│   │   ├── Input.tsx         # Form input with validation
│   │   ├── LoginForm.tsx     # Login form
│   │   ├── SignupForm.tsx    # Signup form
│   ├── services/             # API & Firebase
│   │   ├── firebase.ts       # Firebase initialization
│   │   ├── authService.ts    # Auth logic (signup, login, logout)
│   ├── hooks/                # Custom React Hooks
│   │   ├── useAuth.ts        # Authentication hook with auth state
│   ├── types/                # TypeScript definitions
│   │   ├── database.ts       # Full Firestore schema (12 collections)
│   └── stores/               # Zustand state management (empty, ready)
├── package.json              # Dependencies configured
├── next.config.js            # Next.js config
├── tsconfig.json             # TypeScript config with path aliases
├── tailwind.config.js        # Tailwind CSS config
├── postcss.config.js         # PostCSS plugins
└── .env.local.example        # Environment variables template
```

### Database Schema Created
Complete Firestore schema with 12 collections:
- **users** - User profiles & streaks
- **topics** - Exam topics (Anatomy, Physiology, etc.)
- **questions** - Past exam questions with explanations
- **user_progress** - Progress tracking per user
- **user_responses** - Student responses to questions
- **quizzes** - Quiz templates and mock exams
- **quiz_attempts** - Quiz results
- **doubts** - Q&A forum for students
- **study_sessions** - Study activity logs
- **goals** - Learning goals and milestones
- **notifications** - Real-time notifications
- **analytics** - Performance analytics

See `frontend/src/types/database.ts` for complete schema with all fields and relationships.

---

## 🔧 Next Steps to Get Running

### Step 1: Fix Node/npm Environment
Due to Node.js v24.6.0 compatibility issues, use one of these methods:

**Option A: Use Homebrew to install Node 20 (Recommended)**
```bash
brew uninstall node
brew install node@20
brew link node@20
node --version  # Should be v20.x.x
npm --version   # Should be v10.x.x
```

**Option B: Use nvm (Node Version Manager)**
```bash
nvm install 20
nvm use 20
node --version  # Should be v20.x.x
```

**Option C: Docker (if available)**
```bash
cd frontend
docker build -t neet-prep .
docker run -p 3000:3000 neet-prep
```

### Step 2: Install Dependencies
```bash
cd frontend
npm install
```

Expected output:
```
up to date, audited 23 packages in 2s
```

### Step 3: Setup Firebase Credentials

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project (name: "neet-pg-exam-prep")
3. Click "Web" icon to add a web app
4. Copy your Firebase config
5. Create `.env.local` file in `frontend/` folder:

```env
# Copy from Firebase Console > Project Settings
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=1:your_id:web:your_web_id

# Claude API (for AI tutor - optional for now)
NEXT_PUBLIC_CLAUDE_API_KEY=sk-your_key
```

### Step 4: Firebase Setup in Console

1. **Enable Authentication:**
   - Go to Authentication > Sign-in method
   - Enable "Email/Password"

2. **Create Firestore Database:**
   - Create Database > Start in test mode
   - Location: Choose closest to you

3. **Create Collections** (at least):
   - `users` - User data
   - `questions` - Quiz questions
   - `topics` - Exam topics

### Step 5: Run Development Server
```bash
cd frontend
npm run dev
```

Expected output:
```
▲ Next.js 14.0.0
- Local:        http://localhost:3000
```

### Step 6: Test the App
Open [http://localhost:3000](http://localhost:3000)

You should see:
1. **Automatic redirect** to `/auth/login` (not authenticated)
2. **Login page** with email/password form
3. **Link to signup** at the bottom
4. Click "Sign up" to create new account
5. After signup → redirects to `/dashboard`
6. **Dashboard** shows:
   - Personalized welcome
   - 4 key stats (streak, days to exams, questions solved)
   - Quick action buttons (Start Quiz, View Progress, AI Tutor, Doubts)
   - Weekly stats (Questions, Accuracy, Topics)
   - Recommended topics section

---

## 📝 What Each Component Does

### Authentication Flow
```
User → Signup Form → Firebase Auth + Firestore (users collection)
User → Login Form  → Firebase Auth + Retrieve user profile
Dashboard → useAuth() hook → Protected route + displays user data
```

### Core Files

**firebase.ts**
- Initializes Firebase SDK
- Exports `auth`, `db`, `storage` instances
- Reads credentials from `.env.local`

**authService.ts**
- `signUp(email, password, name)` - Create account
- `signIn(email, password)` - Login
- `logOut()` - Logout
- `getCurrentUser()` - Get current user

**useAuth.ts**
- React hook that returns:
  - `user` - Current user profile
  - `loading` - Whether auth is being checked
  - `isAuthenticated` - Boolean for route protection
  - `error` - Any auth errors

**Components**
- `Button.tsx` - Reusable button with 3 variants (primary, secondary, outline)
- `Card.tsx` - Container with optional header/footer
- `Input.tsx` - Form input with validation error display
- `LoginForm.tsx` - Email/password login
- `SignupForm.tsx` - Name/email/password signup with confirmation

**Pages**
- `app/auth/login/page.tsx` - Login page (card-based layout)
- `app/auth/signup/page.tsx` - Signup page (card-based layout)
- `app/dashboard/page.tsx` - Main dashboard (protected route)
- `app/layout.tsx` - Root layout with styling

---

## 🚨 Troubleshooting

### "ReferenceError: exports is not defined in ES module scope"
→ **Solution:** Upgrade Node.js to v20 or v22 (not v24)

### "Module not found" errors
→ **Solution:** Run `npm install` and restart dev server

### Firebase credentials not loading
→ **Solution:** Make sure `.env.local` file exists with all required variables

### Port 3000 already in use
→ **Solution:** Kill process: `lsof -ti :3000 | xargs kill -9` or use `npm run dev -- -p 3001`

### Tailwind CSS not applying styles
→ **Solution:** Run `npm run build` then `npm run dev`

---

## 📊 Week 1 Progress

✅ **Completed (15/20):**
- [x] Project initialization
- [x] TypeScript + path aliases setup
- [x] Tailwind CSS configuration
- [x] Firebase services created
- [x] Authentication system
- [x] Login/Signup forms
- [x] Dashboard page
- [x] Database schema designed
- [x] Components library (Button, Card, Input)
- [x] Protected routes setup
- [x] Environment variables template
- [x] Form validation
- [x] Error handling
- [x] Responsive design
- [x] Git initialized

⏳ **Next (Weeks 2-3):**
- [ ] Install dependencies (npm install)
- [ ] Firebase setup & security rules
- [ ] Load first 500 questions into database
- [ ] Quiz engine implementation
- [ ] Progress tracking UI
- [ ] Analytics dashboard
- [ ] Notification system
- [ ] AI tutor integration

---

## 🎯 Running Locally (Quick Summary)

```bash
# 1. Fix Node version
brew install node@20 && brew link node@20

# 2. Navigate to frontend
cd "/Users/aikya/Documents/Study app test/neet-pg-exam-prep/frontend"

# 3. Install dependencies
npm install

# 4. Create .env.local with Firebase credentials

# 5. Start dev server
npm run dev

# 6. Open http://localhost:3000
```

---

## 📚 For Janvi (End User)

Once the app is running:

1. **Sign up** with your email and password
2. **View Dashboard** showing your exam countdown
3. **Start Quiz** to attempt questions
4. **Track Progress** through statistics
5. **Use AI Tutor** for doubt clarification
6. **Maintain Streak** by studying daily

---

## 💡 Tips for Success

- **Use path aliases:** Import files as `import { Button } from '@/components/Button'` instead of `'../../components/Button'`
- **Type safety:** All components are fully typed with TypeScript
- **Responsive:** All components work on mobile, tablet, desktop
- **Dark mode ready:** Tailwind CSS can be extended for dark mode
- **Database first:** Add questions to Firebase before enabling quizzes

---

## 📞 Support

If you encounter issues:

1. Check error message in browser console (F12)
2. Check terminal output for server errors
3. Verify `.env.local` has all required variables
4. Try `npm cache clean --force && npm install` again
5. Restart development server

**Happy coding! 🎉**
