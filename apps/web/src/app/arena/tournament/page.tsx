'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useMockUser } from '@/hooks/useMockUser';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { useWallet } from '@/hooks/useWallet';

interface Tournament {
  id: string;
  name: string;
  nameAr: string;
  status: 'waiting' | 'in-progress' | 'completed';
  entryFee: number;
  prizePool: number;
  maxPlayers: 8 | 16 | 32;
  currentPlayers: number;
  startTime: Date;
  players: TournamentPlayer[];
}

interface TournamentPlayer {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  seed: number;
}

// Generate mock tournaments
const generateMockTournaments = (): Tournament[] => {
  const now = new Date();
  const tournaments: Tournament[] = [
    {
      id: 'tour_1',
      name: 'Bronze Cup',
      nameAr: 'كأس البرونز',
      status: 'waiting',
      entryFee: 100,
      prizePool: 800,
      maxPlayers: 8,
      currentPlayers: 6,
      startTime: new Date(now.getTime() + 5 * 60000), // 5 minutes
      players: []
    },
    {
      id: 'tour_2',
      name: 'Silver Championship',
      nameAr: 'بطولة الفضة',
      status: 'waiting',
      entryFee: 250,
      prizePool: 2000,
      maxPlayers: 8,
      currentPlayers: 3,
      startTime: new Date(now.getTime() + 15 * 60000), // 15 minutes
      players: []
    },
    {
      id: 'tour_3',
      name: 'Gold Masters',
      nameAr: 'ماسترز الذهب',
      status: 'in-progress',
      entryFee: 500,
      prizePool: 4000,
      maxPlayers: 8,
      currentPlayers: 8,
      startTime: new Date(now.getTime() - 10 * 60000), // Started 10 min ago
      players: []
    },
    {
      id: 'tour_4',
      name: 'Diamond Elite',
      nameAr: 'نخبة الماس',
      status: 'waiting',
      entryFee: 1000,
      prizePool: 8000,
      maxPlayers: 16,
      currentPlayers: 12,
      startTime: new Date(now.getTime() + 30 * 60000), // 30 minutes
      players: []
    },
  ];
  return tournaments;
};

export default function TournamentPage() {
  const router = useRouter();
  const { user, isAuthenticated, loading } = useMockUser();
  const { playSound } = useSoundEffects();
  const { coins, spendCoins } = useWallet();
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [selectedTab, setSelectedTab] = useState<'available' | 'active' | 'completed' | 'all'>('available');

  useEffect(() => {
    setTournaments(generateMockTournaments());
  }, []);

  const handleJoinTournament = (tournament: Tournament) => {
    if (!isAuthenticated) {
      router.push('/arena/tournament/login');
      return;
    }

    if (coins < tournament.entryFee) {
      playSound('wrong');
      alert('Not enough coins! Visit the wallet to learn how to earn more.');
      return;
    }

    const success = spendCoins(tournament.entryFee, `Joined ${tournament.name}`, `انضم إلى ${tournament.nameAr}`);
    if (success) {
      playSound('coin');
      alert(`✅ Tournament joined! ${tournament.entryFee} coins deducted.`);
      // In real implementation, would join tournament and navigate
      router.push(`/arena/tournament/${tournament.id}`);
    } else {
      playSound('wrong');
      alert('Failed to join tournament. Please try again.');
    }
  };

  const handleViewTournament = (tournamentId: string) => {
    playSound('click');
    router.push(`/arena/tournament/${tournamentId}`);
  };

  const getTimeUntilStart = (startTime: Date) => {
    const now = new Date();
    const diff = startTime.getTime() - now.getTime();
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    
    if (minutes > 0) {
      return `${minutes}m ${seconds}s`;
    }
    return `${seconds}s`;
  };

  const filteredTournaments = tournaments.filter(t => {
    if (selectedTab === 'available') return t.status === 'waiting';
    if (selectedTab === 'active') return t.status === 'in-progress';
    if (selectedTab === 'completed') return t.status === 'completed';
    return true;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-900 via-orange-900 to-red-900 flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-900 via-orange-900 to-red-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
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

          <div className="inline-block mb-4">
            <div className="text-6xl sm:text-7xl mb-4">👑</div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-2">
              Tournament Mode
            </h1>
            <p className="text-lg sm:text-xl text-yellow-200" dir="rtl">
              وضع البطولة
            </p>
          </div>

          {/* User Coins */}
          {isAuthenticated && (
            <div className="inline-flex items-center gap-2 bg-yellow-500/20 backdrop-blur-lg rounded-2xl px-6 py-3 border-2 border-yellow-400/50">
              <span className="text-2xl">💰</span>
              <div className="text-left">
                <div className="text-sm text-yellow-200">Your Coins</div>
                <div className="text-2xl font-bold text-white">{coins.toLocaleString()}</div>
              </div>
            </div>
          )}
        </div>

        {/* Info Banner */}
        <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-lg rounded-2xl p-4 sm:p-6 border-2 border-yellow-400/50 mb-6 sm:mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-3xl mb-2">🏆</div>
              <div className="text-white font-bold">Win Big Prizes</div>
              <div className="text-yellow-200 text-sm">Up to 8000 coins</div>
            </div>
            <div>
              <div className="text-3xl mb-2">⚔️</div>
              <div className="text-white font-bold">Bracket Competition</div>
              <div className="text-yellow-200 text-sm">Single Elimination</div>
            </div>
            <div>
              <div className="text-3xl mb-2">⭐</div>
              <div className="text-white font-bold">Earn Glory</div>
              <div className="text-yellow-200 text-sm">Top the leaderboard</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-3 sm:p-4 border-2 border-white/20 mb-6 sm:mb-8">
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {(['available', 'active', 'completed'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  playSound('click');
                  setSelectedTab(tab);
                }}
                className={`py-2 sm:py-3 px-2 sm:px-4 rounded-xl font-bold text-xs sm:text-sm lg:text-base transition-all ${
                  selectedTab === tab
                    ? 'bg-white text-orange-900 shadow-lg scale-105'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {tab === 'available' && '📋 Available'}
                {tab === 'active' && '⚔️ Active'}
                {tab === 'completed' && '✅ Completed'}
              </button>
            ))}
          </div>
        </div>

        {/* Tournaments List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {filteredTournaments.map((tournament) => (
            <div
              key={tournament.id}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 sm:p-6 border-2 border-white/20 hover:border-yellow-400/50 transition-all"
            >
              {/* Tournament Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
                    {tournament.name}
                  </h3>
                  <p className="text-yellow-200 text-sm sm:text-base" dir="rtl">
                    {tournament.nameAr}
                  </p>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                  tournament.status === 'waiting' 
                    ? 'bg-green-500 text-white'
                    : tournament.status === 'in-progress'
                    ? 'bg-yellow-500 text-black'
                    : 'bg-gray-500 text-white'
                }`}>
                  {tournament.status === 'waiting' && 'Open'}
                  {tournament.status === 'in-progress' && 'Live'}
                  {tournament.status === 'completed' && 'Ended'}
                </div>
              </div>

              {/* Tournament Stats */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-white/10 rounded-xl p-3 text-center">
                  <div className="text-yellow-400 text-xs mb-1">Entry Fee</div>
                  <div className="text-white font-bold text-lg flex items-center justify-center gap-1">
                    <span>💰</span> {tournament.entryFee}
                  </div>
                </div>
                <div className="bg-white/10 rounded-xl p-3 text-center">
                  <div className="text-yellow-400 text-xs mb-1">Prize Pool</div>
                  <div className="text-white font-bold text-lg flex items-center justify-center gap-1">
                    <span>🏆</span> {tournament.prizePool}
                  </div>
                </div>
              </div>

              {/* Players Progress */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-yellow-200">Players</span>
                  <span className="text-white font-bold">
                    {tournament.currentPlayers}/{tournament.maxPlayers}
                  </span>
                </div>
                <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 transition-all"
                    style={{ width: `${(tournament.currentPlayers / tournament.maxPlayers) * 100}%` }}
                  />
                </div>
              </div>

              {/* Time/Action */}
              {tournament.status === 'waiting' && (
                <>
                  <div className="text-center text-yellow-200 text-sm mb-3">
                    Starts in: <span className="font-bold text-white">{getTimeUntilStart(tournament.startTime)}</span>
                  </div>
                  <button
                    onClick={() => handleJoinTournament(tournament)}
                    disabled={!isAuthenticated || coins < tournament.entryFee}
                    className={`w-full py-3 rounded-xl font-bold text-base sm:text-lg transition-all ${
                      isAuthenticated && coins >= tournament.entryFee
                        ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white hover:scale-105 shadow-lg'
                        : 'bg-gray-500 text-gray-300 cursor-not-allowed'
                    }`}
                  >
                    {!isAuthenticated ? '🔒 Login Required' : 
                     coins < tournament.entryFee ? '💰 Not Enough Coins' :
                     '🎮 Join Tournament'}
                  </button>
                </>
              )}

              {tournament.status === 'in-progress' && (
                <button
                  onClick={() => handleViewTournament(tournament.id)}
                  className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white py-3 rounded-xl font-bold text-base sm:text-lg hover:scale-105 transition-all shadow-lg"
                >
                  👁️ Watch Live
                </button>
              )}

              {tournament.status === 'completed' && (
                <button
                  onClick={() => handleViewTournament(tournament.id)}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-xl font-bold text-base sm:text-lg hover:scale-105 transition-all shadow-lg"
                >
                  📊 View Results
                </button>
              )}
            </div>
          ))}

          {filteredTournaments.length === 0 && (
            <div className="col-span-2 text-center py-12">
              <div className="text-6xl mb-4">🏆</div>
              <p className="text-white text-xl mb-2">No tournaments {selectedTab}</p>
              <p className="text-yellow-200">Check back soon for new tournaments!</p>
            </div>
          )}
        </div>

        {/* How to Play */}
        <div className="mt-8 bg-white/10 backdrop-blur-lg rounded-2xl p-4 sm:p-6 border-2 border-white/20">
          <h2 className="text-2xl font-bold text-white mb-4 text-center">How Tournaments Work</h2>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-3xl mb-2">1️⃣</div>
              <div className="text-white font-bold mb-1">Join</div>
              <div className="text-yellow-200 text-sm">Pay entry fee to join</div>
            </div>
            <div>
              <div className="text-3xl mb-2">2️⃣</div>
              <div className="text-white font-bold mb-1">Wait</div>
              <div className="text-yellow-200 text-sm">Tournament starts when full</div>
            </div>
            <div>
              <div className="text-3xl mb-2">3️⃣</div>
              <div className="text-white font-bold mb-1">Compete</div>
              <div className="text-yellow-200 text-sm">Win matches to advance</div>
            </div>
            <div>
              <div className="text-3xl mb-2">4️⃣</div>
              <div className="text-white font-bold mb-1">Win!</div>
              <div className="text-yellow-200 text-sm">Take home the prize</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
