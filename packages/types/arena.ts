import { ArenaGameMode, ArenaMatch, Subject } from '@smartclass-uae/types';

// ============================================
// Arena Game Configuration
// ============================================

export interface GameModeConfig {
  id: ArenaGameMode;
  name: string;
  description: string;
  icon: string;
  players: { min: number; max: number };
  duration: number; // seconds
  questionsCount: number;
  pointsPerQuestion: number;
  isPremium: boolean;
}

export const GAME_MODES: GameModeConfig[] = [
  {
    id: ArenaGameMode.QUICK_MATCH,
    name: 'Quick Match',
    description: '1v1 rapid-fire battle',
    icon: '⚡',
    players: { min: 2, max: 2 },
    duration: 120,
    questionsCount: 10,
    pointsPerQuestion: 100,
    isPremium: false,
  },
  {
    id: ArenaGameMode.TEAM_BATTLE,
    name: 'Team Battle',
    description: '4v4 collaborative challenge',
    icon: '🏆',
    players: { min: 8, max: 8 },
    duration: 300,
    questionsCount: 20,
    pointsPerQuestion: 150,
    isPremium: true,
  },
  {
    id: ArenaGameMode.TOURNAMENT,
    name: 'Tournament',
    description: 'Bracket-style competition',
    icon: '👑',
    players: { min: 8, max: 32 },
    duration: 600,
    questionsCount: 25,
    pointsPerQuestion: 200,
    isPremium: true,
  },
  {
    id: ArenaGameMode.DAILY_CHALLENGE,
    name: 'Daily Challenge',
    description: 'Compete on leaderboard',
    icon: '📅',
    players: { min: 1, max: 1000 },
    duration: 180,
    questionsCount: 15,
    pointsPerQuestion: 120,
    isPremium: false,
  },
];

// ============================================
// Matchmaking System
// ============================================

export interface MatchmakingRequest {
  userId: string;
  username: string;
  rating: number;
  gameMode: ArenaGameMode;
  subject: Subject;
  curriculum: string;
  grade: string;
}

export class ArenaMatchmaker {
  private queue: Map<string, MatchmakingRequest[]> = new Map();
  
  addToQueue(request: MatchmakingRequest): void {
    const queueKey = this.getQueueKey(request);
    const queue = this.queue.get(queueKey) || [];
    queue.push(request);
    this.queue.set(queueKey, queue);
  }
  
  removeFromQueue(userId: string): void {
    this.queue.forEach((queue, key) => {
      const filtered = queue.filter(req => req.userId !== userId);
      this.queue.set(key, filtered);
    });
  }
  
  findMatch(request: MatchmakingRequest): MatchmakingRequest[] | null {
    const queueKey = this.getQueueKey(request);
    const queue = this.queue.get(queueKey) || [];
    
    const gameMode = GAME_MODES.find(mode => mode.id === request.gameMode);
    if (!gameMode) return null;
    
    // For Quick Match (1v1), find opponent with similar rating
    if (request.gameMode === ArenaGameMode.QUICK_MATCH) {
      const opponent = this.findOpponent(request, queue);
      if (opponent) {
        return [request, opponent];
      }
    }
    
    // For Team Battle, find 7 other players
    if (request.gameMode === ArenaGameMode.TEAM_BATTLE) {
      if (queue.length >= 7) {
        const teammates = queue.slice(0, 7);
        return [request, ...teammates];
      }
    }
    
    return null;
  }
  
  private findOpponent(
    request: MatchmakingRequest,
    queue: MatchmakingRequest[]
  ): MatchmakingRequest | null {
    const RATING_THRESHOLD = 200;
    
    const opponent = queue.find(
      req =>
        req.userId !== request.userId &&
        Math.abs(req.rating - request.rating) <= RATING_THRESHOLD
    );
    
    return opponent || null;
  }
  
  private getQueueKey(request: MatchmakingRequest): string {
    return `${request.gameMode}_${request.subject}_${request.curriculum}_${request.grade}`;
  }
}

// ============================================
// ELO Rating System
// ============================================

export class ELORatingSystem {
  private static readonly K_FACTOR = 32;
  
  static calculateNewRatings(
    player1Rating: number,
    player2Rating: number,
    player1Won: boolean
  ): { player1NewRating: number; player2NewRating: number } {
    const expectedScore1 = this.getExpectedScore(player1Rating, player2Rating);
    const expectedScore2 = this.getExpectedScore(player2Rating, player1Rating);
    
    const actualScore1 = player1Won ? 1 : 0;
    const actualScore2 = player1Won ? 0 : 1;
    
    const player1NewRating = Math.round(
      player1Rating + this.K_FACTOR * (actualScore1 - expectedScore1)
    );
    const player2NewRating = Math.round(
      player2Rating + this.K_FACTOR * (actualScore2 - expectedScore2)
    );
    
    return { player1NewRating, player2NewRating };
  }
  
  private static getExpectedScore(rating1: number, rating2: number): number {
    return 1 / (1 + Math.pow(10, (rating2 - rating1) / 400));
  }
}

// ============================================
// Question Generation
// ============================================

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  timeLimit: number;
  points: number;
  difficulty: 'easy' | 'medium' | 'hard';
  subject: Subject;
}

export const generateArenaQuestions = (
  subject: Subject,
  grade: string,
  count: number
): QuizQuestion[] => {
  // This would typically fetch from Firestore
  // For now, return mock data
  return Array.from({ length: count }, (_, i) => ({
    id: `q_${i + 1}`,
    question: `Sample question ${i + 1} for ${subject}`,
    options: ['Option A', 'Option B', 'Option C', 'Option D'],
    correctAnswer: Math.floor(Math.random() * 4),
    timeLimit: 20,
    points: 100,
    difficulty: ['easy', 'medium', 'hard'][Math.floor(Math.random() * 3)] as 'easy' | 'medium' | 'hard',
    subject,
  }));
};

// ============================================
// Anti-Cheat System
// ============================================

export class AntiCheatSystem {
  static validateAnswerTiming(
    submittedAt: Date,
    questionStartedAt: Date,
    minimumTime: number = 1000 // ms
  ): boolean {
    const timeTaken = submittedAt.getTime() - questionStartedAt.getTime();
    return timeTaken >= minimumTime;
  }
  
  static detectSuspiciousPatterns(answers: {
    questionId: string;
    timeTaken: number;
    isCorrect: boolean;
  }[]): boolean {
    // Check if all answers are suspiciously fast
    const averageTime = answers.reduce((sum, a) => sum + a.timeTaken, 0) / answers.length;
    if (averageTime < 2000) return true;
    
    // Check if perfect score with minimal time
    const correctCount = answers.filter(a => a.isCorrect).length;
    if (correctCount === answers.length && averageTime < 3000) return true;
    
    return false;
  }
}
