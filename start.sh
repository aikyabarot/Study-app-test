#!/bin/bash

# Complete Setup & Start Script
# This script handles the complete setup from 70% to 100% ready for deployment

set -e

COLOR_RED='\033[0;31m'
COLOR_GREEN='\033[0;32m'
COLOR_YELLOW='\033[1;33m'
COLOR_BLUE='\033[0;34m'
COLOR_NC='\033[0m' # No Color

echo -e "${COLOR_BLUE}"
echo "╔════════════════════════════════════════════════════════╗"
echo "║     NEET PG Exam Prep - Complete Setup & Start        ║"
echo "║                  70% → 100% Ready                      ║"
echo "╚════════════════════════════════════════════════════════╝"
echo -e "${COLOR_NC}"

# Step 1: Check Node.js
echo -e "\n${COLOR_BLUE}Step 1/5: Checking Node.js${COLOR_NC}"
if ! command -v node &> /dev/null; then
    echo -e "${COLOR_RED}❌ Node.js not found${COLOR_NC}"
    echo "Install from: https://nodejs.org/ (v20 recommended)"
    exit 1
fi

NODE_VERSION=$(node -v)
echo -e "${COLOR_GREEN}✅ Node.js ${NODE_VERSION} found${COLOR_NC}"

# Step 2: Check npm
echo -e "\n${COLOR_BLUE}Step 2/5: Checking npm${COLOR_NC}"
NPM_VERSION=$(npm -v)
echo -e "${COLOR_GREEN}✅ npm ${NPM_VERSION} found${COLOR_NC}"

# Step 3: Check Firebase CLI (optional but recommended)
echo -e "\n${COLOR_BLUE}Step 3/5: Checking Firebase CLI${COLOR_NC}"
if command -v firebase &> /dev/null; then
    FIREBASE_VERSION=$(firebase --version)
    echo -e "${COLOR_GREEN}✅ Firebase CLI ${FIREBASE_VERSION} found${COLOR_NC}"
else
    echo -e "${COLOR_YELLOW}⚠️ Firebase CLI not found (optional)${COLOR_NC}"
    echo "Install with: npm install -g firebase-tools"
fi

# Step 4: Check environment file
echo -e "\n${COLOR_BLUE}Step 4/5: Checking Firebase Environment${COLOR_NC}"
if [ -f "frontend/.env.local" ]; then
    echo -e "${COLOR_GREEN}✅ frontend/.env.local found${COLOR_NC}"
    
    # Check if variables are filled
    if grep -q "your_api_key\|your_project\|your_domain" frontend/.env.local; then
        echo -e "${COLOR_YELLOW}⚠️ WARNING: Firebase credentials not configured!${COLOR_NC}"
        echo ""
        echo "Please follow these steps:"
        echo "1. Go to: https://console.firebase.google.com"
        echo "2. Create a new project (if you haven't already)"
        echo "3. Go to: Project Settings > Your Apps > Web App"
        echo "4. Copy your config"
        echo "5. Update frontend/.env.local with your credentials"
        echo ""
        read -p "Have you configured Firebase credentials? (y/n): " REPLY
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            echo -e "${COLOR_RED}❌ Firebase setup required. Exiting.${COLOR_NC}"
            exit 1
        fi
    else
        echo -e "${COLOR_GREEN}✅ Firebase credentials configured${COLOR_NC}"
    fi
else
    echo -e "${COLOR_YELLOW}⚠️ frontend/.env.local not found${COLOR_NC}"
    echo "Creating template..."
    
    if [ -f "frontend/.env.local.example" ]; then
        cp frontend/.env.local.example frontend/.env.local
        echo -e "${COLOR_GREEN}✅ Created frontend/.env.local from template${COLOR_NC}"
        echo ""
        echo "Please edit frontend/.env.local and add your Firebase credentials:"
        echo "  1. Go to https://console.firebase.google.com"
        echo "  2. Select your project"
        echo "  3. Project Settings > Your Apps > Copy config"
        echo "  4. Update the credentials in frontend/.env.local"
        exit 1
    fi
fi

# Step 5: Check node_modules
echo -e "\n${COLOR_BLUE}Step 5/5: Checking Dependencies${COLOR_NC}"
if [ -d "frontend/node_modules" ]; then
    echo -e "${COLOR_GREEN}✅ Dependencies already installed${COLOR_NC}"
else
    echo -e "${COLOR_YELLOW}Installing dependencies...${COLOR_NC}"
    cd frontend
    npm install
    cd ..
    echo -e "${COLOR_GREEN}✅ Dependencies installed${COLOR_NC}"
fi

# All checks passed
echo -e "\n${COLOR_GREEN}╔════════════════════════════════════════════════════════╗"
echo "║            ✅ All Checks Passed! Ready to Start           ║"
echo "╚════════════════════════════════════════════════════════╝${COLOR_NC}"

echo -e "\n${COLOR_BLUE}What would you like to do?${COLOR_NC}"
echo ""
echo "1) Start development server (npm run dev)"
echo "2) Build for production (npm run build)"
echo "3) Load sample questions to Firestore"
echo "4) Deploy to Vercel"
echo "5) Deploy to Firebase Hosting"
echo "6) Run testing checklist"
echo "7) View documentation"
echo "8) Exit"
echo ""

read -p "Enter your choice (1-8): " CHOICE

case $CHOICE in
    1)
        echo -e "\n${COLOR_BLUE}🚀 Starting development server...${COLOR_NC}"
        cd frontend
        npm run dev
        ;;
    2)
        echo -e "\n${COLOR_BLUE}🔨 Building for production...${COLOR_NC}"
        cd frontend
        npm run build
        echo -e "\n${COLOR_GREEN}✅ Build complete!${COLOR_NC}"
        echo "Next step: Deploy to Vercel or Firebase Hosting"
        echo "See: DEPLOYMENT_GUIDE.md"
        ;;
    3)
        echo -e "\n${COLOR_BLUE}📚 Loading sample questions...${COLOR_NC}"
        echo ""
        echo "Option 1: Use Admin Panel (Web)"
        echo "  - Start dev server: npm run dev"
        echo "  - Go to http://localhost:3000/admin"
        echo "  - Click 'Load 500+ Questions'"
        echo ""
        echo "Option 2: Use CLI (Node.js)"
        echo "  - Requires: Service Account Key (download from Firebase Console)"
        echo "  - Save to: scripts/serviceAccountKey.json"
        echo "  - Run: npx ts-node scripts/init-firebase.ts"
        echo ""
        read -p "Use Admin Panel? (y/n): " REPLY
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            echo "Starting dev server..."
            cd frontend
            npm run dev
        fi
        ;;
    4)
        echo -e "\n${COLOR_BLUE}🌐 Deploying to Vercel...${COLOR_NC}"
        echo ""
        echo "Steps:"
        echo "1. Push code to GitHub: git push origin main"
        echo "2. Go to: https://vercel.com"
        echo "3. Click: Import Project"
        echo "4. Select your repository"
        echo "5. Set Root Directory: frontend"
        echo "6. Add Environment Variables (from .env.local)"
        echo "7. Click Deploy"
        echo ""
        echo "For more info: DEPLOYMENT_GUIDE.md"
        ;;
    5)
        echo -e "\n${COLOR_BLUE}🔥 Deploying to Firebase Hosting...${COLOR_NC}"
        echo ""
        echo "Steps:"
        echo "1. npm install -g firebase-tools"
        echo "2. firebase login"
        echo "3. firebase init hosting"
        echo "4. npm run build"
        echo "5. firebase deploy --only hosting"
        echo ""
        echo "For more info: DEPLOYMENT_GUIDE.md"
        ;;
    6)
        echo -e "\n${COLOR_BLUE}🧪 Testing Checklist${COLOR_NC}"
        if [ -f "TESTING_CHECKLIST.md" ]; then
            cat TESTING_CHECKLIST.md | head -100
            echo ""
            echo "Full checklist available in: TESTING_CHECKLIST.md"
        else
            echo "Testing checklist not found"
        fi
        ;;
    7)
        echo -e "\n${COLOR_BLUE}📚 Documentation${COLOR_NC}"
        echo ""
        echo "Available documents:"
        echo "  - README.md - Project overview"
        echo "  - QUICK_START.md - Quick start guide"
        echo "  - FIREBASE_SETUP.md - Firebase configuration"
        echo "  - DEPLOYMENT_GUIDE.md - Deployment instructions"
        echo "  - TESTING_CHECKLIST.md - Testing checklist"
        echo "  - WEEK2_3_DELIVERY_SUMMARY.md - What was completed"
        echo "  - PROJECT_STATUS.md - Current project status"
        echo ""
        read -p "Which document to view? (enter filename or 'none'): " DOC
        if [ -f "$DOC" ] && [ "$DOC" != "none" ]; then
            cat "$DOC" | less
        fi
        ;;
    8)
        echo -e "\n${COLOR_GREEN}Goodbye! 👋${COLOR_NC}"
        exit 0
        ;;
    *)
        echo -e "\n${COLOR_RED}Invalid choice. Exiting.${COLOR_NC}"
        exit 1
        ;;
esac
