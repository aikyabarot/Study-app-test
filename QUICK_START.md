# 🚀 Quick Start - Get the App Running in 10 Minutes

## Prerequisites
- ✅ Node.js v20 or v22 (NOT v24)
- ✅ npm v10 or higher
- ✅ Firebase account (free)

---

## Step 1: Fix Node.js Version (2 min)

Check your current version:
```bash
node --version
```

**If you have v24.x.x:**

```bash
# Option 1: Using Homebrew
brew uninstall node
brew install node@20
brew link node@20

# Option 2: Using nvm (if installed)
nvm install 20
nvm use 20

# Verify
node --version  # Should show v20.x.x
```

---

## Step 2: Install Dependencies (3 min)

```bash
cd "/Users/aikya/Documents/Study app test/neet-pg-exam-prep/frontend"
npm install
```

**Expected output:**
```
✔ Installed 23 packages
✔ No vulnerabilities found
```

---

## Step 3: Setup Firebase (3 min)

1. Go to **[console.firebase.google.com](https://console.firebase.google.com)**

2. **Create a new project:**
   - Click "Create a project"
   - Name: `neet-pg-exam-prep`
   - Click through defaults

3. **Add a web app:**
   - Click the Web icon `</>`
   - Register app as "neet-pg-exam-prep"
   - Copy the config code

4. **Create `.env.local` file** in `frontend/` folder:

```bash
# In the frontend folder:
touch .env.local
```

5. **Paste your Firebase config:**

```env
# Your Firebase credentials (from step 3)
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyDx...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=neet-pg-exam-prep.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=neet-pg-exam-prep
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=neet-pg-exam-prep.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123def456
```

6. **Enable Email/Password Auth in Firebase:**
   - Go to Authentication > Sign-in method
   - Click "Email/Password"
   - Toggle ON

7. **Create Firestore Database:**
   - Go to Firestore Database
   - Click "Create Database"
   - Select "Start in test mode"
   - Click Create

---

## Step 4: Run the App (1 min)

```bash
cd "/Users/aikya/Documents/Study app test/neet-pg-exam-prep/frontend"
npm run dev
```

**You should see:**
```
▲ Next.js 14.0.0
- Local:        http://localhost:3000
✔ Ready in 3.2s
```

---

## Step 5: Open the App (1 min)

Open your browser: **[http://localhost:3000](http://localhost:3000)**

You'll see:
- 🔐 **Automatic redirect to Login page** (you're not signed in)
- 📝 **"Sign up" link** at the bottom
- Click it to create your first account

---

## Test the Full Flow

### 1️⃣ Create Account
- Click "Sign up"
- Enter: Name, Email, Password (min 6 chars)
- Click "Create Account"

### 2️⃣ See the Dashboard
- 🎉 You're redirected to your dashboard!
- Shows: Name, streak counter, exam countdowns
- 4 key stats cards
- Quick action buttons

### 3️⃣ Logout & Login Back
- Click "Logout" button
- Login with your credentials
- Firebase remembers you!

---

## 🎨 What You Can See

The app already has:

✅ **Authentication**
- Email/password signup & login
- Form validation
- Firebase Auth integration

✅ **Dashboard**
- Welcome message with your name
- Current streak tracker (🔥 days)
- Days until AIMS exam (May 31, 2026)
- Days until NEET PG exam (August 31, 2026)
- This week's stats (questions, accuracy, topics)
- Quick action buttons (mock data for now)
- Recommended topics section

✅ **Responsive Design**
- Works on mobile, tablet, desktop
- Gradient backgrounds
- Card-based UI
- Tailwind CSS styling

✅ **Database Schema**
- Complete Firestore schema designed (12 collections)
- User profiles, questions, progress tracking
- Quiz attempts, doubts forum, study sessions
- All types in TypeScript

---

## 🚨 Troubleshooting

### "Port 3000 already in use"
```bash
# Kill the process
lsof -ti :3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3001
```

### "Firebase credentials error"
- ✅ Confirm `.env.local` file exists
- ✅ Check all variables are correct
- ✅ Restart development server

### "Module not found errors"
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### "Tailwind CSS not working"
```bash
npm run build
npm run dev
```

---

## 📁 Project Structure

```
frontend/
├── src/
│   ├── app/                         # Pages
│   │   ├── auth/login/page.tsx     # Login page
│   │   ├── auth/signup/page.tsx    # Signup page
│   │   ├── dashboard/page.tsx      # Dashboard (shows after login)
│   │   ├── layout.tsx              # Root layout
│   │   └── globals.css             # Global styles
│   ├── components/                  # Reusable UI
│   │   ├── Button.tsx              # Button component
│   │   ├── Card.tsx                # Card component
│   │   ├── Input.tsx               # Input component
│   │   ├── LoginForm.tsx           # Login form
│   │   └── SignupForm.tsx          # Signup form
│   ├── services/                    # Backend services
│   │   ├── firebase.ts             # Firebase setup
│   │   └── authService.ts          # Auth functions
│   ├── hooks/                       # Custom React hooks
│   │   └── useAuth.ts              # Auth state hook
│   └── types/                       # TypeScript types
│       └── database.ts             # Full Firestore schema
└── package.json                    # Dependencies
```

---

## 🎯 Next Steps After Setup

1. **Load Questions**: Add 500+ questions to Firestore `questions` collection
2. **Create Quizzes**: Set up quiz templates
3. **Build Quiz Page**: Component to attempt questions
4. **Add Progress Tracking**: Store user responses and calculate accuracy
5. **Create Analytics**: View performance over time
6. **Integrate AI Tutor**: Claude API for doubt clarification
7. **Deploy to Vercel**: Go live!

---

## 💡 Pro Tips

- **Path Aliases**: Use `@/components/Button` instead of `../../components/Button`
- **Hot Reload**: Changes auto-save in dev mode
- **Type Safety**: TypeScript catches errors before runtime
- **Responsive**: All components work on all screen sizes

---

## 🎉 You're Done!

Your NEET PG + AIMS exam prep app is now running locally!

**Next priority:** 
1. Load questions into Firestore
2. Build quiz engine
3. Add more features based on PHASE1_IMPLEMENTATION_GUIDE.md

---

**Need help?** Check `SETUP_INSTRUCTIONS.md` for detailed info.
