'use client';

import { useRouter } from 'next/navigation';
import { useWallet } from '@/hooks/useWallet';
import { useSoundEffects } from '@/hooks/useSoundEffects';

export default function WalletPage() {
  const router = useRouter();
  const { coins, transactions, canClaimDailyBonus, claimDailyBonus } = useWallet();
  const { playSound } = useSoundEffects();

  const handleClaimBonus = () => {
    const result = claimDailyBonus();
    if (result.success) {
      playSound('coin');
    } else {
      playSound('wrong');
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-900 via-orange-900 to-amber-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <button
          onClick={() => {
            playSound('click');
            router.push('/arena');
          }}
          className="mb-6 text-white/70 hover:text-white transition-colors flex items-center gap-2"
        >
          ← Back
        </button>

        {/* Balance Card */}
        <div className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-3xl p-6 sm:p-8 mb-6 shadow-2xl">
          <div className="text-center">
            <div className="text-6xl sm:text-7xl mb-4">💰</div>
            <div className="text-white/80 text-lg sm:text-xl mb-2">رصيدك • Your Balance</div>
            <div className="text-5xl sm:text-6xl font-bold text-white mb-2">{coins.toLocaleString('ar-AE')}</div>
            <div className="text-3xl sm:text-4xl font-bold text-white/80 mb-4">{coins.toLocaleString('en-US')}</div>
            <div className="text-white/90 text-base sm:text-lg">عملات • Coins</div>
          </div>
        </div>

        {/* Daily Bonus */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 sm:p-6 border-2 border-white/20 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-4xl">🎁</div>
              <div>
                <div className="text-white font-bold text-lg">Daily Bonus • مكافأة يومية</div>
                <div className="text-yellow-200 text-sm">+50 coins • +٥٠ عملة</div>
              </div>
            </div>
            <button
              onClick={handleClaimBonus}
              disabled={!canClaimDailyBonus()}
              className={`px-6 py-3 rounded-xl font-bold transition-all ${
                canClaimDailyBonus()
                  ? 'bg-green-500 text-white hover:scale-105 shadow-lg'
                  : 'bg-gray-500 text-gray-300 cursor-not-allowed'
              }`}
            >
              {canClaimDailyBonus() ? '🎁 Claim' : '✓ Claimed'}
            </button>
          </div>
        </div>

        {/* Earn Coins Guide */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 sm:p-6 border-2 border-white/20 mb-6">
          <h2 className="text-2xl font-bold text-white mb-4">💡 How to Earn Coins • كيفية كسب العملات</h2>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-white">
              <span className="text-2xl">🤖</span>
              <span>Win Bot Match: <strong>+10-35 coins</strong> • فوز ضد الروبوت</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <span className="text-2xl">⚔️</span>
              <span>Win Multiplayer: <strong>+25-40 coins</strong> • فوز متعدد اللاعبين</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <span className="text-2xl">📅</span>
              <span>Complete Daily Challenge: <strong>+100-175 coins</strong> • التحدي اليومي</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <span className="text-2xl">🏆</span>
              <span>Win Tournament: <strong>+400-4000 coins</strong> • فوز بالبطولة</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <span className="text-2xl">🎁</span>
              <span>Daily Login: <strong>+50 coins</strong> • تسجيل دخول يومي</span>
            </div>
          </div>
        </div>

        {/* Transaction History */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 sm:p-6 border-2 border-white/20">
          <h2 className="text-2xl font-bold text-white mb-4">📜 Transaction History • سجل المعاملات</h2>
          
          {transactions.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-4">💸</div>
              <p className="text-white/60">No transactions yet</p>
              <p className="text-white/40 text-sm">Start playing to earn coins!</p>
            </div>
          ) : (
            <div className="space-y-2">
              {transactions.map((txn) => (
                <div
                  key={txn.id}
                  className={`flex items-center justify-between p-4 rounded-xl ${
                    txn.type === 'earn'
                      ? 'bg-green-500/20 border-2 border-green-500/30'
                      : 'bg-red-500/20 border-2 border-red-500/30'
                  }`}
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="text-2xl">
                      {txn.type === 'earn' ? '💚' : '💸'}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-white font-bold truncate">{txn.reason}</div>
                      <div className="text-white/60 text-sm truncate" dir="rtl">{txn.reasonAr}</div>
                      <div className="text-white/40 text-xs">{formatDate(txn.timestamp)}</div>
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <div className={`text-xl font-bold ${
                      txn.type === 'earn' ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {txn.type === 'earn' ? '+' : '-'}{txn.amount}
                    </div>
                    <div className="text-white/60 text-xs">
                      Balance: {txn.balance}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info Footer */}
        <div className="mt-6 text-center">
          <p className="text-yellow-200 text-sm">
            💡 Coins never expire • Use them to enter tournaments and unlock premium features
          </p>
        </div>
      </div>
    </div>
  );
}
