'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useMockUser } from '@/hooks/useMockUser';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { getRandomQuestions, type QuizQuestion } from '@smartclass-uae/types/questions';
import { useWallet } from '@/hooks/useWallet';

interface LeaderboardEntry {
  rank: number;
  id: string;
  name: string;
  avatar: string;
  score: number;
  time: number;
  accuracy: number;
  isCurrentUser?: boolean;
}

// Generate consistent daily seed from date
const getDailySeed = () => {
  const today = new Date();
  return `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
};

// Check if user already completed today's challenge
const hasCompletedToday = (userId: string): LeaderboardEntry | null => {
  const stored = localStorage.getItem(`daily_challenge_${getDailySeed()}_${userId}`);
  return stored ? JSON.parse(stored) : null;
};

// Save completion
const saveCompletion = (userId: string, entry: LeaderboardEntry) => {
  localStorage.setItem(`daily_challenge_${getDailySeed()}_${userId}`, JSON.stringify(entry));
};

// Generate mock leaderboard
const generateMockLeaderboard = (currentUserId?: string, userEntry?: LeaderboardEntry): LeaderboardEntry[] => {
  const names = [
    'Ahmed Al Mazrouei', 'Fatima Hassan', 'Omar Abdullah', 'Sara Al Neyadi',
    'Khalid Mohammed', 'Layla Ibrahim', 'Zayed Rashid', 'Mariam Ahmed',
    'Ali Hassan', 'Noor Khalifa', 'Hassan Saeed', 'Amira Yousef',
    'Sultan Ali', 'Huda Mansoor', 'Rashid Hamdan', 'Noura Salem',
    'Mohammed Saif', 'Aisha Khalid', 'Tariq Rahman', 'Maryam Khalil'
  ];
  
  const avatars = ['🧑‍🎓', '👨‍🎓', '👩‍🎓', '🦸', '🦸‍♀️', '🧙', '🧙‍♀️', '🥷', '👨‍🚀', '👩‍🚀', '🧑‍💻', '👨‍🔬', '👩‍🔬', '🌟', '💎', '🏆'];
  
  const entries: LeaderboardEntry[] = Array.from({ length: 100 }, (_, i) => ({
    rank: i + 1,
    id: `user_${i}`,
    name: names[i % names.length],
    avatar: avatars[i % avatars.length],
    score: Math.max(1500 - i * 15 + Math.floor(Math.random() * 20), 100),
    time: Math.min(60 + i * 2 + Math.floor(Math.random() * 10), 180),
    accuracy: Math.max(100 - i * 0.5 - Math.random() * 5, 40),
  }));

  // Insert user entry if provided
  if (userEntry && currentUserId) {
    const userRank = entries.findIndex(e => e.score < userEntry.score);
    const insertRank = userRank === -1 ? entries.length : userRank;
    
    userEntry.rank = insertRank + 1;
    userEntry.isCurrentUser = true;
    
    // Adjust other ranks
    entries.forEach(e => {
      if (e.rank >= insertRank + 1) e.rank++;
    });
    
    entries.splice(insertRank, 0, userEntry);
  }

  return entries;
};

type GameState = 'intro' | 'countdown' | 'playing' | 'results';

export default function DailyChallengesPage() {
  const router = useRouter();
  const { user, isAuthenticated, loading } = useMockUser();
  const { playSound } = useSoundEffects();
  const { addCoins } = useWallet();
  
  const [gameState, setGameState] = useState<GameState>('intro');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [countdown, setCountdown] = useState(3);
  const [timeRemaining, setTimeRemaining] = useState(180); // 3 minutes
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [userCompletion, setUserCompletion] = useState<LeaderboardEntry | null>(null);

  // Check if already completed today
  useEffect(() => {
    if (user?.id) {
      const completion = hasCompletedToday(user.id);
      if (completion) {
        setUserCompletion(completion);
        setLeaderboard(generateMockLeaderboard(user.id, completion));
        setGameState('results');
      }
    }
  }, [user?.id]);

  // Countdown timer
  useEffect(() => {
    if (gameState === 'countdown' && countdown > 0) {
      playSound('countdown');
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (gameState === 'countdown' && countdown === 0) {
      playSound('start');
      setGameState('playing');
    }
  }, [gameState, countdown, playSound]);

  // Game timer
  useEffect(() => {
    if (gameState === 'playing' && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleGameEnd();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [gameState, timeRemaining]);

  const startChallenge = () => {
    if (!isAuthenticated) {
      router.push('/arena/daily-challenge/login');
      return;
    }
    
    playSound('click');
    const dailyQuestions = getRandomQuestions(15);
    setQuestions(dailyQuestions);
    setGameState('countdown');
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (showFeedback) return;
    
    playSound('click');
    setSelectedAnswer(answerIndex);
    setShowFeedback(true);

    const isCorrect = answerIndex === questions[currentQuestionIndex].correctAnswer;
    
    if (isCorrect) {
      playSound('correct');
      const points = Math.ceil(timeRemaining / 15) * 120; // Time-based scoring
      setScore(prev => prev + points);
      setCorrectAnswers(prev => prev + 1);
    } else {
      playSound('wrong');
    }

    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setSelectedAnswer(null);
        setShowFeedback(false);
      } else {
        handleGameEnd();
      }
    }, 1500);
  };

  const handleGameEnd = () => {
    if (!user) return;
    
    const timeTaken = 180 - timeRemaining;
    const accuracy = (correctAnswers / questions.length) * 100;
    
    // Award coins based on performance
    const baseReward = 100; // Daily challenge base
    const accuracyBonus = accuracy >= 90 ? 50 : accuracy >= 70 ? 25 : 0;
    const speedBonus = timeTaken < 120 ? 25 : 0;
    const totalCoins = baseReward + accuracyBonus + speedBonus;
    
    addCoins(
      totalCoins,
      'Completed Daily Challenge',
      'أكمل التحدي اليومي'
    );
    
    const userEntry: LeaderboardEntry = {
      rank: 0,
      id: user.id,
      name: user.displayName || 'You',
      avatar: user.avatar || '🧑‍🎓',
      score,
      time: timeTaken,
      accuracy,
      isCurrentUser: true,
    };
    
    saveCompletion(user.id, userEntry);
    setUserCompletion(userEntry);
    setLeaderboard(generateMockLeaderboard(user.id, userEntry));
    setGameState('results');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return `#${rank}`;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-900 via-teal-900 to-emerald-900 flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    );
  }

  // Intro Screen
  if (gameState === 'intro') {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    const todayAr = new Date().toLocaleDateString('ar-AE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-900 via-teal-900 to-emerald-900 p-4 sm:p-6 lg:p-8">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => {
              playSound('click');
              router.push('/arena');
            }}
            className="mb-6 text-white/70 hover:text-white transition-colors flex items-center gap-2"
          >
            ← Back to Arena
          </button>

          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 sm:p-8 lg:p-12 border-2 border-white/20 text-center">
            <div className="text-6xl sm:text-7xl mb-6">📅</div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
              Daily Challenge
            </h1>
            <p className="text-xl sm:text-2xl text-green-200 mb-2">{today}</p>
            <p className="text-lg sm:text-xl text-green-300 mb-8" dir="rtl">{todayAr}</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8">
              <div className="bg-white/10 rounded-2xl p-4 sm:p-6">
                <div className="text-3xl sm:text-4xl mb-2">⏱️</div>
                <div className="text-2xl sm:text-3xl font-bold text-white mb-1">3:00</div>
                <div className="text-green-200">Time Limit</div>
                <div className="text-green-300 text-sm" dir="rtl">الحد الزمني</div>
              </div>
              <div className="bg-white/10 rounded-2xl p-4 sm:p-6">
                <div className="text-3xl sm:text-4xl mb-2">📝</div>
                <div className="text-2xl sm:text-3xl font-bold text-white mb-1">15</div>
                <div className="text-green-200">Questions</div>
                <div className="text-green-300 text-sm" dir="rtl">أسئلة</div>
              </div>
              <div className="bg-white/10 rounded-2xl p-4 sm:p-6">
                <div className="text-3xl sm:text-4xl mb-2">🏆</div>
                <div className="text-2xl sm:text-3xl font-bold text-white mb-1">120</div>
                <div className="text-green-200">Pts/Question</div>
                <div className="text-green-300 text-sm" dir="rtl">نقطة/سؤال</div>
              </div>
            </div>

            <div className="bg-yellow-500/20 border-2 border-yellow-400/50 rounded-2xl p-4 sm:p-6 mb-8">
              <p className="text-white text-base sm:text-lg mb-2">
                ⭐ Everyone gets the same questions today!
              </p>
              <p className="text-green-200 text-sm sm:text-base" dir="rtl">
                ⭐ الجميع يحصل على نفس الأسئلة اليوم!
              </p>
              {userCompletion && (
                <p className="text-yellow-300 font-bold mt-3 text-sm sm:text-base">
                  ✅ You've already completed today's challenge!
                </p>
              )}
            </div>

            {!userCompletion ? (
              <button
                onClick={startChallenge}
                className="bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white font-bold text-xl sm:text-2xl px-8 sm:px-12 py-4 sm:py-6 rounded-2xl shadow-2xl hover:scale-105 transition-all"
              >
                🚀 Start Challenge
              </button>
            ) : (
              <button
                onClick={() => setGameState('results')}
                className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold text-xl sm:text-2xl px-8 sm:px-12 py-4 sm:py-6 rounded-2xl shadow-2xl hover:scale-105 transition-all"
              >
                📊 View Results
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Countdown Screen
  if (gameState === 'countdown') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-900 via-teal-900 to-emerald-900 flex items-center justify-center">
        <div className="text-center">
          <div className="text-9xl sm:text-[12rem] font-bold text-white animate-bounce mb-4">
            {countdown}
          </div>
          <div className="text-2xl sm:text-3xl text-green-200">Get Ready!</div>
          <div className="text-xl sm:text-2xl text-green-300 mt-2" dir="rtl">استعد!</div>
        </div>
      </div>
    );
  }

  // Playing Screen
  if (gameState === 'playing') {
    const currentQuestion = questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-900 via-teal-900 to-emerald-900 p-4 sm:p-6 lg:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 sm:p-6 border-2 border-white/20 mb-6">
            <div className="flex justify-between items-center mb-4">
              <div className="text-white">
                <div className="text-sm text-green-200">Question</div>
                <div className="text-2xl sm:text-3xl font-bold">
                  {currentQuestionIndex + 1}/{questions.length}
                </div>
              </div>
              <div className={`text-white text-center ${timeRemaining <= 30 ? 'animate-pulse text-red-400' : ''}`}>
                <div className="text-sm text-green-200">Time</div>
                <div className="text-3xl sm:text-4xl font-bold">{formatTime(timeRemaining)}</div>
              </div>
              <div className="text-white text-right">
                <div className="text-sm text-green-200">Score</div>
                <div className="text-2xl sm:text-3xl font-bold">{score.toLocaleString()}</div>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-white/20 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-green-400 to-teal-400 h-3 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 sm:p-8 lg:p-12 border-2 border-white/20">
            <div className="text-xl sm:text-2xl lg:text-3xl text-white mb-4 text-center leading-relaxed">
              {currentQuestion.question}
            </div>
            {currentQuestion.questionAr && (
              <div className="text-lg sm:text-xl lg:text-2xl text-green-200 mb-8 text-center leading-relaxed" dir="rtl">
                {currentQuestion.questionAr}
              </div>
            )}

            {/* Answers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentQuestion.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === currentQuestion.correctAnswer;
                const showCorrect = showFeedback && isCorrect;
                const showWrong = showFeedback && isSelected && !isCorrect;

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showFeedback}
                    className={`p-4 sm:p-6 rounded-2xl text-left transition-all transform hover:scale-105 ${
                      showCorrect
                        ? 'bg-green-500 border-4 border-green-300'
                        : showWrong
                        ? 'bg-red-500 border-4 border-red-300'
                        : 'bg-white/10 hover:bg-white/20 border-2 border-white/30'
                    } ${showFeedback ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    <div className="text-base sm:text-lg lg:text-xl text-white font-bold mb-2">
                      {option}
                    </div>
                    {currentQuestion.optionsAr && currentQuestion.optionsAr[index] && (
                      <div className="text-sm sm:text-base text-green-200 opacity-90" dir="rtl">
                        {currentQuestion.optionsAr[index]}
                      </div>
                    )}
                    {showCorrect && <div className="text-2xl mt-2">✓</div>}
                    {showWrong && <div className="text-2xl mt-2">✗</div>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Results Screen
  if (gameState === 'results' && userCompletion) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-900 via-teal-900 to-emerald-900 p-4 sm:p-6 lg:p-8">
        <div className="max-w-5xl mx-auto">
          <button
            onClick={() => {
              playSound('click');
              router.push('/arena');
            }}
            className="mb-6 text-white/70 hover:text-white transition-colors flex items-center gap-2"
          >
            ← Back to Arena
          </button>

          {/* User Result Card */}
          <div className="bg-gradient-to-br from-yellow-500 via-orange-500 to-red-500 backdrop-blur-lg rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border-2 sm:border-4 border-yellow-400 mb-6 sm:mb-8 shadow-2xl">
            <div className="text-center mb-4 sm:mb-6">
              <div className="text-4xl sm:text-5xl lg:text-6xl mb-2 sm:mb-4">{userCompletion.avatar}</div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-white mb-2 truncate px-2">
                {userCompletion.name}
              </h2>
              <div className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-2 sm:mb-4">
                {getRankIcon(userCompletion.rank)}
              </div>
              <p className="text-base sm:text-lg lg:text-xl xl:text-2xl text-white/90">Your Rank Today</p>
              <p className="text-sm sm:text-base text-white/80 mt-1" dir="rtl">ترتيبك اليوم</p>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:gap-4">
              <div className="bg-white/20 rounded-xl sm:rounded-2xl p-2 sm:p-3 lg:p-4 text-center">
                <div className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold text-white mb-0.5 sm:mb-1 leading-tight">
                  {userCompletion.score.toLocaleString()}
                </div>
                <div className="text-white/80 text-xs sm:text-sm lg:text-base">Score</div>
                <div className="text-white/70 text-[10px] sm:text-xs" dir="rtl">النقاط</div>
              </div>
              <div className="bg-white/20 rounded-xl sm:rounded-2xl p-2 sm:p-3 lg:p-4 text-center">
                <div className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold text-white mb-0.5 sm:mb-1 leading-tight">
                  {userCompletion.accuracy.toFixed(0)}%
                </div>
                <div className="text-white/80 text-xs sm:text-sm lg:text-base">Accuracy</div>
                <div className="text-white/70 text-[10px] sm:text-xs" dir="rtl">الدقة</div>
              </div>
              <div className="bg-white/20 rounded-xl sm:rounded-2xl p-2 sm:p-3 lg:p-4 text-center">
                <div className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold text-white mb-0.5 sm:mb-1 leading-tight">
                  {formatTime(userCompletion.time)}
                </div>
                <div className="text-white/80 text-xs sm:text-sm lg:text-base">Time</div>
                <div className="text-white/70 text-[10px] sm:text-xs" dir="rtl">الوقت</div>
              </div>
            </div>
          </div>

          {/* Leaderboard */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 sm:p-6 border-2 border-white/20">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 text-center">
              🏆 Today's Leaderboard
            </h2>

            <div className="space-y-2">
              {leaderboard.slice(0, 50).map((entry) => (
                <div
                  key={entry.id}
                  className={`${
                    entry.isCurrentUser
                      ? 'bg-yellow-500/30 border-yellow-400'
                      : 'bg-white/5 border-white/10'
                  } backdrop-blur-sm rounded-xl p-3 sm:p-4 border-2 transition-all`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                      <div className="text-lg sm:text-xl font-bold text-white/70 w-10 text-center flex-shrink-0">
                        {entry.rank <= 3 ? getRankIcon(entry.rank) : `#${entry.rank}`}
                      </div>
                      <div className="text-2xl flex-shrink-0">{entry.avatar}</div>
                      <div className="min-w-0 flex-1">
                        <div className="text-white font-bold text-sm sm:text-base truncate flex items-center gap-2">
                          {entry.name}
                          {entry.isCurrentUser && <span className="text-yellow-400 text-xs">(You)</span>}
                        </div>
                        <div className="text-white/60 text-xs sm:text-sm">
                          {entry.accuracy.toFixed(0)}% • {formatTime(entry.time)}
                        </div>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0 ml-4">
                      <div className="text-xl sm:text-2xl font-bold text-white">
                        {entry.score.toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-green-200 text-sm sm:text-base">
              ✨ Come back tomorrow for a new challenge!
            </p>
            <p className="text-green-300 text-xs sm:text-sm mt-2" dir="rtl">
              ✨ عد غداً للحصول على تحدي جديد!
            </p>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
