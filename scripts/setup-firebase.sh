#!/bin/bash

# Firebase Setup Helper Script
# This script helps with Firebase configuration and data loading

set -e

echo "🚀 NEET PG Exam Prep - Firebase Setup Helper"
echo "==========================================="
echo ""

# Color codes
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if .env.local exists
if [ ! -f "frontend/.env.local" ]; then
    echo "${RED}❌ .env.local not found in frontend/ directory${NC}"
    echo ""
    echo "Please create frontend/.env.local with the following variables:"
    echo "NEXT_PUBLIC_FIREBASE_API_KEY=<your-api-key>"
    echo "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=<your-project>.firebaseapp.com"
    echo "NEXT_PUBLIC_FIREBASE_PROJECT_ID=<your-project-id>"
    echo "NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=<your-project>.appspot.com"
    echo "NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=<your-sender-id>"
    echo "NEXT_PUBLIC_FIREBASE_APP_ID=<your-app-id>"
    echo ""
    echo "See FIREBASE_SETUP.md for detailed instructions."
    exit 1
fi

echo "${GREEN}✅ .env.local found${NC}"
echo ""

# Menu
echo "What would you like to do?"
echo "1. View Firebase Setup Guide"
echo "2. Check environment variables"
echo "3. Run development server"
echo "4. Build for production"
echo "5. Exit"
echo ""
read -p "Enter your choice (1-5): " choice

case $choice in
    1)
        echo ""
        echo "Opening FIREBASE_SETUP.md..."
        if command -v cat &> /dev/null; then
            cat FIREBASE_SETUP.md | head -50
            echo ""
            echo "... (see FIREBASE_SETUP.md for full guide)"
        else
            echo "Please read FIREBASE_SETUP.md manually"
        fi
        ;;
    2)
        echo ""
        echo "Checking environment variables in frontend/.env.local..."
        if grep -q "NEXT_PUBLIC_FIREBASE_API_KEY" frontend/.env.local; then
            echo "${GREEN}✅ NEXT_PUBLIC_FIREBASE_API_KEY is set${NC}"
        else
            echo "${RED}❌ NEXT_PUBLIC_FIREBASE_API_KEY is missing${NC}"
        fi
        
        if grep -q "NEXT_PUBLIC_FIREBASE_PROJECT_ID" frontend/.env.local; then
            echo "${GREEN}✅ NEXT_PUBLIC_FIREBASE_PROJECT_ID is set${NC}"
        else
            echo "${RED}❌ NEXT_PUBLIC_FIREBASE_PROJECT_ID is missing${NC}"
        fi
        
        if grep -q "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN" frontend/.env.local; then
            echo "${GREEN}✅ NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN is set${NC}"
        else
            echo "${RED}❌ NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN is missing${NC}"
        fi
        
        echo ""
        echo "To see all variables: cat frontend/.env.local"
        ;;
    3)
        echo ""
        echo "Starting development server..."
        echo "Make sure you have completed:"
        echo "  1. Firebase project creation"
        echo "  2. Firestore database setup"
        echo "  3. Authentication enabled"
        echo "  4. Environment variables configured"
        echo ""
        read -p "Continue? (y/n): " confirm
        if [ "$confirm" = "y" ]; then
            cd frontend
            export PATH="/opt/homebrew/opt/node@20/bin:$PATH"
            npm run dev
        fi
        ;;
    4)
        echo ""
        echo "Building for production..."
        echo "Make sure you have:"
        echo "  1. Updated security rules in Firestore"
        echo "  2. Tested the app thoroughly"
        echo "  3. Set up error tracking/monitoring"
        echo ""
        read -p "Continue? (y/n): " confirm
        if [ "$confirm" = "y" ]; then
            cd frontend
            export PATH="/opt/homebrew/opt/node@20/bin:$PATH"
            npm run build
            echo ""
            echo "${GREEN}✅ Build complete!${NC}"
            echo "You can now deploy to Vercel or Firebase Hosting"
        fi
        ;;
    5)
        echo "Goodbye!"
        exit 0
        ;;
    *)
        echo "${RED}Invalid choice${NC}"
        exit 1
        ;;
esac

echo ""
echo "Done! For more help, see FIREBASE_SETUP.md"
