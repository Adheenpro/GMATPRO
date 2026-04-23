import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc, collection, addDoc, query, where, getDocs, onSnapshot, getDocFromServer, orderBy } from 'firebase/firestore';
import React, { createContext, useContext, useEffect, useState } from 'react';
import firebaseConfig from '../firebase-applet-config.json';

// Initialize Firebase SDK
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const googleProvider = new GoogleAuthProvider();

// Context for Auth
interface AuthContextType {
  user: FirebaseUser | null;
  userData: any | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [userData, setUserData] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        // Fetch user data from Firestore
        const userDocRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          const data = userDoc.data();
          const today = new Date().toISOString().split('T')[0];
          
          // Calculate yesterday
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = yesterday.toISOString().split('T')[0];

          // Reset energy and update streak if it's a new day
          if (data.lastActiveDate !== today) {
            let newStreak = data.streak || 0;
            
            if (data.lastActiveDate === yesterdayStr) {
              // Active yesterday, increment streak
              newStreak += 1;
            } else {
              // Missed a day or more, reset streak to 1 (for today)
              newStreak = 1;
            }

            const updatedData = {
              ...data,
              energy: 100,
              streak: newStreak,
              lastActiveDate: today
            };
            await setDoc(userDocRef, updatedData);
            setUserData(updatedData);
          } else {
            setUserData(data);
          }
        } else {
          // Create initial user data
          const initialData = {
            uid: user.uid,
            email: user.email,
            displayName: user.displayName,
            photoURL: user.photoURL,
            role: 'user',
            streak: 1, // Start with 1 on first sign up
            hearts: 5,
            xp: 0,
            accuracy: 0,
            energy: 100,
            lastActiveDate: new Date().toISOString().split('T')[0],
            createdAt: new Date()
          };
          await setDoc(userDocRef, initialData);
          setUserData(initialData);
        }
      } else {
        setUserData(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const signInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error: any) {
      if (error.code === 'auth/popup-closed-by-user' || error.code === 'auth/cancelled-popup-request') {
        // User closed the popup or cancelled the request, no need to log as error
        console.log('Sign-in cancelled by user');
        return;
      }
      console.error('Error signing in with Google:', error);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, userData, loading, signInWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const saveToErrorLog = async (userId: string, question: any) => {
  const path = `users/${userId}/errorLog`;
  try {
    const entry = {
      section: question.section || question.category || 'Unknown',
      topic: question.topic || question.type || 'General',
      text: question.text || 'Question content',
      date: new Date().toISOString().split('T')[0],
      createdAt: new Date()
    };
    await addDoc(collection(db, path), entry);
    return true;
  } catch (error) {
    console.error('Failed to save to error log:', error);
    return false;
  }
};

export const saveSession = async (userId: string, session: any) => {
  const path = 'sessions';
  try {
    await addDoc(collection(db, path), {
      userId,
      day: session.day || 1,
      accuracy: session.accuracy,
      timeSpent: session.timeSpent,
      xpEarned: session.xpEarned,
      questionCount: session.questionCount,
      correctCount: session.correctCount,
      completedAt: new Date() // Use Date object for Firestore Timestamp
    });
    
    // Update user's overall accuracy and XP
    const userDocRef = doc(db, 'users', userId);
    const userDoc = await getDoc(userDocRef);
    if (userDoc.exists()) {
      const data = userDoc.data();
      const newXp = (data.xp || 0) + (session.xpEarned || 0);
      
      // Update XP and last active date
      await setDoc(userDocRef, {
        ...data,
        xp: newXp,
        lastActiveDate: new Date().toISOString().split('T')[0]
      }, { merge: true });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
};

export const getUserSessions = (userId: string, callback: (sessions: any[]) => void) => {
  const path = 'sessions';
  const q = query(
    collection(db, path),
    where('userId', '==', userId),
    orderBy('completedAt', 'desc')
  );

  return onSnapshot(q, (snapshot) => {
    const sessions = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(sessions);
  }, (error) => {
    handleFirestoreError(error, OperationType.LIST, path);
  });
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Error handling for Firestore
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  }
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Test connection
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if(error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration. ");
    }
  }
}
testConnection();
