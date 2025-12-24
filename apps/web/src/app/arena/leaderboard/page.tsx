'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMockUser } from '@/hooks/useMockUser';
import { useSoundEffects } from '@/hooks/useSoundEffects';

interface LeaderboardEntry {
  rank: number;
  id: string;
  name: string;
  avatar: string;
  score: number;
  wins: number;
  accuracy: number;
  isCurrentUser?: boolean;
}

// Mock leaderboard data
const generateMockLeaderboard = (currentUserId?: string): LeaderboardEntry[] => {
  const names = [
    'Ahmed Al Mazrouei', 'Fatima Hassan', 'Omar Abdullah', 'Sara Al Neyadi',
    'Khalid Mohammed', 'Layla Ibrahim', 'Zayed Rashid', 'Mariam Ahmed',
    'Ali Hassan', 'Noor Khalifa', 'Hassan Saeed', 'Amira Yousef',
    'Sultan Ali', 'Huda Mansoor', 'Rashid Hamdan', 'Noura Salem'
  ];
  
  const avatars = ['🧑‍🎓', '👨‍🎓', '👩‍🎓', '🦸', '🦸‍♀️', '🧙', '🧙‍♀️', '🥷', '👨‍🚀', '👩‍🚀', '🧑‍💻', '👨‍🔬', '👩‍🔬', '🌟', '💎', '🏆'];
  
  return Array.from({ length: 50 }, (_, i) => ({
    rank: i + 1,
    id: i === 5 && currentUserId ? currentUserId : `user_${i}`,
    name: i === 5 && currentUserId ? 'You' : names[i % names.length],
    avatar: avatars[i % avatars.length],
    score: Math.max(5000 - i * 100 + Math.floor(Math.random() * 50), 100),
    wins: Math.max(50 - i * 2 + Math.floor(Math.random() * 5), 1),
    accuracy: Math.max(95 - i * 1.5 + Math.random() * 5, 45),
    isCurrentUser: i === 5 && !!currentUserId,
  }));
};

type TimeFilter = 'daily' | 'weekly' | 'monthly' | 'all-time';

export default function LeaderboardPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useMockUser();
  const { playSound } = useSoundEffects();
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('all-time');
  const [leaderboard] = useState<LeaderboardEntry[]>(generateMockLeaderboard(user?.id));

  const handleFilterChange = (filter: TimeFilter) => {
    playSound('click');
    setTimeFilter(filter);
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return `#${rank}`;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1: return 'from-yellow-400 to-yellow-500 border-yellow-500';
      case 2: return 'from-gray-300 to-gray-400 border-gray-400';
      case 3: return 'from-orange-400 to-orange-500 border-orange-500';
      default: return 'from-blue-500/20 to-purple-500/20 border-white/20';
    }
  };

  const currentUserEntry = leaderboard.find(entry => entry.isCurrentUser);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <button
            onClick={() => {
              playSound('click');
              router.push('/arena');
            }}
            className="mb-6 text-white/70 hover:text-white transition-colors flex items-center gap-2 mx-auto"
          >
            ← Back to Arena
          </button>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            🏆 Leaderboard
          </h1>
          <p className="text-lg sm:text-xl text-purple-200">
            Top players in the arena
          </p>
        </div>

        {/* Time Filters */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-3 sm:p-4 border-2 border-white/20 mb-6 sm:mb-8">
          <div className="grid grid-cols-4 gap-2 sm:gap-3">
            {(['daily', 'weekly', 'monthly', 'all-time'] as TimeFilter[]).map((filter) => (
              <button
                key={filter}
                onClick={() => handleFilterChange(filter)}
                className={`py-2 sm:py-3 px-2 sm:px-4 rounded-xl font-bold text-xs sm:text-sm lg:text-base transition-all ${
                  timeFilter === filter
                    ? 'bg-white text-purple-900 shadow-lg scale-105'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {filter === 'all-time' ? 'All Time' : filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Current User Position (if authenticated) */}
        {isAuthenticated && currentUserEntry && (
          <div className={`bg-gradient-to-r ${getRankColor(currentUserEntry.rank)} backdrop-blur-lg rounded-2xl p-4 sm:p-6 border-4 border-yellow-400 mb-6 sm:mb-8 shadow-2xl animate-pulse-slow`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                <div className="text-3xl sm:text-4xl font-bold text-white flex-shrink-0">
                  {getRankIcon(currentUserEntry.rank)}
                </div>
                <div className="text-3xl sm:text-4xl flex-shrink-0">{currentUserEntry.avatar}</div>
                <div className="min-w-0">
                  <div className="text-white font-bold text-lg sm:text-xl lg:text-2xl truncate flex items-center gap-2">
                    {currentUserEntry.name}
                    <span className="text-yellow-300">👑</span>
                  </div>
                  <div className="text-white/80 text-sm sm:text-base">Your Rank</div>
                </div>
              </div>
              <div className="text-right flex-shrink-0 ml-4">
                <div className="text-2xl sm:text-3xl font-bold text-white">{currentUserEntry.score.toLocaleString()}</div>
                <div className="text-white/80 text-xs sm:text-sm">{currentUserEntry.wins} wins</div>
              </div>
            </div>
          </div>
        )}

        {/* Top 3 Podium */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
          {leaderboard.slice(0, 3).map((entry, index) => {
            const heights = ['h-32 sm:h-40', 'h-40 sm:h-48', 'h-28 sm:h-36'];
            const orders = [1, 0, 2]; // Silver, Gold, Bronze
            const actualIndex = orders.indexOf(index);
            
            return (
              <div
                key={entry.id}
                className={`${heights[actualIndex]} flex flex-col justify-end`}
                style={{ order: orders[index] }}
              >
                <div className={`bg-gradient-to-br ${getRankColor(entry.rank)} backdrop-blur-lg rounded-t-2xl p-3 sm:p-4 border-4 ${getRankColor(entry.rank).split(' ')[2]} text-center`}>
                  <div className="text-4xl sm:text-5xl mb-2">{entry.avatar}</div>
                  <div className="text-lg sm:text-xl font-bold text-white mb-1 truncate">{entry.name}</div>
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1">{entry.score.toLocaleString()}</div>
                  <div className="text-xs sm:text-sm text-white/80">{entry.wins} wins</div>
                </div>
                <div className={`bg-gradient-to-b ${getRankColor(entry.rank)} h-12 sm:h-16 flex items-center justify-center text-2xl sm:text-3xl font-bold text-white border-4 ${getRankColor(entry.rank).split(' ')[2]} border-t-0 rounded-b-2xl`}>
                  {getRankIcon(entry.rank)}
                </div>
              </div>
            );
          })}
        </div>

        {/* Full Leaderboard */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 sm:p-6 border-2 border-white/20">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">Full Rankings</h2>
          
          <div className="space-y-2">
            {leaderboard.slice(3, 50).map((entry) => (
              <div
                key={entry.id}
                className={`${
                  entry.isCurrentUser
                    ? 'bg-yellow-500/20 border-yellow-400'
                    : 'bg-white/5 border-white/10'
                } backdrop-blur-sm rounded-xl p-3 sm:p-4 border-2 hover:bg-white/10 transition-all`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                    <div className="text-lg sm:text-xl font-bold text-white/70 w-8 sm:w-10 text-center flex-shrink-0">
                      #{entry.rank}
                    </div>
                    <div className="text-2xl sm:text-3xl flex-shrink-0">{entry.avatar}</div>
                    <div className="min-w-0 flex-1">
                      <div className="text-white font-bold text-sm sm:text-base lg:text-lg truncate flex items-center gap-2">
                        {entry.name}
                        {entry.isCurrentUser && <span className="text-yellow-400 text-xs">(You)</span>}
                      </div>
                      <div className="text-white/60 text-xs sm:text-sm">
                        {entry.wins} wins • {entry.accuracy.toFixed(0)}% accuracy
                      </div>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0 ml-4">
                    <div className="text-xl sm:text-2xl font-bold text-white">{entry.score.toLocaleString()}</div>
                    <div className="text-white/60 text-xs">points</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Footer */}
        <div className="mt-6 sm:mt-8 text-center">
          <p className="text-purple-200 text-sm sm:text-base">
            💡 Earn points by winning matches and achieving high accuracy!
          </p>
          <p className="text-purple-300 text-xs sm:text-sm mt-2">
            Rankings update in real-time • Play more to climb higher
          </p>
        </div>
      </div>
    </div>
  );
}
