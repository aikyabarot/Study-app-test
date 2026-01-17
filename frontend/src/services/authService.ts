import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  User,
} from 'firebase/auth';
import { auth, db } from './firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';

export interface UserProfile {
  uid: string;
  email: string;
  name: string;
  createdAt: string;
  exam?: 'NEETPG' | 'AIMS' | 'BOTH';
  streak?: number;
}

export const signUp = async (
  email: string,
  password: string,
  name: string
): Promise<UserProfile> => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  await updateProfile(user, { displayName: name });

  const userProfile: UserProfile = {
    uid: user.uid,
    email: user.email || '',
    name: name,
    createdAt: new Date().toISOString(),
    exam: 'NEETPG',
    streak: 0,
  };

  // Save to Firestore
  await setDoc(doc(db, 'users', user.uid), userProfile);

  return userProfile;
};

export const signIn = async (email: string, password: string): Promise<UserProfile> => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  // Get profile from Firestore
  const userDoc = await getDoc(doc(db, 'users', user.uid));
  
  if (!userDoc.exists()) {
    throw new Error('User profile not found');
  }

  return userDoc.data() as UserProfile;
};

export const logOut = async (): Promise<void> => {
  await signOut(auth);
};

export const getCurrentUser = (): User | null => {
  return auth.currentUser;
};
