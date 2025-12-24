import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  QueryConstraint,
} from 'firebase/firestore';
import { db } from './index';
import type { UserProfile, Lesson, LessonProgress, ArenaMatch, VirtualLab } from '@smartclass-uae/types';

// ============================================
// User Profile Operations
// ============================================

export const getUserProfile = async (userId: string): Promise<UserProfile | null> => {
  const docRef = doc(db, 'users', userId);
  const docSnap = await getDoc(docRef);
  
  if (docSnap.exists()) {
    return docSnap.data() as UserProfile;
  }
  return null;
};

export const createUserProfile = async (userId: string, profile: Partial<UserProfile>) => {
  const docRef = doc(db, 'users', userId);
  await setDoc(docRef, {
    ...profile,
    id: userId,
    createdAt: new Date(),
    updatedAt: new Date(),
  });
};

export const updateUserProfile = async (userId: string, updates: Partial<UserProfile>) => {
  const docRef = doc(db, 'users', userId);
  await updateDoc(docRef, {
    ...updates,
    updatedAt: new Date(),
  });
};

// ============================================
// Lesson Operations
// ============================================

export const getLessons = async (filters: {
  curriculum?: string;
  grade?: string;
  subject?: string;
}) => {
  const constraints: QueryConstraint[] = [];
  
  if (filters.curriculum) {
    constraints.push(where('curriculum', '==', filters.curriculum));
  }
  if (filters.grade) {
    constraints.push(where('grade', '==', filters.grade));
  }
  if (filters.subject) {
    constraints.push(where('subject', '==', filters.subject));
  }
  
  const q = query(collection(db, 'lessons'), ...constraints);
  const snapshot = await getDocs(q);
  
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Lesson));
};

export const getLesson = async (lessonId: string): Promise<Lesson | null> => {
  const docRef = doc(db, 'lessons', lessonId);
  const docSnap = await getDoc(docRef);
  
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as Lesson;
  }
  return null;
};

// ============================================
// Progress Tracking
// ============================================

export const getLessonProgress = async (userId: string, lessonId: string): Promise<LessonProgress | null> => {
  const docRef = doc(db, 'progress', `${userId}_${lessonId}`);
  const docSnap = await getDoc(docRef);
  
  if (docSnap.exists()) {
    return docSnap.data() as LessonProgress;
  }
  return null;
};

export const updateLessonProgress = async (
  userId: string,
  lessonId: string,
  progress: Partial<LessonProgress>
) => {
  const docRef = doc(db, 'progress', `${userId}_${lessonId}`);
  await setDoc(docRef, {
    userId,
    lessonId,
    ...progress,
    lastAccessedAt: new Date(),
  }, { merge: true });
};

// ============================================
// Arena Operations
// ============================================

export const createArenaMatch = async (match: Omit<ArenaMatch, 'id'>) => {
  const docRef = doc(collection(db, 'arenaMatches'));
  await setDoc(docRef, {
    ...match,
    id: docRef.id,
    createdAt: new Date(),
  });
  return docRef.id;
};

export const getArenaMatch = async (matchId: string): Promise<ArenaMatch | null> => {
  const docRef = doc(db, 'arenaMatches', matchId);
  const docSnap = await getDoc(docRef);
  
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as ArenaMatch;
  }
  return null;
};

export const updateArenaMatch = async (matchId: string, updates: Partial<ArenaMatch>) => {
  const docRef = doc(db, 'arenaMatches', matchId);
  await updateDoc(docRef, updates);
};

// ============================================
// Virtual Lab Operations
// ============================================

export const getVirtualLabs = async (filters: {
  category?: string;
  curriculum?: string;
  grade?: string;
}) => {
  const constraints: QueryConstraint[] = [];
  
  if (filters.category) {
    constraints.push(where('category', '==', filters.category));
  }
  if (filters.curriculum) {
    constraints.push(where('curriculum', '==', filters.curriculum));
  }
  if (filters.grade) {
    constraints.push(where('grade', '==', filters.grade));
  }
  
  const q = query(collection(db, 'virtualLabs'), ...constraints);
  const snapshot = await getDocs(q);
  
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as VirtualLab));
};

export const getVirtualLab = async (labId: string): Promise<VirtualLab | null> => {
  const docRef = doc(db, 'virtualLabs', labId);
  const docSnap = await getDoc(docRef);
  
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as VirtualLab;
  }
  return null;
};
