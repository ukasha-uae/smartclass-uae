'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useWallet } from '@/hooks/useWallet';

interface Player {
  id: string;
  name: string;
  avatar: string;
  score: number;
  correctAnswers: number;
}

interface BotMatchResultsProps {
  player: Player;
  bot: Player;
  totalQuestions: number;
  botDifficulty: string;
  onPlayAgain: () => void;
  onChangeDifficulty: () => void;
  playSound: (sound: string, volume?: number) => void;
}

interface Achievement {
  id: string;
  title: string;
  titleAr: string;
  icon: string;
  description: string;
  earned: boolean;
}

export default function BotMatchResults({
  player,
  bot,
  totalQuestions,
  botDifficulty,
  onPlayAgain,
  onChangeDifficulty,
  playSound,
}: BotMatchResultsProps) {
  const router = useRouter();
  const { addCoins } = useWallet();
  const [coinsAwarded, setCoinsAwarded] = useState(0);
  const playerWon = player.score > bot.score;
  const isDraw = player.score === bot.score;
  const accuracy = Math.round((player.correctAnswers / totalQuestions) * 100);
  const scoreDifference = Math.abs(player.score - bot.score);

  // Award coins on first render
  useEffect(() => {
    if (playerWon) {
      const baseReward = 10;
      const difficultyBonus = botDifficulty === 'hard' ? 15 : botDifficulty === 'medium' ? 10 : 5;
      const accuracyBonus = accuracy >= 90 ? 10 : accuracy >= 70 ? 5 : 0;
      const totalCoins = baseReward + difficultyBonus + accuracyBonus;
      
      addCoins(
        totalCoins,
        `Won vs ${bot.name} (${botDifficulty})`,
        `فاز ضد ${bot.name} (${botDifficulty === 'hard' ? 'صعب' : botDifficulty === 'medium' ? 'متوسط' : 'سهل'})`
      );
      setCoinsAwarded(totalCoins);
    }
  }, []); // Only run once

  // Determine performance level
  const getPerformanceRating = () => {
    if (accuracy >= 90) return { text: 'Outstanding!', textAr: 'متميز!', icon: '🌟', color: 'text-yellow-600' };
    if (accuracy >= 75) return { text: 'Excellent!', textAr: 'ممتاز!', icon: '⭐', color: 'text-blue-600' };
    if (accuracy >= 60) return { text: 'Good Job!', textAr: 'عمل جيد!', icon: '👍', color: 'text-green-600' };
    if (accuracy >= 50) return { text: 'Keep Trying!', textAr: 'استمر!', icon: '💪', color: 'text-orange-600' };
    return { text: 'Practice More!', textAr: 'تدرب أكثر!', icon: '📚', color: 'text-red-600' };
  };

  const performance = getPerformanceRating();

  // Calculate achievements earned
  const achievements: Achievement[] = [
    {
      id: 'first_win',
      title: 'First Victory',
      titleAr: 'أول انتصار',
      icon: '🏆',
      description: 'Won your first bot match',
      earned: playerWon,
    },
    {
      id: 'perfect',
      title: 'Perfect Score',
      titleAr: 'درجة كاملة',
      icon: '💯',
      description: 'Got all answers correct',
      earned: accuracy === 100,
    },
    {
      id: 'dominant',
      title: 'Dominant Win',
      titleAr: 'فوز ساحق',
      icon: '⚡',
      description: 'Won by 500+ points',
      earned: playerWon && scoreDifference >= 500,
    },
    {
      id: 'comeback',
      title: 'Never Give Up',
      titleAr: 'لا تستسلم أبداً',
      icon: '💪',
      description: 'Completed the match',
      earned: true,
    },
  ];

  const earnedAchievements = achievements.filter((a) => a.earned);

  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${
        playerWon
          ? 'from-yellow-400 via-orange-400 to-pink-500'
          : isDraw
          ? 'from-gray-400 to-gray-600'
          : 'from-purple-500 via-pink-500 to-red-500'
      } flex items-center justify-center p-3 sm:p-4`}
    >
      <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 max-w-4xl w-full shadow-2xl">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-block bg-cyan-100 text-cyan-800 px-4 sm:px-6 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold mb-3 sm:mb-4">
            🤖 Practice Match Complete
          </div>

          <div className="text-6xl sm:text-7xl lg:text-8xl mb-3 sm:mb-4 animate-bounce">
            {playerWon ? '🏆' : isDraw ? '🤝' : '💪'}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-2 sm:mb-3">
            {playerWon ? 'Victory!' : isDraw ? 'Draw!' : 'Good Try!'}
          </h1>
          <p className="text-2xl sm:text-3xl text-gray-700 mb-2" dir="rtl">
            {playerWon ? 'انتصار!' : isDraw ? 'تعادل!' : 'محاولة جيدة!'}
          </p>
          
          {/* Coin Reward */}
          {playerWon && coinsAwarded > 0 && (
            <div className="inline-flex items-center gap-2 bg-yellow-500/20 backdrop-blur-sm rounded-full px-4 py-2 border-2 border-yellow-500 mb-3 animate-bounce">
              <span className="text-2xl">💰</span>
              <div>
                <div className="text-yellow-900 font-bold text-lg">+{coinsAwarded.toLocaleString('ar-AE')} عملة</div>
                <div className="text-yellow-800 text-xs">+{coinsAwarded.toLocaleString('en-US')} Coins Earned</div>
              </div>
            </div>
          )}
          
          <p className="text-sm sm:text-base lg:text-lg text-gray-600 px-2">
            {playerWon
              ? `You defeated ${bot.name}!`
              : isDraw
              ? `You matched ${bot.name}'s performance!`
              : `${bot.name} won this round!`}
          </p>
        </div>

        {/* Score Comparison */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8">
          <div
            className={`p-3 sm:p-4 lg:p-6 rounded-xl sm:rounded-2xl ${
              playerWon ? 'bg-gradient-to-br from-green-100 to-green-200 border-2 sm:border-4 border-green-500' : 'bg-gray-100'
            }`}
          >
            <div className="text-center">
              <div className="text-4xl sm:text-5xl lg:text-6xl mb-2 sm:mb-3">{player.avatar}</div>
              <div className="font-bold text-gray-900 text-sm sm:text-base lg:text-xl mb-1 sm:mb-2 truncate">{player.name}</div>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-blue-600 mb-2 sm:mb-3">{player.score}</div>
              <div className="bg-white rounded-lg p-2 sm:p-3">
                <div className="text-xs sm:text-sm text-gray-600 mb-1">Accuracy</div>
                <div className="text-xl sm:text-2xl font-bold text-green-600">{accuracy}%</div>
                <div className="text-xs text-gray-500 mt-1">
                  {player.correctAnswers}/{totalQuestions} correct
                </div>
              </div>
            </div>
          </div>

          <div
            className={`p-3 sm:p-4 lg:p-6 rounded-xl sm:rounded-2xl ${
              !playerWon && !isDraw
                ? 'bg-gradient-to-br from-green-100 to-green-200 border-2 sm:border-4 border-green-500'
                : 'bg-gray-100'
            }`}
          >
            <div className="text-center">
              <div className="text-4xl sm:text-5xl lg:text-6xl mb-2 sm:mb-3">{bot.avatar}</div>
              <div className="font-bold text-gray-900 text-sm sm:text-base lg:text-xl mb-1 sm:mb-2 truncate">{bot.name}</div>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-blue-600 mb-2 sm:mb-3">{bot.score}</div>
              <div className="bg-white rounded-lg p-2 sm:p-3">
                <div className="text-xs sm:text-sm text-gray-600 mb-1">Accuracy</div>
                <div className="text-xl sm:text-2xl font-bold text-green-600">
                  {Math.round((bot.correctAnswers / totalQuestions) * 100)}%
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {bot.correctAnswers}/{totalQuestions} correct
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Rating */}
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl sm:rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8">
          <div className="text-center">
            <div className="text-4xl sm:text-5xl lg:text-6xl mb-2 sm:mb-3">{performance.icon}</div>
            <h3 className={`text-2xl sm:text-3xl font-bold ${performance.color} mb-1 sm:mb-2`}>{performance.text}</h3>
            <p className="text-xl sm:text-2xl text-gray-700" dir="rtl">
              {performance.textAr}
            </p>
          </div>
        </div>

        {/* Detailed Statistics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 lg:gap-4 mb-6 sm:mb-8">
          <div className="bg-blue-50 rounded-lg sm:rounded-xl p-3 sm:p-4 text-center">
            <div className="text-2xl sm:text-3xl font-bold text-blue-600">{player.correctAnswers}</div>
            <div className="text-xs sm:text-sm text-gray-600 mt-1">Correct</div>
            <div className="text-xs text-gray-500" dir="rtl">
              صحيح
            </div>
          </div>
          <div className="bg-red-50 rounded-lg sm:rounded-xl p-3 sm:p-4 text-center">
            <div className="text-2xl sm:text-3xl font-bold text-red-600">{totalQuestions - player.correctAnswers}</div>
            <div className="text-xs sm:text-sm text-gray-600 mt-1">Wrong</div>
            <div className="text-xs text-gray-500" dir="rtl">
              خطأ
            </div>
          </div>
          <div className="bg-green-50 rounded-lg sm:rounded-xl p-3 sm:p-4 text-center">
            <div className="text-2xl sm:text-3xl font-bold text-green-600">{accuracy}%</div>
            <div className="text-xs sm:text-sm text-gray-600 mt-1">Accuracy</div>
            <div className="text-xs text-gray-500" dir="rtl">
              دقة
            </div>
          </div>
          <div className="bg-purple-50 rounded-lg sm:rounded-xl p-3 sm:p-4 text-center">
            <div className="text-2xl sm:text-3xl font-bold text-purple-600">-</div>
            <div className="text-xs sm:text-sm text-gray-600 mt-1">Rating</div>
            <div className="text-xs text-gray-500" dir="rtl">
              التقييم
            </div>
          </div>
        </div>

        {/* Achievements */}
        {earnedAchievements.length > 0 && (
          <div className="bg-yellow-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8">
            <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-3 sm:mb-4 text-center">🎖️ Achievements Earned</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
              {earnedAchievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 text-center transform hover:scale-105 transition-transform"
                >
                  <div className="text-3xl sm:text-4xl mb-1 sm:mb-2">{achievement.icon}</div>
                  <div className="font-bold text-gray-900 text-xs sm:text-sm mb-1">{achievement.title}</div>
                  <div className="text-xs text-gray-600" dir="rtl">
                    {achievement.titleAr}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Practice Tips */}
        <div className="bg-cyan-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8">
          <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2 sm:mb-3 flex items-center gap-2">
            <span>💡</span> Training Tips
          </h3>
          <ul className="space-y-2 text-sm sm:text-base text-gray-700">
            {accuracy < 60 && (
              <li className="flex items-start gap-2">
                <span className="flex-shrink-0">📚</span>
                <span>Review the curriculum material before practicing again</span>
              </li>
            )}
            {botDifficulty === 'rookie' && playerWon && (
              <li className="flex items-start gap-2">
                <span className="flex-shrink-0">⬆️</span>
                <span>Ready for a challenge? Try Neural Nexus for harder questions!</span>
              </li>
            )}
            {botDifficulty === 'student' && playerWon && (
              <li className="flex items-start gap-2">
                <span className="flex-shrink-0">🚀</span>
                <span>Great progress! Challenge Quantum Mind for the ultimate test!</span>
              </li>
            )}
            {!playerWon && (
              <li className="flex items-start gap-2">
                <span className="flex-shrink-0">💪</span>
                <span>Practice makes perfect! Try again to improve your score</span>
              </li>
            )}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <button
            onClick={() => {
              playSound('click', 0.3);
              onPlayAgain();
            }}
            className="flex-1 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-bold py-3 sm:py-4 rounded-xl transition-all transform hover:scale-105 active:scale-95 shadow-lg"
          >
            <span className="text-base sm:text-lg">🔄 Practice Again</span>
          </button>
          <button
            onClick={() => {
              playSound('click', 0.3);
              onChangeDifficulty();
            }}
            className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 sm:py-4 rounded-xl transition-all transform hover:scale-105 active:scale-95 shadow-lg"
          >
            <span className="text-base sm:text-lg">🎯 Change Bot</span>
          </button>
          <button
            onClick={() => {
              playSound('click', 0.3);
              router.push('/arena');
            }}
            className="flex-1 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white font-bold py-3 sm:py-4 rounded-xl transition-all transform hover:scale-105 active:scale-95 shadow-lg"
          >
            <span className="text-base sm:text-lg">🏠 Back to Arena</span>
          </button>
        </div>

        {/* No Rating Change Reminder */}
        <div className="mt-4 sm:mt-6 text-center text-xs sm:text-sm text-gray-500 px-2">
          <p>
            💡 This is a practice match. Your rating will not change. Ready for ranked matches? Try multiplayer mode!
          </p>
        </div>
      </div>
    </div>
  );
}
