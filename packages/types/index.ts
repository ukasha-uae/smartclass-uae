import { z } from 'zod';

// ============================================
// Curriculum Types
// ============================================

export enum CurriculumType {
  MOE = 'moe',
  UK = 'uk',
  IB = 'ib',
  AMERICAN = 'american',
}

export enum GradeLevel {
  // MoE Grades
  MOE_1 = 'moe_1',
  MOE_2 = 'moe_2',
  MOE_3 = 'moe_3',
  MOE_4 = 'moe_4',
  MOE_5 = 'moe_5',
  MOE_6 = 'moe_6',
  MOE_7 = 'moe_7',
  MOE_8 = 'moe_8',
  MOE_9 = 'moe_9',
  MOE_10 = 'moe_10',
  MOE_11 = 'moe_11',
  MOE_12 = 'moe_12',
  
  // UK Key Stages
  UK_KS1_Y1 = 'uk_ks1_y1',
  UK_KS1_Y2 = 'uk_ks1_y2',
  UK_KS2_Y3 = 'uk_ks2_y3',
  UK_KS2_Y4 = 'uk_ks2_y4',
  UK_KS2_Y5 = 'uk_ks2_y5',
  UK_KS2_Y6 = 'uk_ks2_y6',
  UK_KS3_Y7 = 'uk_ks3_y7',
  UK_KS3_Y8 = 'uk_ks3_y8',
  UK_KS3_Y9 = 'uk_ks3_y9',
  UK_KS4_Y10 = 'uk_ks4_y10',
  UK_KS4_Y11 = 'uk_ks4_y11',
  
  // IB Programmes
  IB_PYP_Y1 = 'ib_pyp_y1',
  IB_PYP_Y5 = 'ib_pyp_y5',
  IB_MYP_Y1 = 'ib_myp_y1',
  IB_MYP_Y5 = 'ib_myp_y5',
  IB_DP_Y1 = 'ib_dp_y1',
  IB_DP_Y2 = 'ib_dp_y2',
  
  // American Grades
  US_K = 'us_k',
  US_1 = 'us_1',
  US_2 = 'us_2',
  US_3 = 'us_3',
  US_4 = 'us_4',
  US_5 = 'us_5',
  US_6 = 'us_6',
  US_7 = 'us_7',
  US_8 = 'us_8',
  US_9 = 'us_9',
  US_10 = 'us_10',
  US_11 = 'us_11',
  US_12 = 'us_12',
}

export enum Subject {
  MATHEMATICS = 'mathematics',
  PHYSICS = 'physics',
  CHEMISTRY = 'chemistry',
  BIOLOGY = 'biology',
  ENGLISH = 'english',
  ARABIC = 'arabic',
  ISLAMIC_STUDIES = 'islamic_studies',
  SOCIAL_STUDIES = 'social_studies',
  COMPUTER_SCIENCE = 'computer_science',
}

export enum Language {
  ENGLISH = 'en',
  ARABIC = 'ar',
}

// ============================================
// User Types
// ============================================

export const UserProfileSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string(),
  avatar: z.string().url().optional(),
  curriculum: z.nativeEnum(CurriculumType),
  grade: z.nativeEnum(GradeLevel),
  language: z.nativeEnum(Language),
  arenaRating: z.number().default(1000),
  totalPoints: z.number().default(0),
  achievements: z.array(z.string()).default([]),
  createdAt: z.date(),
  updatedAt: z.date(),
  // Parent/Guardian info
  parentEmail: z.string().email().optional(),
  parentPhone: z.string().optional(),
});

export type UserProfile = z.infer<typeof UserProfileSchema>;

// ============================================
// Lesson Types
// ============================================

export const LessonSchema = z.object({
  id: z.string(),
  title: z.record(z.nativeEnum(Language), z.string()),
  description: z.record(z.nativeEnum(Language), z.string()),
  curriculum: z.nativeEnum(CurriculumType),
  grade: z.nativeEnum(GradeLevel),
  subject: z.nativeEnum(Subject),
  duration: z.number(),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
  content: z.object({
    sections: z.array(z.object({
      type: z.enum(['text', 'video', 'interactive', 'quiz']),
      content: z.string(),
      resources: z.array(z.string()).optional(),
    })),
  }),
  prerequisites: z.array(z.string()).default([]),
  learningOutcomes: z.array(z.string()),
  tags: z.array(z.string()),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Lesson = z.infer<typeof LessonSchema>;

export const LessonProgressSchema = z.object({
  userId: z.string(),
  lessonId: z.string(),
  status: z.enum(['not_started', 'in_progress', 'completed']),
  progress: z.number().min(0).max(100),
  lastAccessedAt: z.date(),
  completedAt: z.date().optional(),
  quizScore: z.number().optional(),
  timeSpent: z.number().default(0),
});

export type LessonProgress = z.infer<typeof LessonProgressSchema>;

// ============================================
// Arena Types
// ============================================

export enum ArenaGameMode {
  QUICK_MATCH = 'quick_match',
  TEAM_BATTLE = 'team_battle',
  TOURNAMENT = 'tournament',
  DAILY_CHALLENGE = 'daily_challenge',
}

export const ArenaMatchSchema = z.object({
  id: z.string(),
  mode: z.nativeEnum(ArenaGameMode),
  players: z.array(z.object({
    userId: z.string(),
    username: z.string(),
    rating: z.number(),
    score: z.number().default(0),
    correctAnswers: z.number().default(0),
  })),
  subject: z.nativeEnum(Subject),
  curriculum: z.nativeEnum(CurriculumType),
  grade: z.nativeEnum(GradeLevel),
  questions: z.array(z.object({
    id: z.string(),
    question: z.string(),
    options: z.array(z.string()),
    correctAnswer: z.number(),
    timeLimit: z.number(),
    points: z.number(),
  })),
  status: z.enum(['waiting', 'in_progress', 'completed']),
  startedAt: z.date().optional(),
  endedAt: z.date().optional(),
  winner: z.string().optional(),
  createdAt: z.date(),
});

export type ArenaMatch = z.infer<typeof ArenaMatchSchema>;

// ============================================
// Virtual Lab Types
// ============================================

export enum LabCategory {
  PHYSICS = 'physics',
  CHEMISTRY = 'chemistry',
  BIOLOGY = 'biology',
  MATHEMATICS = 'mathematics',
}

export const VirtualLabSchema = z.object({
  id: z.string(),
  title: z.record(z.nativeEnum(Language), z.string()),
  description: z.record(z.nativeEnum(Language), z.string()),
  category: z.nativeEnum(LabCategory),
  curriculum: z.nativeEnum(CurriculumType),
  grade: z.nativeEnum(GradeLevel),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
  estimatedTime: z.number(),
  objectives: z.array(z.string()),
  equipment: z.array(z.string()),
  procedure: z.array(z.object({
    step: z.number(),
    instruction: z.string(),
    image: z.string().optional(),
  })),
  interactiveElements: z.array(z.object({
    type: z.enum(['slider', 'input', 'button', 'canvas']),
    id: z.string(),
    label: z.string(),
    config: z.record(z.unknown()),
  })),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type VirtualLab = z.infer<typeof VirtualLabSchema>;

export const LabResultSchema = z.object({
  id: z.string(),
  userId: z.string(),
  labId: z.string(),
  results: z.record(z.unknown()),
  observations: z.string(),
  conclusion: z.string(),
  completedAt: z.date(),
  score: z.number().optional(),
});

export type LabResult = z.infer<typeof LabResultSchema>;

// ============================================
// AI Teacher Types
// ============================================

export const AIConversationSchema = z.object({
  id: z.string(),
  userId: z.string(),
  lessonId: z.string().optional(),
  messages: z.array(z.object({
    role: z.enum(['user', 'assistant', 'system']),
    content: z.string(),
    timestamp: z.date(),
  })),
  context: z.object({
    subject: z.nativeEnum(Subject),
    topic: z.string(),
    studentLevel: z.string(),
    learningStyle: z.enum(['visual', 'auditory', 'kinesthetic']).optional(),
  }),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type AIConversation = z.infer<typeof AIConversationSchema>;
