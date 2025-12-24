'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useWallet } from '@/hooks/useWallet';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { useMockUser } from '@/hooks/useMockUser';

export default function CoinDisplay() {
  const router = useRouter();
  const { coins, canClaimDailyBonus, claimDailyBonus } = useWallet();
  const { playSound } = useSoundEffects();
  const { isAuthenticated } = useMockUser();
  const [showBonusModal, setShowBonusModal] = useState(false);
  const [claimedAmount, setClaimedAmount] = useState(0);

  const handleClaimBonus = () => {
    const result = claimDailyBonus();
    if (result.success) {
      playSound('achievement');
      setClaimedAmount(result.coins);
      setShowBonusModal(true);
      // Auto-close after 3 seconds
      setTimeout(() => setShowBonusModal(false), 3000);
    } else {
      playSound('wrong');
    }
  };

  if (!isAuthenticated) return null;

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-3">
      {/* Coin Balance */}
      <div
        onClick={() => {
          playSound('click');
          router.push('/wallet');
        }}
        className="bg-gradient-to-r from-yellow-500 to-orange-500 backdrop-blur-lg rounded-full px-4 sm:px-6 py-2 sm:py-3 border-2 border-yellow-400 shadow-lg hover:scale-105 transition-all cursor-pointer"
      >
        <div className="flex items-center gap-2">
          <span className="text-2xl sm:text-3xl">💰</span>
          <div className="text-left">
            <div className="text-xs text-yellow-900 font-semibold leading-tight">عملات</div>
            <div className="text-lg sm:text-xl font-bold text-white leading-tight">{coins.toLocaleString('ar-AE')}</div>
          </div>
        </div>
      </div>

      {/* Daily Bonus Button */}
      {canClaimDailyBonus() && (
        <button
          onClick={handleClaimBonus}
          className="bg-gradient-to-r from-green-500 to-teal-500 backdrop-blur-lg rounded-full p-2 sm:p-3 border-2 border-green-400 shadow-lg hover:scale-110 transition-all animate-pulse"
          title="Claim Daily Bonus"
        >
          <span className="text-2xl sm:text-3xl">🎁</span>
        </button>
      )}

      {/* Daily Bonus Modal */}
      {showBonusModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-gradient-to-br from-green-400 via-teal-400 to-blue-500 rounded-3xl p-8 sm:p-12 max-w-md w-full shadow-2xl transform animate-in zoom-in duration-500">
            {/* Confetti Effect */}
            <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
              <div className="absolute top-0 left-1/4 w-2 h-2 bg-yellow-300 rounded-full animate-bounce" style={{ animationDelay: '0s', animationDuration: '1s' }} />
              <div className="absolute top-0 left-1/2 w-2 h-2 bg-pink-300 rounded-full animate-bounce" style={{ animationDelay: '0.1s', animationDuration: '1.2s' }} />
              <div className="absolute top-0 left-3/4 w-2 h-2 bg-blue-300 rounded-full animate-bounce" style={{ animationDelay: '0.2s', animationDuration: '1.1s' }} />
            </div>

            <div className="text-center relative">
              <div className="text-7xl sm:text-8xl mb-4 animate-bounce">🎁</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                Daily Bonus!
              </h2>
              <p className="text-xl text-white/90 mb-6" dir="rtl">
                مكافأة يومية!
              </p>
              
              <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-6 mb-6">
                <div className="text-6xl font-bold text-white mb-2">
                  +{claimedAmount}
                </div>
                <div className="text-2xl font-bold text-white/90">
                  Coins • عملات
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 text-white/80 text-sm">
                <span>✨</span>
                <span>Come back tomorrow for more!</span>
                <span>✨</span>
              </div>
              <div className="text-white/70 text-xs mt-1" dir="rtl">
                عد غداً للمزيد!
              </div>

              <button
                onClick={() => {
                  playSound('click');
                  setShowBonusModal(false);
                }}
                className="mt-6 bg-white/20 hover:bg-white/30 text-white font-bold py-3 px-8 rounded-xl transition-all backdrop-blur-sm"
              >
                Awesome! • رائع!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
