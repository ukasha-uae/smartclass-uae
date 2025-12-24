'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { useWallet } from '@/hooks/useWallet';
import { useMockUser } from '@/hooks/useMockUser';

interface Player {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  seed: number;
}

interface Match {
  id: string;
  round: number;
  matchNumber: number;
  player1: Player | null;
  player2: Player | null;
  winner: Player | null;
  status: 'pending' | 'in-progress' | 'completed';
  score1?: number;
  score2?: number;
}

// Generate mock tournament bracket
const generateMockBracket = (size: 8 | 16 = 8): Match[] => {
  const players: Player[] = Array.from({ length: size }, (_, i) => ({
    id: `player_${i}`,
    name: ['Ahmed', 'Fatima', 'Omar', 'Sara', 'Khalid', 'Layla', 'Zayed', 'Mariam', 'Ali', 'Noor', 'Hassan', 'Amira', 'Sultan', 'Huda', 'Rashid', 'Noura'][i % 16],
    avatar: ['🧑‍🎓', '👨‍🎓', '👩‍🎓', '🦸', '🦸‍♀️', '🧙', '🧙‍♀️', '🥷'][i % 8],
    rating: 1200 + Math.floor(Math.random() * 400),
    seed: i + 1,
  }));

  const matches: Match[] = [];
  let matchId = 0;

  // Round 1 (Quarter-finals for 8 players)
  const numRounds = size === 8 ? 3 : 4; // 3 rounds for 8 players, 4 for 16
  const firstRoundMatches = size / 2;

  for (let i = 0; i < firstRoundMatches; i++) {
    matches.push({
      id: `match_${matchId++}`,
      round: 1,
      matchNumber: i + 1,
      player1: players[i * 2],
      player2: players[i * 2 + 1],
      winner: i < 3 ? players[i * 2] : null, // Mock: first 3 matches completed
      status: i < 3 ? 'completed' : i === 3 ? 'in-progress' : 'pending',
      score1: i < 3 ? (i % 2 === 0 ? 8 : 6) : undefined,
      score2: i < 3 ? (i % 2 === 0 ? 4 : 8) : undefined,
    });
  }

  // Round 2 (Semi-finals)
  for (let i = 0; i < firstRoundMatches / 2; i++) {
    const prevMatch1 = matches[i * 2];
    const prevMatch2 = matches[i * 2 + 1];
    matches.push({
      id: `match_${matchId++}`,
      round: 2,
      matchNumber: i + 1,
      player1: prevMatch1.winner,
      player2: prevMatch2.winner,
      winner: i === 0 ? prevMatch1.winner : null,
      status: i === 0 ? 'completed' : 'pending',
      score1: i === 0 ? 9 : undefined,
      score2: i === 0 ? 5 : undefined,
    });
  }

  // Finals
  const semiFinal1 = matches[matches.length - 2];
  const semiFinal2 = matches[matches.length - 1];
  matches.push({
    id: `match_${matchId++}`,
    round: 3,
    matchNumber: 1,
    player1: semiFinal1.winner,
    player2: semiFinal2.winner,
    winner: null,
    status: 'pending',
  });

  return matches;
};

export default function TournamentBracketPage() {
  const router = useRouter();
  const params = useParams();
  const { playSound } = useSoundEffects();
  const { addCoins } = useWallet();
  const { user } = useMockUser();
  const [matches, setMatches] = useState<Match[]>([]);
  const [tournamentName] = useState('Gold Masters Tournament');
  const [prizePool] = useState(4000);
  const [tournamentCompleted, setTournamentCompleted] = useState(false);
  const [prizeClaimed, setPrizeClaimed] = useState(false);

  useEffect(() => {
    setMatches(generateMockBracket(8));
  }, []);

  const getRoundName = (round: number, totalRounds: number) => {
    if (round === totalRounds) return 'Final';
    if (round === totalRounds - 1) return 'Semi-Final';
    if (round === totalRounds - 2) return 'Quarter-Final';
    return `Round ${round}`;
  };

  const totalRounds = Math.max(...matches.map(m => m.round));

  const getMatchesByRound = (round: number) => {
    return matches.filter(m => m.round === round);
  };

  const getPrizeForPosition = (position: 1 | 2 | 3) => {
    if (position === 1) return Math.floor(prizePool * 0.5);
    if (position === 2) return Math.floor(prizePool * 0.3);
    return Math.floor(prizePool * 0.2);
  };

  const simulateTournament = () => {
    playSound('click');
    const updatedMatches = [...matches];
    
    // Complete all matches
    updatedMatches.forEach(match => {
      if (match.status !== 'completed' && match.player1 && match.player2) {
        match.status = 'completed';
        // Random winner
        match.winner = Math.random() > 0.5 ? match.player1 : match.player2;
        match.score1 = Math.floor(Math.random() * 5) + 5;
        match.score2 = Math.floor(Math.random() * 5) + 3;
      }
    });

    // Progress winners through rounds
    const byRound = updatedMatches.reduce((acc, match) => {
      if (!acc[match.round]) acc[match.round] = [];
      acc[match.round].push(match);
      return acc;
    }, {} as Record<number, Match[]>);

    for (let round = 1; round < totalRounds; round++) {
      const currentMatches = byRound[round];
      const nextMatches = byRound[round + 1];
      
      currentMatches.forEach((match, i) => {
        if (match.winner && nextMatches) {
          const nextMatchIndex = Math.floor(i / 2);
          const nextMatch = nextMatches[nextMatchIndex];
          if (nextMatch) {
            if (i % 2 === 0) {
              nextMatch.player1 = match.winner;
            } else {
              nextMatch.player2 = match.winner;
            }
          }
        }
      });
    }

    setMatches(updatedMatches);
    setTournamentCompleted(true);
    playSound('victory', 0.5);
  };

  const claimPrize = () => {
    if (prizeClaimed || !tournamentCompleted) return;
    
    const finalMatch = matches.find(m => m.round === totalRounds);
    const winner = finalMatch?.winner;
    const loser = finalMatch?.player1?.id === winner?.id ? finalMatch?.player2 : finalMatch?.player1;
    
    // Simulate user finishing in one of the top 3 positions
    const userPosition = Math.random() < 0.4 ? 1 : Math.random() < 0.5 ? 2 : 3;
    const prize = getPrizeForPosition(userPosition as 1 | 2 | 3);
    
    addCoins(prize, `Won Tournament (${userPosition === 1 ? '1st' : userPosition === 2 ? '2nd' : '3rd'} Place)`, `فاز بالبطولة (المركز ${userPosition === 1 ? 'الأول' : userPosition === 2 ? 'الثاني' : 'الثالث'})`);
    setPrizeClaimed(true);
    playSound('achievement', 0.7);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-900 via-orange-900 to-red-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <button
            onClick={() => {
              playSound('click');
              router.push('/arena/tournament');
            }}
            className="mb-6 text-white/70 hover:text-white transition-colors flex items-center gap-2 mx-auto"
          >
            ← Back to Tournaments
          </button>

          <div className="text-6xl mb-4">👑</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2">
            {tournamentName}
          </h1>
          <div className="inline-flex items-center gap-2 bg-yellow-500/20 backdrop-blur-lg rounded-2xl px-6 py-3 border-2 border-yellow-400/50">
            <span className="text-2xl">🏆</span>
            <div>
              <div className="text-sm text-yellow-200">Prize Pool</div>
              <div className="text-2xl font-bold text-white">{prizePool.toLocaleString()} coins</div>
            </div>
          </div>
        </div>

        {/* Prize Distribution */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl p-3 sm:p-4 text-center">
            <div className="text-4xl sm:text-5xl mb-2">🥇</div>
            <div className="text-lg sm:text-xl font-bold text-yellow-900">1st Place</div>
            <div className="text-2xl sm:text-3xl font-bold text-white">{getPrizeForPosition(1).toLocaleString('en-US')}</div>
            <div className="text-sm text-yellow-900">coins</div>
          </div>
          <div className="bg-gradient-to-br from-gray-300 to-gray-400 rounded-2xl p-3 sm:p-4 text-center">
            <div className="text-4xl sm:text-5xl mb-2">🥈</div>
            <div className="text-lg sm:text-xl font-bold text-gray-800">2nd Place</div>
            <div className="text-2xl sm:text-3xl font-bold text-white">{getPrizeForPosition(2).toLocaleString('en-US')}</div>
            <div className="text-sm text-gray-800">coins</div>
          </div>
          <div className="bg-gradient-to-br from-orange-400 to-orange-500 rounded-2xl p-3 sm:p-4 text-center">
            <div className="text-4xl sm:text-5xl mb-2">🥉</div>
            <div className="text-lg sm:text-xl font-bold text-orange-900">3rd Place</div>
            <div className="text-2xl sm:text-3xl font-bold text-white">{getPrizeForPosition(3).toLocaleString('en-US')}</div>
            <div className="text-sm text-orange-900">coins</div>
          </div>
        </div>

        {/* Tournament Actions */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8">
          {!tournamentCompleted ? (
            <button
              onClick={simulateTournament}
              className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-4 px-6 rounded-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <span className="text-2xl">⚡</span>
              <span>Simulate Tournament</span>
            </button>
          ) : (
            <button
              onClick={claimPrize}
              disabled={prizeClaimed}
              className={`flex-1 ${
                prizeClaimed
                  ? 'bg-gray-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 animate-pulse'
              } text-white font-bold py-4 px-6 rounded-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2`}
            >
              <span className="text-2xl">{prizeClaimed ? '✅' : '🏆'}</span>
              <span>{prizeClaimed ? 'Prize Claimed!' : 'Claim Your Prize'}</span>
            </button>
          )}
        </div>

        {/* Tournament Bracket */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 sm:p-6 border-2 border-white/20">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 text-center">Tournament Bracket</h2>

          {/* Desktop Bracket View (horizontal) */}
          <div className="hidden lg:block overflow-x-auto">
            <div className="flex gap-8 justify-center min-w-max pb-4">
              {Array.from({ length: totalRounds }, (_, i) => i + 1).map((round) => (
                <div key={round} className="flex flex-col gap-4" style={{ minWidth: '250px' }}>
                  <h3 className="text-xl font-bold text-yellow-400 text-center mb-4">
                    {getRoundName(round, totalRounds)}
                  </h3>
                  <div className="flex flex-col gap-6">
                    {getMatchesByRound(round).map((match) => (
                      <div
                        key={match.id}
                        className={`bg-white/10 backdrop-blur-sm rounded-xl p-4 border-2 ${
                          match.status === 'in-progress'
                            ? 'border-yellow-400 animate-pulse'
                            : match.status === 'completed'
                            ? 'border-green-500'
                            : 'border-white/30'
                        }`}
                      >
                        {/* Player 1 */}
                        <div className={`flex items-center gap-3 p-3 rounded-lg mb-2 ${
                          match.winner?.id === match.player1?.id
                            ? 'bg-green-500/30 border-2 border-green-400'
                            : 'bg-white/5'
                        }`}>
                          {match.player1 ? (
                            <>
                              <div className="text-2xl">{match.player1.avatar}</div>
                              <div className="flex-1 min-w-0">
                                <div className="text-white font-bold truncate">{match.player1.name}</div>
                                <div className="text-white/60 text-xs">Seed #{match.player1.seed}</div>
                              </div>
                              {match.score1 !== undefined && (
                                <div className="text-2xl font-bold text-white">{match.score1}</div>
                              )}
                            </>
                          ) : (
                            <div className="text-white/50 italic">TBD</div>
                          )}
                        </div>

                        {/* VS */}
                        <div className="text-center text-white/50 text-xs font-bold mb-2">VS</div>

                        {/* Player 2 */}
                        <div className={`flex items-center gap-3 p-3 rounded-lg ${
                          match.winner?.id === match.player2?.id
                            ? 'bg-green-500/30 border-2 border-green-400'
                            : 'bg-white/5'
                        }`}>
                          {match.player2 ? (
                            <>
                              <div className="text-2xl">{match.player2.avatar}</div>
                              <div className="flex-1 min-w-0">
                                <div className="text-white font-bold truncate">{match.player2.name}</div>
                                <div className="text-white/60 text-xs">Seed #{match.player2.seed}</div>
                              </div>
                              {match.score2 !== undefined && (
                                <div className="text-2xl font-bold text-white">{match.score2}</div>
                              )}
                            </>
                          ) : (
                            <div className="text-white/50 italic">TBD</div>
                          )}
                        </div>

                        {/* Status Badge */}
                        <div className="mt-3 text-center">
                          {match.status === 'in-progress' && (
                            <span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-xs font-bold">
                              🔴 LIVE
                            </span>
                          )}
                          {match.status === 'completed' && (
                            <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                              ✓ Completed
                            </span>
                          )}
                          {match.status === 'pending' && (
                            <span className="bg-gray-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                              ⏳ Pending
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Bracket View (vertical list) */}
          <div className="lg:hidden space-y-6">
            {Array.from({ length: totalRounds }, (_, i) => i + 1).map((round) => (
              <div key={round}>
                <h3 className="text-xl font-bold text-yellow-400 mb-4 text-center">
                  {getRoundName(round, totalRounds)}
                </h3>
                <div className="space-y-4">
                  {getMatchesByRound(round).map((match) => (
                    <div
                      key={match.id}
                      className={`bg-white/10 backdrop-blur-sm rounded-xl p-4 border-2 ${
                        match.status === 'in-progress'
                          ? 'border-yellow-400'
                          : match.status === 'completed'
                          ? 'border-green-500'
                          : 'border-white/30'
                      }`}
                    >
                      {/* Player 1 */}
                      <div className={`flex items-center gap-3 p-3 rounded-lg mb-2 ${
                        match.winner?.id === match.player1?.id
                          ? 'bg-green-500/30 border-2 border-green-400'
                          : 'bg-white/5'
                      }`}>
                        {match.player1 ? (
                          <>
                            <div className="text-2xl">{match.player1.avatar}</div>
                            <div className="flex-1 min-w-0">
                              <div className="text-white font-bold truncate">{match.player1.name}</div>
                              <div className="text-white/60 text-xs">Seed #{match.player1.seed}</div>
                            </div>
                            {match.score1 !== undefined && (
                              <div className="text-2xl font-bold text-white">{match.score1}</div>
                            )}
                          </>
                        ) : (
                          <div className="text-white/50 italic">TBD</div>
                        )}
                      </div>

                      <div className="text-center text-white/50 text-xs font-bold mb-2">VS</div>

                      {/* Player 2 */}
                      <div className={`flex items-center gap-3 p-3 rounded-lg ${
                        match.winner?.id === match.player2?.id
                          ? 'bg-green-500/30 border-2 border-green-400'
                          : 'bg-white/5'
                      }`}>
                        {match.player2 ? (
                          <>
                            <div className="text-2xl">{match.player2.avatar}</div>
                            <div className="flex-1 min-w-0">
                              <div className="text-white font-bold truncate">{match.player2.name}</div>
                              <div className="text-white/60 text-xs">Seed #{match.player2.seed}</div>
                            </div>
                            {match.score2 !== undefined && (
                              <div className="text-2xl font-bold text-white">{match.score2}</div>
                            )}
                          </>
                        ) : (
                          <div className="text-white/50 italic">TBD</div>
                        )}
                      </div>

                      {/* Status Badge */}
                      <div className="mt-3 text-center">
                        {match.status === 'in-progress' && (
                          <span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-xs font-bold">
                            🔴 LIVE
                          </span>
                        )}
                        {match.status === 'completed' && (
                          <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                            ✓ Completed
                          </span>
                        )}
                        {match.status === 'pending' && (
                          <span className="bg-gray-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                            ⏳ Pending
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="mt-6 text-center">
          <p className="text-yellow-200 text-sm sm:text-base">
            🔴 Matches update in real-time • Winners advance automatically
          </p>
        </div>
      </div>
    </div>
  );
}
