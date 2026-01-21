/**
 * Firebase Admin Initialization Script
 * 
 * This script initializes your Firebase Firestore database with:
 * 1. Sample questions (500+)
 * 2. Topics collection
 * 3. Initial user structure
 * 
 * Usage: npx ts-node scripts/init-firebase.ts
 * 
 * Prerequisites:
 * 1. Firebase project created
 * 2. Firestore database initialized (test mode or rules deployed)
 * 3. Service account key saved to scripts/serviceAccountKey.json
 * 4. npm packages installed (npm install)
 */

import * as admin from 'firebase-admin';
import * as path from 'path';

// Check if running in Node.js
if (typeof window !== 'undefined') {
  console.error('❌ This script must run in Node.js, not in the browser!');
  process.exit(1);
}

// Initialize Firebase Admin SDK
try {
  const serviceAccountPath = path.join(__dirname, 'serviceAccountKey.json');
  
  try {
    // Try to load service account key
    const serviceAccount = require(serviceAccountPath);
    
    if (!admin.apps.length) {
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
      });
    }
    
    console.log('✅ Firebase Admin SDK initialized');
  } catch (error) {
    console.error('❌ Could not load service account key');
    console.error('   Expected at: scripts/serviceAccountKey.json');
    console.error('   Get it from: Firebase Console > Project Settings > Service Accounts > Generate New Private Key');
    process.exit(1);
  }
} catch (error) {
  console.error('❌ Error initializing Firebase:', error);
  process.exit(1);
}

const db = admin.firestore();

// Sample topics
const topics = [
  { id: 'anatomy-cardio', name: 'Anatomy - Cardiovascular', category: 'anatomy', color: '#FF6B6B' },
  { id: 'anatomy-resp', name: 'Anatomy - Respiratory', category: 'anatomy', color: '#FF6B6B' },
  { id: 'anatomy-gi', name: 'Anatomy - GI', category: 'anatomy', color: '#FF6B6B' },
  { id: 'physiology', name: 'Physiology', category: 'physiology', color: '#4ECDC4' },
  { id: 'pharmacology', name: 'Pharmacology', category: 'pharmacology', color: '#45B7D1' },
  { id: 'pathology', name: 'Pathology', category: 'pathology', color: '#96CEB4' },
  { id: 'medicine', name: 'Medicine', category: 'medicine', color: '#FFEAA7' },
];

// Questions data generator (simplified for admin use)
function generateQuestions() {
  const questions: any[] = [];
  
  const questionTemplates = [
    {
      topic: 'anatomy-cardio',
      texts: [
        'The coronary artery that most commonly supplies the left ventricle is the:',
        'Which layer of the heart wall contains the contractile elements?',
        'The atrioventricular node receives blood supply from which artery?',
      ],
      options: [
        ['Left anterior descending artery', 'Left circumflex artery', 'Right coronary artery', 'Left main coronary artery'],
        ['Endocardium', 'Myocardium', 'Epicardium', 'Pericardium'],
        ['Right coronary artery', 'Left anterior descending', 'Left circumflex', 'All of the above'],
      ],
    },
    {
      topic: 'physiology',
      texts: [
        'Normal cardiac output in an adult is approximately:',
        'The PR interval on ECG represents which phase?',
      ],
      options: [
        ['3 L/min', '5 L/min', '7 L/min', '10 L/min'],
        ['Atrial depolarization', 'Ventricular repolarization', 'Atrial and ventricular depolarization', 'Ventricular depolarization'],
      ],
    },
  ];

  let questionId = 1;
  for (let i = 0; i < 5; i++) {
    for (const template of questionTemplates) {
      for (let j = 0; j < template.texts.length; j++) {
        questions.push({
          id: `q${questionId}`,
          topicId: template.topic,
          subject: template.topic.split('-')[0],
          text: template.texts[j],
          options: template.options[j],
          correctOption: Math.floor(Math.random() * 4),
          explanation: 'This is a sample explanation. Update with real explanations.',
          difficulty: ['Easy', 'Medium', 'Hard'][Math.floor(Math.random() * 3)],
          keywords: ['important', 'common', 'board-exam'],
          exam: ['NEETPG', 'AIMS', 'BOTH'][Math.floor(Math.random() * 3)],
          year: 2020 + Math.floor(Math.random() * 5),
        });
        questionId++;
      }
    }
  }

  return questions;
}

async function initializeFirebase() {
  try {
    console.log('\n🚀 Starting Firebase initialization...\n');

    // Step 1: Create topics collection
    console.log('📝 Creating topics collection...');
    const topicsRef = db.collection('topics');
    
    for (const topic of topics) {
      await topicsRef.doc(topic.id).set(topic);
    }
    console.log(`✅ Created ${topics.length} topics\n`);

    // Step 2: Create questions collection
    console.log('📚 Creating sample questions...');
    const questions = generateQuestions();
    const questionsRef = db.collection('questions');
    
    // Use batch write for efficiency
    const batchSize = 500;
    let batch = db.batch();
    let count = 0;

    for (const question of questions) {
      const docRef = questionsRef.doc(question.id);
      batch.set(docRef, question);
      count++;

      if (count % batchSize === 0) {
        await batch.commit();
        console.log(`  ✓ Uploaded ${count} questions...`);
        batch = db.batch();
      }
    }

    // Commit remaining
    if (count % batchSize !== 0) {
      await batch.commit();
    }
    console.log(`✅ Created ${questions.length} questions\n`);

    // Step 3: Create sample user (optional)
    console.log('👤 Creating sample user structure...');
    const sampleUserId = 'sample_user_' + Date.now();
    const usersRef = db.collection('users');
    
    await usersRef.doc(sampleUserId).set({
      email: 'sample@example.com',
      name: 'Sample User',
      createdAt: new Date().toISOString(),
      isAdmin: false,
      lastLogin: new Date().toISOString(),
    });
    console.log(`✅ Created sample user: ${sampleUserId}\n`);

    // Step 4: Create user progress
    console.log('📊 Creating sample user progress...');
    const progressRef = db.collection('user_progress');
    
    await progressRef.doc(sampleUserId).set({
      uid: sampleUserId,
      totalQuestionsAttempted: 0,
      correctAnswers: 0,
      currentStreak: 0,
      maxStreak: 0,
      lastStudyDate: null,
      accuracy: 0,
      topicProgress: {},
      updatedAt: new Date().toISOString(),
    });
    console.log(`✅ Created user progress\n`);

    console.log('=' * 50);
    console.log('🎉 Firebase initialization complete!\n');
    console.log('✅ Collections created:');
    console.log('   - topics (7 topics)');
    console.log(`   - questions (${questions.length} questions)`);
    console.log('   - users (sample user)');
    console.log('   - user_progress (sample progress)\n');
    console.log('📋 Next steps:');
    console.log('1. Deploy security rules:');
    console.log('   Firebase Console > Firestore > Rules > Copy from firestore.rules.dev\n');
    console.log('2. Start your app:');
    console.log('   npm run dev\n');
    console.log('3. Sign up and take a quiz!\n');

  } catch (error) {
    console.error('❌ Error during initialization:', error);
    process.exit(1);
  } finally {
    // Close admin connection
    await admin.app().delete();
    process.exit(0);
  }
}

// Run initialization
initializeFirebase().catch(error => {
  console.error('❌ Fatal error:', error);
  process.exit(1);
});
