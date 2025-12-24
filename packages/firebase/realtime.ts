import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
  writeBatch,
  Timestamp
} from 'firebase/firestore';
import { db } from './index';
import type { ArenaMatch } from '@smartclass-uae/types';
import type { UserStats } from '@smartclass-uae/types/achievements';

// ============================================
// Real-time Arena Matchmaking
// ============================================

export interface MatchmakingPlayer {
  userId: string;
  username: string;
  rating: number;
  avatar: string;
  searchingSince: Timestamp;
}

export interface LiveArenaMatch extends Omit<ArenaMatch, 'questions' | 'startedAt' | 'endedAt'> {
  player1: {
    userId: string;
    username: string;
    avatar: string;
    score: number;
    answers: { questionId: string; answer: number; timeSpent: number; correct: boolean }[];
    isReady: boolean;
    currentQuestion: number;
  };
  player2: {
    userId: string;
    username: string;
    avatar: string;
    score: number;
    answers: { questionId: string; answer: number; timeSpent: number; correct: boolean }[];
    isReady: boolean;
    currentQuestion: number;
  };
  questions: string[]; // Question IDs
  currentQuestionIndex: number;
  startedAt?: Timestamp;
  endedAt?: Timestamp;
  winnerId?: string;
}

// Add player to matchmaking queue
export const joinMatchmakingQueue = async (player: Omit<MatchmakingPlayer, 'searchingSince'>) => {
  const docRef = doc(db, 'matchmaking', player.userId);
  await setDoc(docRef, {
    ...player,
    searchingSince: serverTimestamp()
  });
};

// Remove player from matchmaking queue
export const leaveMatchmakingQueue = async (userId: string) => {
  const docRef = doc(db, 'matchmaking', userId);
  await updateDoc(docRef, {
    searchingSince: null
  });
};

// Find match for player
export const findMatch = async (player: MatchmakingPlayer): Promise<string | null> => {
  const q = query(
    collection(db, 'matchmaking'),
    where('searchingSince', '!=', null),
    where('rating', '>=', player.rating - 200),
    where('rating', '<=', player.rating + 200),
    orderBy('rating'),
    orderBy('searchingSince', 'asc'),
    limit(1)
  );

  const querySnapshot = await getDoc(doc(db, 'matchmaking', player.userId));
  
  // In a real implementation, use cloud functions for matchmaking
  // This is a simplified version
  return null;
};

// Create new arena match
export const createLiveArenaMatch = async (
  player1: MatchmakingPlayer,
  player2: MatchmakingPlayer,
  questionIds: string[]
): Promise<string> => {
  const matchId = `match_${Date.now()}`;
  const matchRef = doc(db, 'arenaMatches', matchId);

  const match: LiveArenaMatch = {
    id: matchId,
    status: 'waiting',
    questions: questionIds,
    currentQuestionIndex: 0,
    mode: 'ranked' as any,
    curriculum: 'uae' as any,
    grade: 'grade-10' as any,
    subject: 'math' as any,
    createdAt: new Date(),
    players: [
      { userId: player1.userId, username: player1.username, rating: player1.rating, score: 0, correctAnswers: 0 },
      { userId: player2.userId, username: player2.username, rating: player2.rating, score: 0, correctAnswers: 0 }
    ],
    startedAt: serverTimestamp() as any,
    player1: {
      userId: player1.userId,
      username: player1.username,
      avatar: player1.avatar,
      score: 0,
      answers: [],
      isReady: false,
      currentQuestion: 0
    },
    player2: {
      userId: player2.userId,
      username: player2.username,
      avatar: player2.avatar,
      score: 0,
      answers: [],
      isReady: false,
      currentQuestion: 0
    }
  };

  await setDoc(matchRef, match);
  
  // Remove both players from matchmaking queue
  const batch = writeBatch(db);
  batch.delete(doc(db, 'matchmaking', player1.userId));
  batch.delete(doc(db, 'matchmaking', player2.userId));
  await batch.commit();

  return matchId;
};

// Subscribe to match updates
export const subscribeToMatch = (
  matchId: string,
  onUpdate: (match: LiveArenaMatch) => void,
  onError?: (error: Error) => void
) => {
  const matchRef = doc(db, 'arenaMatches', matchId);
  
  return onSnapshot(
    matchRef,
    (snapshot) => {
      if (snapshot.exists()) {
        onUpdate(snapshot.data() as LiveArenaMatch);
      }
    },
    onError
  );
};

// Update player ready status
export const setPlayerReady = async (matchId: string, userId: string, isReady: boolean) => {
  const matchRef = doc(db, 'arenaMatches', matchId);
  const matchSnap = await getDoc(matchRef);
  
  if (matchSnap.exists()) {
    const match = matchSnap.data() as LiveArenaMatch;
    const isPlayer1 = match.player1.userId === userId;
    
    await updateDoc(matchRef, {
      [`${isPlayer1 ? 'player1' : 'player2'}.isReady`]: isReady
    });
    
    // Start match if both ready
    if ((isPlayer1 && match.player2.isReady && isReady) || 
        (!isPlayer1 && match.player1.isReady && isReady)) {
      await updateDoc(matchRef, {
        status: 'active',
        startedAt: serverTimestamp()
      });
    }
  }
};

// Submit player answer
export const submitAnswer = async (
  matchId: string,
  userId: string,
  questionId: string,
  answer: number,
  timeSpent: number,
  correct: boolean,
  points: number
) => {
  const matchRef = doc(db, 'arenaMatches', matchId);
  const matchSnap = await getDoc(matchRef);
  
  if (matchSnap.exists()) {
    const match = matchSnap.data() as LiveArenaMatch;
    const isPlayer1 = match.player1.userId === userId;
    const playerKey = isPlayer1 ? 'player1' : 'player2';
    
    const newAnswer = { questionId, answer, timeSpent, correct };
    const currentAnswers = match[playerKey].answers;
    const newScore = correct ? match[playerKey].score + points : match[playerKey].score;
    const newQuestionIndex = match[playerKey].currentQuestion + 1;
    
    await updateDoc(matchRef, {
      [`${playerKey}.answers`]: [...currentAnswers, newAnswer],
      [`${playerKey}.score`]: newScore,
      [`${playerKey}.currentQuestion`]: newQuestionIndex
    });
  }
};

// Finish match
export const finishMatch = async (matchId: string) => {
  const matchRef = doc(db, 'arenaMatches', matchId);
  const matchSnap = await getDoc(matchRef);
  
  if (matchSnap.exists()) {
    const match = matchSnap.data() as LiveArenaMatch;
    const winnerId = match.player1.score > match.player2.score 
      ? match.player1.userId 
      : match.player2.score > match.player1.score 
      ? match.player2.userId 
      : null;
    
    await updateDoc(matchRef, {
      status: 'finished',
      endedAt: serverTimestamp(),
      winnerId,
      player1Score: match.player1.score,
      player2Score: match.player2.score
    });
    
    // Update player stats
    await updatePlayerStatsAfterMatch(match.player1.userId, match.player1.score > match.player2.score);
    await updatePlayerStatsAfterMatch(match.player2.userId, match.player2.score > match.player1.score);
  }
};

// ============================================
// User Stats Operations
// ============================================

export const getUserStats = async (userId: string): Promise<UserStats | null> => {
  const docRef = doc(db, 'userStats', userId);
  const docSnap = await getDoc(docRef);
  
  if (docSnap.exists()) {
    return docSnap.data() as UserStats;
  }
  return null;
};

export const updateUserStats = async (userId: string, updates: Partial<UserStats>) => {
  const docRef = doc(db, 'userStats', userId);
  await updateDoc(docRef, {
    ...updates,
    lastActive: serverTimestamp()
  });
};

export const updatePlayerStatsAfterMatch = async (userId: string, won: boolean) => {
  const statsRef = doc(db, 'userStats', userId);
  const statsSnap = await getDoc(statsRef);
  
  if (statsSnap.exists()) {
    const stats = statsSnap.data() as UserStats;
    const newWinStreak = won ? stats.winStreak + 1 : 0;
    
    await updateDoc(statsRef, {
      arenaWins: stats.arenaWins + (won ? 1 : 0),
      arenaLosses: stats.arenaLosses + (won ? 0 : 1),
      totalMatches: stats.totalMatches + 1,
      winStreak: newWinStreak,
      bestStreak: Math.max(stats.bestStreak, newWinStreak),
      lastActive: serverTimestamp()
    });
  }
};

export const addAchievement = async (userId: string, achievementId: string, xpReward: number) => {
  const statsRef = doc(db, 'userStats', userId);
  const statsSnap = await getDoc(statsRef);
  
  if (statsSnap.exists()) {
    const stats = statsSnap.data() as UserStats;
    
    if (!stats.achievements.includes(achievementId)) {
      const newTotalXP = stats.totalXP + xpReward;
      const newLevel = Math.floor(Math.sqrt(newTotalXP / 100)) + 1;
      
      await updateDoc(statsRef, {
        achievements: [...stats.achievements, achievementId],
        totalXP: newTotalXP,
        level: newLevel
      });
    }
  }
};

// ============================================
// Leaderboard Operations
// ============================================

export interface LeaderboardEntry {
  userId: string;
  username: string;
  avatar: string;
  rating: number;
  wins: number;
  level: number;
  rank: number;
}

export const getLeaderboard = async (limitCount: number = 50): Promise<LeaderboardEntry[]> => {
  const q = query(
    collection(db, 'userStats'),
    orderBy('arenaWins', 'desc'),
    orderBy('level', 'desc'),
    limit(limitCount)
  );

  const querySnapshot = await getDoc(doc(db, 'userStats', 'dummy'));
  
  // In a real implementation, fetch and map leaderboard data
  // This is a placeholder
  return [];
};

export const subscribeToLeaderboard = (
  limitCount: number,
  onUpdate: (leaderboard: LeaderboardEntry[]) => void,
  onError?: (error: Error) => void
) => {
  const q = query(
    collection(db, 'userStats'),
    orderBy('arenaWins', 'desc'),
    limit(limitCount)
  );

  return onSnapshot(q, (snapshot) => {
    const leaderboard: LeaderboardEntry[] = snapshot.docs.map((doc, index) => {
      const data = doc.data() as UserStats;
      return {
        userId: data.userId,
        username: 'Player', // Should come from user profile
        avatar: '😊',
        rating: 1200 + data.arenaWins * 10,
        wins: data.arenaWins,
        level: data.level,
        rank: index + 1
      };
    });
    onUpdate(leaderboard);
  }, onError);
};
