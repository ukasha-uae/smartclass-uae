import { z } from 'zod';

// Achievement Types
export const AchievementCategorySchema = z.enum([
  'arena',
  'learning',
  'social',
  'milestone',
  'special'
]);

export const AchievementTierSchema = z.enum([
  'bronze',
  'silver',
  'gold',
  'platinum',
  'diamond'
]);

export const AchievementSchema = z.object({
  id: z.string(),
  title: z.string(),
  titleAr: z.string(),
  description: z.string(),
  descriptionAr: z.string(),
  category: AchievementCategorySchema,
  tier: AchievementTierSchema,
  icon: z.string(), // emoji or icon name
  xpReward: z.number(),
  requirement: z.object({
    type: z.string(), // 'wins', 'streak', 'questions', 'accuracy', etc.
    target: z.number(),
    current: z.number().optional()
  }),
  unlocked: z.boolean().default(false),
  unlockedAt: z.date().optional()
});

export type Achievement = z.infer<typeof AchievementSchema>;
export type AchievementCategory = z.infer<typeof AchievementCategorySchema>;
export type AchievementTier = z.infer<typeof AchievementTierSchema>;

// User Stats Schema
export const UserStatsSchema = z.object({
  userId: z.string(),
  totalXP: z.number().default(0),
  level: z.number().default(1),
  arenaWins: z.number().default(0),
  arenaLosses: z.number().default(0),
  totalMatches: z.number().default(0),
  winStreak: z.number().default(0),
  bestStreak: z.number().default(0),
  questionsAnswered: z.number().default(0),
  correctAnswers: z.number().default(0),
  totalStudyTime: z.number().default(0), // in minutes
  lessonsCompleted: z.number().default(0),
  labsCompleted: z.number().default(0),
  perfectGames: z.number().default(0), // 10/10 in arena
  achievements: z.array(z.string()).default([]), // achievement IDs
  badges: z.array(z.string()).default([]), // badge IDs
  lastActive: z.date()
});

export type UserStats = z.infer<typeof UserStatsSchema>;

// Achievements Database
export const ACHIEVEMENTS: Achievement[] = [
  // Arena Achievements
  {
    id: 'first_win',
    title: 'First Victory',
    titleAr: 'أول انتصار',
    description: 'Win your first arena match',
    descriptionAr: 'اربح أول مباراة في الساحة',
    category: 'arena',
    tier: 'bronze',
    icon: '🎯',
    xpReward: 50,
    requirement: { type: 'wins', target: 1 },
    unlocked: false
  },
  {
    id: 'warrior',
    title: 'Arena Warrior',
    titleAr: 'محارب الساحة',
    description: 'Win 10 arena matches',
    descriptionAr: 'اربح 10 مباريات في الساحة',
    category: 'arena',
    tier: 'silver',
    icon: '⚔️',
    xpReward: 100,
    requirement: { type: 'wins', target: 10 },
    unlocked: false
  },
  {
    id: 'champion',
    title: 'Arena Champion',
    titleAr: 'بطل الساحة',
    description: 'Win 50 arena matches',
    descriptionAr: 'اربح 50 مباراة في الساحة',
    category: 'arena',
    tier: 'gold',
    icon: '👑',
    xpReward: 250,
    requirement: { type: 'wins', target: 50 },
    unlocked: false
  },
  {
    id: 'legend',
    title: 'Legendary Champion',
    titleAr: 'البطل الأسطوري',
    description: 'Win 100 arena matches',
    descriptionAr: 'اربح 100 مباراة في الساحة',
    category: 'arena',
    tier: 'platinum',
    icon: '🏆',
    xpReward: 500,
    requirement: { type: 'wins', target: 100 },
    unlocked: false
  },
  {
    id: 'unstoppable',
    title: 'Unstoppable Force',
    titleAr: 'القوة التي لا تقهر',
    description: 'Win 5 matches in a row',
    descriptionAr: 'اربح 5 مباريات متتالية',
    category: 'arena',
    tier: 'gold',
    icon: '🔥',
    xpReward: 200,
    requirement: { type: 'streak', target: 5 },
    unlocked: false
  },
  {
    id: 'perfect_game',
    title: 'Perfect Score',
    titleAr: 'النتيجة الكاملة',
    description: 'Answer all 10 questions correctly',
    descriptionAr: 'أجب على جميع الأسئلة العشرة بشكل صحيح',
    category: 'arena',
    tier: 'gold',
    icon: '💯',
    xpReward: 150,
    requirement: { type: 'perfect_games', target: 1 },
    unlocked: false
  },
  {
    id: 'speed_demon',
    title: 'Speed Demon',
    titleAr: 'شيطان السرعة',
    description: 'Win a match with average answer time under 5 seconds',
    descriptionAr: 'اربح مباراة بمتوسط وقت إجابة أقل من 5 ثوانٍ',
    category: 'arena',
    tier: 'platinum',
    icon: '⚡',
    xpReward: 300,
    requirement: { type: 'speed_win', target: 1 },
    unlocked: false
  },

  // Learning Achievements
  {
    id: 'curious_mind',
    title: 'Curious Mind',
    titleAr: 'العقل الفضولي',
    description: 'Complete your first lesson',
    descriptionAr: 'أكمل درسك الأول',
    category: 'learning',
    tier: 'bronze',
    icon: '📚',
    xpReward: 50,
    requirement: { type: 'lessons', target: 1 },
    unlocked: false
  },
  {
    id: 'dedicated_student',
    title: 'Dedicated Student',
    titleAr: 'الطالب المتفاني',
    description: 'Complete 25 lessons',
    descriptionAr: 'أكمل 25 درسًا',
    category: 'learning',
    tier: 'silver',
    icon: '📖',
    xpReward: 150,
    requirement: { type: 'lessons', target: 25 },
    unlocked: false
  },
  {
    id: 'scholar',
    title: 'Scholar',
    titleAr: 'العالم',
    description: 'Complete 100 lessons',
    descriptionAr: 'أكمل 100 درس',
    category: 'learning',
    tier: 'gold',
    icon: '🎓',
    xpReward: 300,
    requirement: { type: 'lessons', target: 100 },
    unlocked: false
  },
  {
    id: 'scientist',
    title: 'Young Scientist',
    titleAr: 'العالم الصغير',
    description: 'Complete 10 virtual lab experiments',
    descriptionAr: 'أكمل 10 تجارب مختبر افتراضية',
    category: 'learning',
    tier: 'gold',
    icon: '🔬',
    xpReward: 200,
    requirement: { type: 'labs', target: 10 },
    unlocked: false
  },
  {
    id: 'quiz_master',
    title: 'Quiz Master',
    titleAr: 'خبير الاختبارات',
    description: 'Answer 1000 questions correctly',
    descriptionAr: 'أجب على 1000 سؤال بشكل صحيح',
    category: 'learning',
    tier: 'platinum',
    icon: '🧠',
    xpReward: 400,
    requirement: { type: 'correct_answers', target: 1000 },
    unlocked: false
  },
  {
    id: 'accuracy_king',
    title: 'Accuracy King',
    titleAr: 'ملك الدقة',
    description: 'Maintain 90% accuracy over 100 questions',
    descriptionAr: 'حافظ على دقة 90٪ على مدى 100 سؤال',
    category: 'learning',
    tier: 'platinum',
    icon: '🎯',
    xpReward: 350,
    requirement: { type: 'accuracy', target: 90 },
    unlocked: false
  },

  // Milestone Achievements
  {
    id: 'level_10',
    title: 'Rising Star',
    titleAr: 'النجم الصاعد',
    description: 'Reach level 10',
    descriptionAr: 'وصل إلى المستوى 10',
    category: 'milestone',
    tier: 'silver',
    icon: '⭐',
    xpReward: 100,
    requirement: { type: 'level', target: 10 },
    unlocked: false
  },
  {
    id: 'level_25',
    title: 'Elite Student',
    titleAr: 'الطالب النخبة',
    description: 'Reach level 25',
    descriptionAr: 'وصل إلى المستوى 25',
    category: 'milestone',
    tier: 'gold',
    icon: '🌟',
    xpReward: 250,
    requirement: { type: 'level', target: 25 },
    unlocked: false
  },
  {
    id: 'level_50',
    title: 'Master Student',
    titleAr: 'الطالب الماهر',
    description: 'Reach level 50',
    descriptionAr: 'وصل إلى المستوى 50',
    category: 'milestone',
    tier: 'platinum',
    icon: '💫',
    xpReward: 500,
    requirement: { type: 'level', target: 50 },
    unlocked: false
  },
  {
    id: 'study_marathon',
    title: 'Study Marathon',
    titleAr: 'ماراثون الدراسة',
    description: 'Study for 50 hours total',
    descriptionAr: 'ادرس لمدة 50 ساعة إجمالاً',
    category: 'milestone',
    tier: 'gold',
    icon: '⏰',
    xpReward: 300,
    requirement: { type: 'study_time', target: 3000 }, // 50 hours in minutes
    unlocked: false
  },

  // Special Achievements
  {
    id: 'early_bird',
    title: 'Early Bird',
    titleAr: 'الطائر المبكر',
    description: 'Complete a lesson before 7 AM',
    descriptionAr: 'أكمل درسًا قبل الساعة 7 صباحًا',
    category: 'special',
    tier: 'silver',
    icon: '🌅',
    xpReward: 100,
    requirement: { type: 'early_lesson', target: 1 },
    unlocked: false
  },
  {
    id: 'night_owl',
    title: 'Night Owl',
    titleAr: 'بومة الليل',
    description: 'Complete a lesson after 11 PM',
    descriptionAr: 'أكمل درسًا بعد الساعة 11 مساءً',
    category: 'special',
    tier: 'silver',
    icon: '🦉',
    xpReward: 100,
    requirement: { type: 'late_lesson', target: 1 },
    unlocked: false
  },
  {
    id: 'uae_national_day',
    title: 'UAE National Day Spirit',
    titleAr: 'روح اليوم الوطني الإماراتي',
    description: 'Study on UAE National Day',
    descriptionAr: 'ادرس في اليوم الوطني لدولة الإمارات',
    category: 'special',
    tier: 'gold',
    icon: '🇦🇪',
    xpReward: 250,
    requirement: { type: 'special_date', target: 1 },
    unlocked: false
  },
  {
    id: 'seven_day_streak',
    title: 'Week Warrior',
    titleAr: 'محارب الأسبوع',
    description: 'Study 7 days in a row',
    descriptionAr: 'ادرس لمدة 7 أيام متتالية',
    category: 'special',
    tier: 'gold',
    icon: '📅',
    xpReward: 200,
    requirement: { type: 'daily_streak', target: 7 },
    unlocked: false
  },
  {
    id: 'thirty_day_streak',
    title: 'Consistency Master',
    titleAr: 'سيد الاتساق',
    description: 'Study 30 days in a row',
    descriptionAr: 'ادرس لمدة 30 يومًا متتاليًا',
    category: 'special',
    tier: 'diamond',
    icon: '💎',
    xpReward: 1000,
    requirement: { type: 'daily_streak', target: 30 },
    unlocked: false
  }
];

// Helper Functions
export function getAchievementsByCategory(category: AchievementCategory): Achievement[] {
  return ACHIEVEMENTS.filter(a => a.category === category);
}

export function getAchievementsByTier(tier: AchievementTier): Achievement[] {
  return ACHIEVEMENTS.filter(a => a.tier === tier);
}

export function getUnlockedAchievements(userStats: UserStats): Achievement[] {
  return ACHIEVEMENTS.filter(a => userStats.achievements.includes(a.id));
}

export function checkAchievementProgress(achievement: Achievement, stats: UserStats): number {
  const { type, target } = achievement.requirement;
  let current = 0;

  switch (type) {
    case 'wins':
      current = stats.arenaWins;
      break;
    case 'streak':
      current = stats.winStreak;
      break;
    case 'perfect_games':
      current = stats.perfectGames;
      break;
    case 'lessons':
      current = stats.lessonsCompleted;
      break;
    case 'labs':
      current = stats.labsCompleted;
      break;
    case 'correct_answers':
      current = stats.correctAnswers;
      break;
    case 'level':
      current = stats.level;
      break;
    case 'study_time':
      current = stats.totalStudyTime;
      break;
    case 'accuracy':
      current = stats.questionsAnswered > 0 
        ? Math.round((stats.correctAnswers / stats.questionsAnswered) * 100)
        : 0;
      break;
    default:
      current = 0;
  }

  return Math.min((current / target) * 100, 100);
}

export function checkNewAchievements(stats: UserStats): Achievement[] {
  const newAchievements: Achievement[] = [];

  for (const achievement of ACHIEVEMENTS) {
    // Skip if already unlocked
    if (stats.achievements.includes(achievement.id)) continue;

    const progress = checkAchievementProgress(achievement, stats);
    if (progress >= 100) {
      newAchievements.push(achievement);
    }
  }

  return newAchievements;
}

export function calculateLevel(xp: number): number {
  // Level formula: level = floor(sqrt(xp / 100))
  // Level 1: 0 XP, Level 2: 100 XP, Level 3: 400 XP, Level 4: 900 XP, etc.
  return Math.floor(Math.sqrt(xp / 100)) + 1;
}

export function getXPForLevel(level: number): number {
  // XP needed for level: (level - 1)^2 * 100
  return Math.pow(level - 1, 2) * 100;
}

export function getXPToNextLevel(currentXP: number): { current: number; required: number; remaining: number } {
  const currentLevel = calculateLevel(currentXP);
  const nextLevel = currentLevel + 1;
  const requiredForNext = getXPForLevel(nextLevel);
  
  return {
    current: currentXP,
    required: requiredForNext,
    remaining: requiredForNext - currentXP
  };
}
