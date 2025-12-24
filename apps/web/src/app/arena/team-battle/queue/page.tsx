'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useMockUser } from '@/hooks/useMockUser';
import { useSoundEffects } from '@/hooks/useSoundEffects';

export default function QueuePage() {
  const router = useRouter();
  const { user, isAuthenticated, loading } = useMockUser();
  const { playSound } = useSoundEffects();
  const [queueTime, setQueueTime] = useState(0);
  const [status, setStatus] = useState<'searching' | 'found' | 'starting'>('searching');
  const [opponent, setOpponent] = useState<{ name: string; avatar: string } | null>(null);

  useEffect(() => {
    console.log('Queue page mounted', { isAuthenticated, user, loading });
    // Wait for loading to finish
    if (loading) {
      console.log('Still loading user...');
      return;
    }
    
    // Redirect if not authenticated
    if (!isAuthenticated) {
      console.log('Not authenticated, redirecting back...');
      router.push('/arena/team-battle');
      return;
    }
    console.log('Authenticated, starting queue...');

    // Timer for queue duration
    const timer = setInterval(() => {
      setQueueTime((prev) => prev + 1);
    }, 1000);

    // Simulate finding opponent after 3-8 seconds (for demo)
    const findOpponentDelay = Math.random() * 5000 + 3000;
    const findOpponentTimer = setTimeout(() => {
      const opponentNames = ['Ahmed', 'Fatima', 'Omar', 'Sara', 'Khaled', 'Layla', 'Zayed', 'Mariam'];
      const opponentAvatars = ['🧑‍🎓', '👨‍🎓', '👩‍🎓', '🦸', '🦸‍♀️', '🧙', '🧙‍♀️', '🥷'];
      
      setOpponent({
        name: opponentNames[Math.floor(Math.random() * opponentNames.length)],
        avatar: opponentAvatars[Math.floor(Math.random() * opponentAvatars.length)],
      });
      setStatus('found');

      // Start match after 2 seconds
      setTimeout(() => {
        setStatus('starting');
        
        // Navigate to match after 1 more second
        setTimeout(() => {
          const matchId = `match_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
          router.push(`/arena/team-battle/${matchId}`);
        }, 1000);
      }, 2000);
    }, findOpponentDelay);

    return () => {
      clearInterval(timer);
      clearTimeout(findOpponentTimer);
    };
  }, [isAuthenticated, router, loading]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleLeaveQueue = () => {
    playSound('click');
    router.push('/arena/team-battle');
  };

  if (!user) {
    return null;
  }

  // Show loading while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-purple-800 flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-purple-800 p-4 sm:p-6 lg:p-8 flex items-center justify-center">
      <div className="max-w-2xl w-full">
        
        {/* Searching State */}
        {status === 'searching' && (
          <div className="text-center">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 sm:p-12 border-4 border-white/20 shadow-2xl">
              
              {/* Animated Search Icon */}
              <div className="mb-8 relative">
                <div className="text-6xl sm:text-7xl mb-4 animate-bounce">
                  🔍
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 border-4 border-purple-400/30 rounded-full animate-ping"></div>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Finding Opponent...
              </h1>
              <p className="text-lg sm:text-xl text-purple-200 mb-8">
                Searching for a worthy challenger
              </p>

              {/* Queue Time */}
              <div className="bg-white/10 rounded-xl p-4 mb-8 border border-white/20">
                <div className="text-sm text-purple-200 mb-1">Queue Time</div>
                <div className="text-3xl font-bold text-white">{formatTime(queueTime)}</div>
              </div>

              {/* Your Info */}
              <div className="bg-white/5 rounded-xl p-6 mb-6 border border-white/10">
                <div className="text-sm text-purple-200 mb-3">You</div>
                <div className="flex items-center justify-center gap-4">
                  <div className="text-5xl">{user.avatar}</div>
                  <div className="text-2xl font-bold text-white">{user.displayName}</div>
                </div>
              </div>

              {/* Leave Queue Button */}
              <button
                onClick={handleLeaveQueue}
                className="text-white/60 hover:text-white transition-colors text-sm"
              >
                Leave Queue
              </button>
            </div>

            {/* Tips */}
            <div className="mt-6 bg-white/5 backdrop-blur-lg rounded-xl p-4 border border-white/10">
              <p className="text-purple-200 text-sm">
                💡 <strong>Tip:</strong> Answer quickly for bonus points! Accuracy matters more than speed though.
              </p>
            </div>
          </div>
        )}

        {/* Found Opponent */}
        {(status === 'found' || status === 'starting') && opponent && (
          <div className="text-center">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 sm:p-12 border-4 border-white/20 shadow-2xl">
              
              {/* Success Icon */}
              <div className="text-6xl sm:text-7xl mb-6 animate-pulse">
                ⚔️
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                {status === 'found' ? 'Opponent Found!' : 'Starting Match...'}
              </h1>
              <p className="text-lg sm:text-xl text-purple-200 mb-8">
                {status === 'found' ? 'Get ready for battle!' : 'Prepare yourself...'}
              </p>

              {/* Players Display */}
              <div className="grid grid-cols-3 gap-4 sm:gap-6 items-center mb-8">
                {/* You */}
                <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl p-4 sm:p-6 border-2 border-blue-400/50">
                  <div className="text-4xl sm:text-5xl mb-2">{user.avatar}</div>
                  <div className="text-sm sm:text-base font-bold text-white truncate">{user.displayName}</div>
                  <div className="text-xs text-blue-200 mt-1">You</div>
                </div>

                {/* VS */}
                <div className="text-4xl sm:text-5xl font-bold text-white">
                  VS
                </div>

                {/* Opponent */}
                <div className="bg-gradient-to-br from-red-500/20 to-pink-500/20 rounded-xl p-4 sm:p-6 border-2 border-red-400/50">
                  <div className="text-4xl sm:text-5xl mb-2">{opponent.avatar}</div>
                  <div className="text-sm sm:text-base font-bold text-white truncate">{opponent.name}</div>
                  <div className="text-xs text-red-200 mt-1">Opponent</div>
                </div>
              </div>

              {/* Starting Animation */}
              {status === 'starting' && (
                <div className="bg-white/10 rounded-xl p-6 border border-white/20">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-3 h-3 bg-purple-400 rounded-full animate-bounce"></div>
                    <div className="w-3 h-3 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-3 h-3 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                  <p className="text-purple-200 mt-2">Loading battle arena...</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
