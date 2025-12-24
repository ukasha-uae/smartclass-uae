import React from 'react';
import Link from 'next/link';

const GAME_MODES = [
  {
    id: 'quick-match',
    title: 'Quick Match',
    titleAr: 'مباراة سريعة',
    description: '1v1 rapid-fire battle',
    descriptionAr: 'معركة سريعة ١ضد١',
    icon: '⚡',
    players: '2 Players',
    duration: '2 minutes',
    questions: '10 questions',
    points: '100 pts/question',
    color: 'from-blue-500 to-blue-600',
    available: true,
  },
  {
    id: 'bot-match',
    title: 'Practice vs Bot',
    titleAr: 'تدريب ضد الروبوت',
    description: 'Train with AI opponents',
    descriptionAr: 'تدرب مع خصوم الذكاء الاصطناعي',
    icon: '🤖',
    players: 'You vs AI',
    duration: '2 minutes',
    questions: '10 questions',
    points: 'No rating change',
    color: 'from-cyan-500 to-teal-600',
    available: true,
  },
  {
    id: 'team-battle',
    title: 'Team Battle',
    titleAr: 'معركة الفرق',
    description: 'Live 1v1 matches with real players',
    descriptionAr: 'مباريات ١ضد١ مباشرة مع لاعبين حقيقيين',
    icon: '⚔️',
    players: '2 Players',
    duration: '2 minutes',
    questions: '10 questions',
    points: '100 pts/question',
    color: 'from-purple-500 to-pink-600',
    available: true,
  },
  {
    id: 'tournament',
    title: 'Tournament',
    titleAr: 'البطولة',
    description: 'Bracket-style competition',
    descriptionAr: 'مسابقة على نظام الأقواس',
    icon: '👑',
    players: '8-32 Players',
    duration: '10 minutes',
    questions: '25 questions',
    points: '200 pts/question',
    color: 'from-yellow-500 to-yellow-600',
    available: true,
    premium: false,
  },
  {
    id: 'daily-challenge',
    title: 'Daily Challenge',
    titleAr: 'التحدي اليومي',
    description: 'Compete on leaderboard',
    descriptionAr: 'تنافس على لوحة الصدارة',
    icon: '📅',
    players: 'Unlimited',
    duration: '3 minutes',
    questions: '15 questions',
    points: '120 pts/question',
    color: 'from-green-500 to-green-600',
    available: true,
  },
];

export default function ArenaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 relative overflow-hidden">
      {/* Premium Background Effects */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-amber-300/20 via-orange-300/20 to-red-300/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-blue-300/20 via-purple-300/20 to-pink-300/20 rounded-full blur-3xl -z-10" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        {/* Back Button and Settings */}
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 group transition-all">
            <span className="text-2xl group-hover:-translate-x-1 transition-transform">←</span>
            <span className="font-semibold">Back to Home</span>
          </Link>
          <Link 
            href="/settings" 
            className="inline-flex items-center gap-2 bg-white/80 hover:bg-white backdrop-blur-sm px-4 py-2 rounded-xl border border-slate-200 hover:border-slate-300 transition-all group"
          >
            <span className="text-xl group-hover:rotate-90 transition-transform">⚙️</span>
            <span className="font-semibold text-slate-700">Settings</span>
          </Link>
        </div>

        {/* Premium Header */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <div className="inline-block mb-6 px-6 py-2 bg-gradient-to-r from-amber-500/10 to-orange-500/10 backdrop-blur-sm rounded-full border border-amber-200/50">
            <span className="text-amber-700 font-semibold text-sm">🏆 Competitive Learning Platform</span>
          </div>
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="text-5xl sm:text-6xl lg:text-7xl animate-pulse">🎮</div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold bg-gradient-to-r from-slate-900 via-purple-900 to-pink-900 bg-clip-text text-transparent">
              Arena
            </h1>
          </div>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent via-amber-400 to-transparent"></div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent" dir="rtl">
              الساحة
            </h2>
            <div className="h-px w-16 bg-gradient-to-r from-transparent via-amber-400 to-transparent"></div>
          </div>
          <p className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto mb-4 px-4 leading-relaxed">
            Challenge students across UAE in real-time learning battles
          </p>
          <p className="text-sm sm:text-base lg:text-lg text-slate-500 px-4" dir="rtl">
            تحدَّ الطلاب في جميع أنحاء الإمارات في معارك تعليمية حية
          </p>
        </div>

        {/* Premium Stats Dashboard */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-8 sm:mb-12 lg:mb-16">
          <div className="group relative bg-gradient-to-br from-blue-500/10 to-blue-600/10 backdrop-blur-xl p-4 sm:p-6 rounded-2xl border border-blue-200/30 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-400/30 to-purple-400/30 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
            <div className="relative text-center">
              <div className="text-3xl sm:text-4xl lg:text-5xl mb-2 group-hover:scale-110 transition-transform inline-block">⭐</div>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">1,250</div>
              <div className="text-xs sm:text-sm text-slate-600 font-medium mt-1">Your Rating</div>
            </div>
          </div>
          <div className="group relative bg-gradient-to-br from-amber-500/10 to-orange-600/10 backdrop-blur-xl p-4 sm:p-6 rounded-2xl border border-amber-200/30 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-amber-400/30 to-orange-400/30 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
            <div className="relative text-center">
              <div className="text-3xl sm:text-4xl lg:text-5xl mb-2 group-hover:scale-110 group-hover:rotate-12 transition-all inline-block">🏆</div>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">24</div>
              <div className="text-xs sm:text-sm text-slate-600 font-medium mt-1">Wins</div>
            </div>
          </div>
          <div className="group relative bg-gradient-to-br from-emerald-500/10 to-teal-600/10 backdrop-blur-xl p-4 sm:p-6 rounded-2xl border border-emerald-200/30 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-emerald-400/30 to-teal-400/30 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
            <div className="relative text-center">
              <div className="text-3xl sm:text-4xl lg:text-5xl mb-2 group-hover:scale-110 transition-transform inline-block">🎯</div>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">87%</div>
              <div className="text-xs sm:text-sm text-slate-600 font-medium mt-1">Accuracy</div>
            </div>
          </div>
          <div className="group relative bg-gradient-to-br from-red-500/10 to-rose-600/10 backdrop-blur-xl p-4 sm:p-6 rounded-2xl border border-red-200/30 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-red-400/30 to-rose-400/30 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
            <div className="relative text-center">
              <div className="text-3xl sm:text-4xl lg:text-5xl mb-2 group-hover:scale-110 transition-transform inline-block">🔥</div>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">5</div>
              <div className="text-xs sm:text-sm text-slate-600 font-medium mt-1">Win Streak</div>
            </div>
          </div>
        </div>

        {/* Premium Game Modes Section */}
        <div className="mb-8 sm:mb-12 lg:mb-16">
          <div className="text-center mb-8">
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-slate-900 via-purple-900 to-pink-900 bg-clip-text text-transparent mb-4">
              Choose Your Battle Mode
            </h3>
            <p className="text-slate-600">Select from our premium gaming experiences</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
            {GAME_MODES.map((mode) => (
              <div
                key={mode.id}
                className={`relative bg-gradient-to-br ${mode.color} p-6 sm:p-8 rounded-2xl shadow-xl text-white overflow-hidden ${
                  !mode.available ? 'opacity-60' : 'hover:scale-105 transition-transform cursor-pointer'
                }`}
              >
                {mode.premium && (
                  <div className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-yellow-400 text-gray-900 px-2 sm:px-3 py-1 rounded-full text-xs font-bold">
                    PREMIUM
                  </div>
                )}
                
                <div className="text-4xl sm:text-5xl lg:text-6xl mb-3 sm:mb-4">{mode.icon}</div>
                
                <h4 className="text-2xl sm:text-3xl font-bold mb-2">{mode.title}</h4>
                <p className="text-lg sm:text-xl mb-3 sm:mb-4 opacity-90" dir="rtl">{mode.titleAr}</p>
                
                <p className="text-base sm:text-lg mb-1">{mode.description}</p>
                <p className="text-sm sm:text-base mb-4 sm:mb-6 opacity-90" dir="rtl">{mode.descriptionAr}</p>
                
                <div className="space-y-2 mb-4 sm:mb-6">
                  <div className="flex items-center">
                    <span className="text-white/80 mr-2">👥</span>
                    <span className="text-sm sm:text-base">{mode.players}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-white/80 mr-2">⏱️</span>
                    <span className="text-sm sm:text-base">{mode.duration}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-white/80 mr-2">❓</span>
                    <span className="text-sm sm:text-base">{mode.questions}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-white/80 mr-2">💎</span>
                    <span className="text-sm sm:text-base">{mode.points}</span>
                  </div>
                </div>
                
                {mode.available ? (
                  <Link
                    href={`/arena/${mode.id}`}
                    className="block w-full bg-white text-gray-900 text-center py-2.5 sm:py-3 rounded-lg text-sm sm:text-base font-bold hover:bg-gray-100 transition-colors"
                  >
                    Play Now
                  </Link>
                ) : (
                  <button
                    disabled
                    className="w-full bg-gray-800 text-white text-center py-2.5 sm:py-3 rounded-lg text-sm sm:text-base font-bold opacity-50 cursor-not-allowed"
                  >
                    Coming Soon
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Leaderboard Preview */}
        <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-2 sm:gap-0">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">🏅 Leaderboard</h3>
            <Link href="/arena/leaderboard" className="text-blue-600 hover:text-blue-700 font-semibold text-sm sm:text-base">
              View All →
            </Link>
          </div>
          
          <div className="space-y-4">
            {[
              { rank: 1, name: 'Ahmed Al Mazrouei', rating: 2450, wins: 156, avatar: '👨' },
              { rank: 2, name: 'Fatima Al Hashimi', rating: 2380, wins: 142, avatar: '👩' },
              { rank: 3, name: 'Mohammed Al Suwaidi', rating: 2310, wins: 128, avatar: '👨' },
              { rank: 4, name: 'Sara Al Mansoori', rating: 2180, wins: 115, avatar: '👩' },
              { rank: 5, name: 'You', rating: 1250, wins: 24, avatar: '😊', highlight: true },
            ].map((player) => (
              <div
                key={player.rank}
                className={`flex items-center justify-between p-4 rounded-lg ${
                  player.highlight
                    ? 'bg-blue-50 border-2 border-blue-500'
                    : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
                  <div
                    className={`text-base sm:text-lg lg:text-2xl font-bold w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full flex-shrink-0 ${
                      player.rank === 1
                        ? 'bg-yellow-400 text-yellow-900'
                        : player.rank === 2
                        ? 'bg-gray-300 text-gray-700'
                        : player.rank === 3
                        ? 'bg-orange-400 text-orange-900'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {player.rank}
                  </div>
                  <div className="text-2xl sm:text-3xl lg:text-4xl flex-shrink-0">{player.avatar}</div>
                  <div className="min-w-0">
                    <div className="font-bold text-gray-900 text-sm sm:text-base truncate">{player.name}</div>
                    <div className="text-xs sm:text-sm text-gray-600">{player.wins} wins</div>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-lg sm:text-xl lg:text-2xl font-bold text-blue-600">{player.rating}</div>
                  <div className="text-xs text-gray-500">rating</div>
                </div>
              </div>
            ))}
          </div>
          
          {/* View Full Leaderboard Link */}
          <Link 
            href="/arena/leaderboard"
            className="mt-6 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-all mx-auto block w-fit"
          >
            <span>View Full Leaderboard</span>
            <span className="text-xl">→</span>
          </Link>
        </div>

        {/* Quick Links Section */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-12">
          <Link 
            href="/wallet"
            className="bg-gradient-to-br from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white p-6 rounded-2xl text-center transition-all hover:scale-105"
          >
            <div className="text-4xl mb-2">💰</div>
            <div className="font-bold">Wallet</div>
            <div className="text-sm opacity-90" dir="rtl">المحفظة</div>
          </Link>
          <Link 
            href="/settings"
            className="bg-gradient-to-br from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white p-6 rounded-2xl text-center transition-all hover:scale-105"
          >
            <div className="text-4xl mb-2">⚙️</div>
            <div className="font-bold">Settings</div>
            <div className="text-sm opacity-90" dir="rtl">الإعدادات</div>
          </Link>
          <Link 
            href="/arena/leaderboard"
            className="bg-gradient-to-br from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white p-6 rounded-2xl text-center transition-all hover:scale-105"
          >
            <div className="text-4xl mb-2">🏆</div>
            <div className="font-bold">Leaderboard</div>
            <div className="text-sm opacity-90" dir="rtl">لوحة الصدارة</div>
          </Link>
        </div>
      </div>
    </div>
  );
}
