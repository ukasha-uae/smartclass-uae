'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMockUser } from '@/hooks/useMockUser';
import { useSoundEffects } from '@/hooks/useSoundEffects';

export default function TeamBattlePage() {
  const router = useRouter();
  const { user, login, isAuthenticated } = useMockUser();
  const { playSound } = useSoundEffects();
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState('');

  const handleJoinBattle = () => {
    playSound('click');
    
    // Validate name
    const trimmedName = displayName.trim();
    if (!trimmedName) {
      setError('Please enter your name');
      return;
    }
    
    if (trimmedName.length < 2) {
      setError('Name must be at least 2 characters');
      return;
    }
    
    if (trimmedName.length > 20) {
      setError('Name must be less than 20 characters');
      return;
    }

    // Create mock user
    login(trimmedName);
    
    // Navigate to queue
    router.push('/arena/team-battle/queue');
  };

  const handleQuickJoin = () => {
    console.log('Quick join clicked', { isAuthenticated, user });
    playSound('click');
    
    if (isAuthenticated && user) {
      // Already logged in, go to queue
      console.log('Navigating to queue...');
      router.push('/arena/team-battle/queue');
    } else {
      console.log('Not authenticated!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-purple-800 p-4 sm:p-6 lg:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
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
            ⚔️ Team Battle
          </h1>
          <p className="text-lg sm:text-xl text-purple-200">
            Challenge real players in live 1v1 matches!
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 border-4 border-white/20 shadow-2xl">
          
          {/* Already Logged In */}
          {isAuthenticated && user ? (
            <div className="text-center">
              <div className="text-6xl sm:text-7xl mb-4">{user.avatar}</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                Welcome back, {user.displayName}!
              </h2>
              <p className="text-purple-200 mb-8">
                Ready to battle?
              </p>
              
              <button
                onClick={handleQuickJoin}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-xl text-xl font-bold hover:from-green-600 hover:to-emerald-700 transition-all transform hover:scale-105 active:scale-95 shadow-lg"
              >
                🎮 Join Battle Queue
              </button>
              
              <button
                onClick={() => {
                  playSound('click');
                  const newName = prompt('Enter your new name:', user.displayName);
                  if (newName && newName.trim()) {
                    login(newName.trim());
                  }
                }}
                className="mt-4 text-white/60 hover:text-white transition-colors text-sm"
              >
                Change name
              </button>
            </div>
          ) : (
            /* New Player */
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 text-center">
                Enter Your Name
              </h2>
              
              <div className="space-y-4">
                <div>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => {
                      setDisplayName(e.target.value);
                      setError('');
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleJoinBattle();
                      }
                    }}
                    placeholder="Your Name"
                    maxLength={20}
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 text-lg sm:text-xl rounded-xl bg-white/20 border-2 border-white/30 text-white placeholder-white/50 focus:outline-none focus:border-purple-400 focus:bg-white/30 transition-all"
                    autoFocus
                  />
                  {error && (
                    <p className="mt-2 text-red-300 text-sm">{error}</p>
                  )}
                </div>

                <button
                  onClick={handleJoinBattle}
                  disabled={!displayName.trim()}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white px-8 py-4 rounded-xl text-xl font-bold hover:from-purple-600 hover:to-pink-700 transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
                >
                  🚀 Join Battle Queue
                </button>
              </div>

              {/* Info Section */}
              <div className="mt-8 p-4 sm:p-6 bg-white/5 rounded-xl border border-white/10">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-3">How it works:</h3>
                <ul className="space-y-2 text-purple-200 text-sm sm:text-base">
                  <li className="flex items-start gap-2">
                    <span className="text-green-400 mt-1">✓</span>
                    <span>Enter the queue and get matched with another player</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-400 mt-1">✓</span>
                    <span>Answer the same questions at the same time</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-400 mt-1">✓</span>
                    <span>Fastest correct answers win points</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-400 mt-1">✓</span>
                    <span>First to finish with the highest score wins!</span>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Stats Preview */}
        <div className="mt-6 sm:mt-8 grid grid-cols-3 gap-3 sm:gap-4">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center border-2 border-white/20">
            <div className="text-2xl sm:text-3xl font-bold text-white">⚡</div>
            <div className="text-xs sm:text-sm text-purple-200 mt-1">Real-time</div>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center border-2 border-white/20">
            <div className="text-2xl sm:text-3xl font-bold text-white">🏆</div>
            <div className="text-xs sm:text-sm text-purple-200 mt-1">Competitive</div>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center border-2 border-white/20">
            <div className="text-2xl sm:text-3xl font-bold text-white">🎯</div>
            <div className="text-xs sm:text-sm text-purple-200 mt-1">Skill-based</div>
          </div>
        </div>
      </div>
    </div>
  );
}
