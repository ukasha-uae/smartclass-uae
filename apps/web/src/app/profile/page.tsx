'use client';

import React, { useState } from 'react';
import { 
  ACHIEVEMENTS, 
  getAchievementsByCategory,
  calculateLevel,
  getXPToNextLevel,
  checkAchievementProgress,
  type UserStats,
  type AchievementCategory
} from '@smartclass-uae/types/achievements';

// Mock user stats (replace with real data from Firebase/Zustand)
const mockUserStats: UserStats = {
  userId: 'user123',
  totalXP: 2450,
  level: 15,
  arenaWins: 23,
  arenaLosses: 12,
  totalMatches: 35,
  winStreak: 3,
  bestStreak: 7,
  questionsAnswered: 450,
  correctAnswers: 380,
  totalStudyTime: 1250, // ~20 hours
  lessonsCompleted: 18,
  labsCompleted: 5,
  perfectGames: 2,
  achievements: ['first_win', 'warrior', 'curious_mind', 'dedicated_student', 'perfect_game', 'level_10'],
  badges: [],
  lastActive: new Date()
};

export default function ProfilePage() {
  const [stats] = useState<UserStats>(mockUserStats);
  const [selectedCategory, setSelectedCategory] = useState<AchievementCategory | 'all'>('all');

  const xpProgress = getXPToNextLevel(stats.totalXP);
  const xpPercentage = ((stats.totalXP - getXPToNextLevel(stats.totalXP - 1).required) / 
    (xpProgress.required - getXPToNextLevel(stats.totalXP - 1).required)) * 100;

  const categories: { id: AchievementCategory | 'all'; label: string; labelAr: string; icon: string }[] = [
    { id: 'all', label: 'All', labelAr: 'الكل', icon: '🏅' },
    { id: 'arena', label: 'Arena', labelAr: 'الساحة', icon: '⚔️' },
    { id: 'learning', label: 'Learning', labelAr: 'التعلم', icon: '📚' },
    { id: 'milestone', label: 'Milestones', labelAr: 'الإنجازات', icon: '🎯' },
    { id: 'special', label: 'Special', labelAr: 'خاص', icon: '✨' }
  ];

  const filteredAchievements = selectedCategory === 'all' 
    ? ACHIEVEMENTS 
    : getAchievementsByCategory(selectedCategory);

  const unlockedCount = filteredAchievements.filter(a => stats.achievements.includes(a.id)).length;
  const totalRewards = ACHIEVEMENTS
    .filter(a => stats.achievements.includes(a.id))
    .reduce((sum, a) => sum + a.xpReward, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Profile Header */}
        <div className="bg-white rounded-3xl p-8 mb-6 shadow-2xl">
          <div className="flex items-center gap-6 mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-5xl">
              😊
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Ahmed Al Mansoori</h1>
              <p className="text-xl text-gray-600">Grade 8 • MoE Curriculum</p>
              <div className="flex gap-4 mt-2">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">
                  Rating: 1275
                </span>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-bold">
                  {unlockedCount} Achievements
                </span>
              </div>
            </div>
          </div>

          {/* Level Progress */}
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 text-white">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="text-5xl">⭐</span>
                <div>
                  <div className="text-3xl font-bold">Level {stats.level}</div>
                  <div className="text-sm opacity-90">
                    {stats.totalXP.toLocaleString()} XP
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm opacity-90">Next Level</div>
                <div className="text-2xl font-bold">{xpProgress.remaining} XP</div>
              </div>
            </div>
            <div className="w-full h-4 bg-white/30 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white rounded-full transition-all duration-500"
                style={{ width: `${xpPercentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-6 shadow-xl text-center">
            <div className="text-4xl mb-2">🏆</div>
            <div className="text-3xl font-bold text-blue-600">{stats.arenaWins}</div>
            <div className="text-sm text-gray-600">Arena Wins</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-xl text-center">
            <div className="text-4xl mb-2">🔥</div>
            <div className="text-3xl font-bold text-orange-600">{stats.bestStreak}</div>
            <div className="text-sm text-gray-600">Best Streak</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-xl text-center">
            <div className="text-4xl mb-2">✅</div>
            <div className="text-3xl font-bold text-green-600">
              {Math.round((stats.correctAnswers / stats.questionsAnswered) * 100)}%
            </div>
            <div className="text-sm text-gray-600">Accuracy</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-xl text-center">
            <div className="text-4xl mb-2">📚</div>
            <div className="text-3xl font-bold text-purple-600">{stats.lessonsCompleted}</div>
            <div className="text-sm text-gray-600">Lessons Done</div>
          </div>
        </div>

        {/* Achievements Section */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Achievements 🏅</h2>
              <p className="text-gray-600">
                {unlockedCount} of {filteredAchievements.length} unlocked • {totalRewards.toLocaleString()} XP earned
              </p>
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-6 py-3 rounded-xl font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span className="mr-2">{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>

          {/* Achievements Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredAchievements.map(achievement => {
              const isUnlocked = stats.achievements.includes(achievement.id);
              const progress = checkAchievementProgress(achievement, stats);
              
              const tierColors = {
                bronze: 'from-orange-700 to-orange-500',
                silver: 'from-gray-400 to-gray-300',
                gold: 'from-yellow-500 to-yellow-400',
                platinum: 'from-cyan-400 to-blue-500',
                diamond: 'from-purple-500 to-pink-500'
              };

              return (
                <div
                  key={achievement.id}
                  className={`rounded-2xl p-5 transition-all ${
                    isUnlocked
                      ? `bg-gradient-to-br ${tierColors[achievement.tier]} text-white shadow-lg`
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  <div className="flex items-start gap-4 mb-3">
                    <div className={`text-5xl ${!isUnlocked && 'grayscale opacity-50'}`}>
                      {achievement.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-1">{achievement.title}</h3>
                      <p className="text-sm opacity-90 mb-2" dir="rtl">{achievement.titleAr}</p>
                      <p className="text-sm opacity-80">{achievement.description}</p>
                    </div>
                  </div>

                  {!isUnlocked && (
                    <div className="mt-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Progress</span>
                        <span className="font-bold">{Math.round(progress)}%</span>
                      </div>
                      <div className="w-full h-2 bg-gray-300 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-500 transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {isUnlocked && (
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/30">
                      <span className="text-sm font-bold">✓ Unlocked</span>
                      <span className="text-sm">+{achievement.xpReward} XP</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
