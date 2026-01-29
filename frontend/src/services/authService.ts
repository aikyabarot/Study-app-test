// Simple local authentication service - No Firebase required
// Hardcoded login for Janvi only

export interface UserProfile {
  uid: string;
  email: string;
  name: string;
  createdAt: string;
  exam?: 'NEETPG' | 'AIMS' | 'BOTH';
  streak?: number;
}

// Hardcoded user for Janvi
const JANVI_USER: UserProfile = {
  uid: 'janvi-001',
  email: 'janvi@example.com',
  name: 'Janvi',
  createdAt: new Date().toISOString(),
  exam: 'NEETPG',
  streak: 0,
};

// Valid credentials
const VALID_EMAIL = 'janvi@example.com';
const VALID_PASSWORD = 'janvi123';

// Storage key for session
const SESSION_KEY = 'neet_pg_user_session';

// Get current user from localStorage
export const getCurrentUser = (): UserProfile | null => {
  if (typeof window === 'undefined') return null;

  const session = localStorage.getItem(SESSION_KEY);
  if (session) {
    try {
      return JSON.parse(session) as UserProfile;
    } catch {
      return null;
    }
  }
  return null;
};

// Sign in with email and password
export const signIn = async (email: string, password: string): Promise<UserProfile> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));

  if (email.toLowerCase() === VALID_EMAIL && password === VALID_PASSWORD) {
    // Save session to localStorage
    localStorage.setItem(SESSION_KEY, JSON.stringify(JANVI_USER));
    return JANVI_USER;
  }

  throw new Error('Invalid email or password. Use janvi@example.com / janvi123');
};

// Sign up - just redirect to Janvi's account
export const signUp = async (email: string, _password: string, name: string): Promise<UserProfile> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));

  // For demo, any signup creates Janvi's account
  const newUser: UserProfile = {
    ...JANVI_USER,
    email: email,
    name: name,
  };

  localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
  return newUser;
};

// Log out
export const logOut = async (): Promise<void> => {
  localStorage.removeItem(SESSION_KEY);
};

// Check if user is logged in
export const isLoggedIn = (): boolean => {
  return getCurrentUser() !== null;
};
