'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { getRandomQuestions, type QuizQuestion } from '@smartclass-uae/types/questions';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import BotMatchResults from '@/components/arena/BotMatchResults';

type GameState = 'ready' | 'playing' | 'finished';

interface Player {
  id: string;
  name: string;
  avatar: string;
  score: number;
  correctAnswers: number;
}

interface BotConfig {
  name: string;
  nameAr: string;
  avatar: string;
  minAccuracy: number;
  maxAccuracy: number;
  minResponseTime: number;
  maxResponseTime: number;
  color: string;
}

const BOT_CONFIGS: Record<string, BotConfig> = {
  rookie: {
    name: 'Cyber Scout',
    nameAr: 'كشاف إلكتروني',
    avatar: '🤖',
    minAccuracy: 35,
    maxAccuracy: 45,
    minResponseTime: 8,
    maxResponseTime: 12,
    color: 'from-green-400 to-emerald-500',
  },
  student: {
    name: 'Neural Nexus',
    nameAr: 'نقطة الاتصال العصبية',
    avatar: '🧠',
    minAccuracy: 55,
    maxAccuracy: 65,
    minResponseTime: 6,
    maxResponseTime: 9,
    color: 'from-blue-400 to-indigo-500',
  },
  scholar: {
    name: 'Quantum Mind',
    nameAr: 'العقل الكمي',
    avatar: '⚛️',
    minAccuracy: 70,
    maxAccuracy: 80,
    minResponseTime: 4,
    maxResponseTime: 7,
    color: 'from-yellow-400 to-orange-500',
  },
};

export default function BotMatchGamePage() {
  const router = useRouter();
  const params = useParams();
  const difficulty = params?.difficulty as string;
  const botConfig = difficulty ? BOT_CONFIGS[difficulty] : null;

  const { playSound, toggleMute, setMuted } = useSoundEffects();
  const [isMuted, setIsMuted] = useState(false);
  const [gameState, setGameState] = useState<GameState>('ready');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [botThinking, setBotThinking] = useState(false);
  
  const [player, setPlayer] = useState<Player>({
    id: 'you',
    name: 'You',
    avatar: '😊',
    score: 0,
    correctAnswers: 0,
  });
  
  const [bot, setBot] = useState<Player>({
    id: 'bot',
    name: botConfig?.name || 'Bot',
    avatar: botConfig?.avatar || '🤖',
    score: 0,
    correctAnswers: 0,
  });

  // Redirect if invalid difficulty
  useEffect(() => {
    if (difficulty && !botConfig) {
      router.push('/arena/bot-match');
    }
  }, [difficulty, botConfig, router]);

  // Start game
  useEffect(() => {
    if (gameState === 'ready' && botConfig) {
      const timer = setTimeout(() => {
        playSound('countdown', 0.3);
        setGameState('playing');
        setQuestions(getRandomQuestions(10));
        setTimeLeft(15);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [gameState, playSound, botConfig]);

  // Timer countdown
  useEffect(() => {
    if (gameState === 'playing' && !showResult) {
      if (timeLeft > 0) {
        if (timeLeft <= 5) {
          playSound('countdown', 0.2);
        }
        const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
        return () => clearTimeout(timer);
      } else if (timeLeft === 0) {
        playSound('wrong', 0.3);
        handleAnswerSubmit(null);
      }
    }
  }, [timeLeft, gameState, showResult, playSound]);

  // Bot AI logic
  const simulateBotAnswer = (currentQuestion: QuizQuestion) => {
    if (!botConfig) return false;
    
    // Calculate if bot gets it right based on accuracy range
    const accuracy = botConfig.minAccuracy + Math.random() * (botConfig.maxAccuracy - botConfig.minAccuracy);
    const botCorrect = Math.random() * 100 < accuracy;
    
    // Simulate response time
    const responseTime = (botConfig.minResponseTime + Math.random() * (botConfig.maxResponseTime - botConfig.minResponseTime)) * 1000;
    
    setBotThinking(true);
    setTimeout(() => {
      setBotThinking(false);
      if (botCorrect) {
        setBot(prev => ({
          ...prev,
          score: prev.score + currentQuestion.points,
          correctAnswers: prev.correctAnswers + 1,
        }));
      }
    }, responseTime);
    
    return botCorrect;
  };

  const handleAnswerSubmit = (answerIndex: number | null) => {
    if (showResult) return;
    
    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = answerIndex === currentQuestion.correctAnswer;
    
    if (isCorrect) {
      playSound('correct', 0.5);
    } else {
      playSound('wrong', 0.4);
    }
    
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    
    if (isCorrect) {
      const earnedPoints = currentQuestion.points;
      playSound('coin', 0.3);
      setPlayer(prev => ({
        ...prev,
        score: prev.score + earnedPoints,
        correctAnswers: prev.correctAnswers + 1,
      }));
    }
    
    // Simulate bot answer
    simulateBotAnswer(currentQuestion);
    
    // Move to next question
    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(null);
        setShowResult(false);
        setTimeLeft(questions[currentQuestionIndex + 1].timeLimit);
      } else {
        setGameState('finished');
        const playerWon = player.score > bot.score;
        playSound(playerWon ? 'victory' : 'defeat', 0.5);
      }
    }, 2000);
  };

  const handleMuteToggle = () => {
    const newMutedState = toggleMute();
    setIsMuted(newMutedState);
    setMuted(newMutedState);
    playSound('click', 0.3);
  };

  // Show loading while params are being resolved
  if (!difficulty || !botConfig) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-spin">⚙️</div>
          <p className="text-xl text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (gameState === 'ready') {
    return (
      <div className={`min-h-screen bg-gradient-to-br ${botConfig.color} flex items-center justify-center p-4`}>
        <button
          onClick={handleMuteToggle}
          className="fixed top-3 right-3 sm:top-4 sm:right-4 z-50 bg-white/20 hover:bg-white/30 text-white p-3 sm:p-4 rounded-full backdrop-blur-sm transition-all"
        >
          <span className="text-xl sm:text-2xl">{isMuted ? '🔇' : '🔊'}</span>
        </button>

        <button
          onClick={() => {
            playSound('click', 0.3);
            router.push('/arena/bot-match');
          }}
          className="fixed top-3 left-3 sm:top-4 sm:left-4 z-50 bg-white/20 hover:bg-white/30 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full backdrop-blur-sm transition-all font-semibold text-sm sm:text-base"
        >
          ← Back
        </button>

        <div className="text-center text-white">
          <div className="inline-block bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full mb-6 border border-white/30">
            <span className="font-semibold">🤖 Practice Mode - No Rating Change</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8">Training Match! 🎯</h1>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-12 mb-6 sm:mb-8">
            <div className="text-center">
              <div className="text-6xl sm:text-7xl lg:text-8xl mb-3 sm:mb-4">{player.avatar}</div>
              <div className="text-xl sm:text-2xl font-bold">{player.name}</div>
              <div className="text-base sm:text-lg opacity-90">Practice Mode</div>
            </div>
            <div className="text-4xl sm:text-5xl lg:text-6xl">⚔️</div>
            <div className="text-center">
              <div className="text-6xl sm:text-7xl lg:text-8xl mb-3 sm:mb-4">{bot.avatar}</div>
              <div className="text-xl sm:text-2xl font-bold">{bot.name}</div>
              <div className="text-base sm:text-lg opacity-90" dir="rtl">{botConfig.nameAr}</div>
            </div>
          </div>
          <div className="text-3xl sm:text-4xl font-bold animate-pulse">
            Starting in 3... 2... 1...
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'finished') {
    return (
      <BotMatchResults
        player={player}
        bot={bot}
        totalQuestions={questions.length}
        botDifficulty={difficulty}
        onPlayAgain={() => window.location.reload()}
        onChangeDifficulty={() => router.push('/arena/bot-match')}
        playSound={playSound}
      />
    );
  }

  // Playing state
  if (gameState === 'playing' && questions.length > 0) {
    const currentQuestion = questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 p-3 sm:p-4">
        <button
          onClick={handleMuteToggle}
          className="fixed top-3 right-3 sm:top-4 sm:right-4 z-50 bg-white hover:bg-gray-100 p-3 sm:p-4 rounded-full shadow-xl transition-all"
        >
          <span className="text-xl sm:text-2xl">{isMuted ? '🔇' : '🔊'}</span>
        </button>

        <button
          onClick={() => {
            const confirmForfeit = window.confirm('Are you sure you want to exit this practice session?');
            if (confirmForfeit) {
              playSound('click', 0.3);
              router.push('/arena/bot-match');
            }
          }}
          className="fixed top-3 left-3 sm:top-4 sm:left-4 z-50 bg-red-500 hover:bg-red-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full shadow-xl transition-all font-semibold text-sm sm:text-base"
        >
          ✕ Exit
        </button>

        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 mb-3 sm:mb-4 lg:mb-6 shadow-xl">
            <div className="inline-block bg-cyan-100 text-cyan-800 px-3 py-1 rounded-full text-xs font-bold mb-3">
              🤖 Practice Mode vs {bot.name}
            </div>
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
              <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 w-full sm:w-auto">
                <div className="text-3xl sm:text-4xl flex-shrink-0">{player.avatar}</div>
                <div className="min-w-0">
                  <div className="font-bold text-gray-900 text-sm sm:text-base truncate">{player.name}</div>
                  <div className="text-xl sm:text-2xl font-bold text-blue-600">{player.score}</div>
                </div>
              </div>
              <div className="text-center w-full sm:w-auto sm:flex-1 order-first sm:order-none">
                <div className="text-xs sm:text-sm text-gray-600 mb-1">
                  Question {currentQuestionIndex + 1}/{questions.length}
                </div>
                <div className="w-full sm:w-48 lg:w-64 h-2 bg-gray-200 rounded-full overflow-hidden mx-auto">
                  <div
                    className="h-full bg-blue-600 transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 w-full sm:w-auto">
                <div className="text-right min-w-0 order-2 sm:order-1">
                  <div className="font-bold text-gray-900 text-sm sm:text-base truncate flex items-center gap-1">
                    {bot.name}
                    {botThinking && <span className="text-xs animate-pulse">💭</span>}
                  </div>
                  <div className="text-xl sm:text-2xl font-bold text-blue-600">{bot.score}</div>
                </div>
                <div className="text-3xl sm:text-4xl flex-shrink-0 order-1 sm:order-2">{bot.avatar}</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 mb-3 sm:mb-4 lg:mb-6 shadow-xl">
            <div className="flex items-center justify-center gap-2 sm:gap-3 lg:gap-4">
              <span className="text-xl sm:text-2xl flex-shrink-0">⏱️</span>
              <div className="flex-1 h-3 sm:h-4 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-1000 ${
                    timeLeft > 10 ? 'bg-green-500' : timeLeft > 5 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${(timeLeft / currentQuestion.timeLimit) * 100}%` }}
                />
              </div>
              <span className={`text-2xl sm:text-3xl font-bold flex-shrink-0 ${
                timeLeft > 10 ? 'text-green-600' : timeLeft > 5 ? 'text-yellow-600' : 'text-red-600 animate-pulse'
              }`}>
                {timeLeft}s
              </span>
            </div>
          </div>

          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 mb-4 sm:mb-6 shadow-2xl">
            <div className="mb-4 sm:mb-6">
              <div className="inline-block bg-blue-100 text-blue-800 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold mb-3 sm:mb-4">
                {currentQuestion.difficulty.toUpperCase()} • {currentQuestion.points} points
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                {currentQuestion.question}
              </h2>
              {currentQuestion.questionAr && (
                <p className="text-lg sm:text-xl lg:text-2xl text-gray-700" dir="rtl">
                  {currentQuestion.questionAr}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:gap-4">
              {currentQuestion.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === currentQuestion.correctAnswer;
                const showCorrect = showResult && isCorrect;
                const showWrong = showResult && isSelected && !isCorrect;

                return (
                  <button
                    key={`${currentQuestionIndex}-${index}`}
                    onClick={() => !showResult && handleAnswerSubmit(index)}
                    disabled={showResult}
                    className={`p-4 sm:p-5 lg:p-6 rounded-xl sm:rounded-2xl text-left text-base sm:text-lg lg:text-xl font-semibold transition-all transform ${
                      showCorrect
                        ? 'bg-green-500 text-white scale-105 shadow-lg'
                        : showWrong
                        ? 'bg-red-500 text-white'
                        : isSelected
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                    } ${!showResult ? 'hover:scale-105 cursor-pointer active:scale-95' : 'cursor-not-allowed'}`}
                  >
                    <div className="flex items-center gap-3 sm:gap-4">
                      <span className="text-lg sm:text-xl lg:text-2xl font-bold flex-shrink-0">
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span className="flex-1 break-words">{option}</span>
                      {showCorrect && <span className="ml-auto flex-shrink-0 text-xl sm:text-2xl">✓</span>}
                      {showWrong && <span className="ml-auto flex-shrink-0 text-xl sm:text-2xl">✗</span>}
                    </div>
                  </button>
                );
              })}
            </div>

            {showResult && (
              <div className={`mt-4 sm:mt-6 p-4 sm:p-5 lg:p-6 rounded-xl ${
                selectedAnswer === currentQuestion.correctAnswer ? 'bg-green-50' : 'bg-red-50'
              }`}>
                <div className="flex items-start gap-2 sm:gap-3">
                  <span className="text-xl sm:text-2xl flex-shrink-0">💡</span>
                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Explanation:</div>
                    <p className="text-sm sm:text-base text-gray-700">{currentQuestion.explanation}</p>
                    {currentQuestion.explanationAr && (
                      <p className="text-sm sm:text-base text-gray-700 mt-2" dir="rtl">{currentQuestion.explanationAr}</p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
}
