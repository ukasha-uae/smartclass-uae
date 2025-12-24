'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { getRandomQuestions, type QuizQuestion } from '@smartclass-uae/types/questions';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { useMockUser } from '@/hooks/useMockUser';
import { useWallet } from '@/hooks/useWallet';
import BotMatchResults from '@/components/arena/BotMatchResults';

type GameState = 'countdown' | 'playing' | 'finished';

interface Player {
  id: string;
  name: string;
  avatar: string;
  score: number;
  correctAnswers: number;
  currentQuestion: number;
  hasAnswered: boolean;
}

export default function TeamBattlePage() {
  const router = useRouter();
  const params = useParams();
  const matchId = params?.matchId as string;
  const { user, isAuthenticated, loading } = useMockUser();
  const { playSound, toggleMute, setMuted } = useSoundEffects();
  const { addCoins } = useWallet();
  
  const [isMuted, setIsMuted] = useState(false);
  const [gameState, setGameState] = useState<GameState>('countdown');
  const [countdown, setCountdown] = useState(3);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(15);
  const [showResult, setShowResult] = useState(false);
  const [questionStartTime, setQuestionStartTime] = useState(0);
  
  // Mock opponent (in real implementation, this would come from Firebase)
  const [opponent] = useState<Player>({
    id: 'opponent',
    name: ['Ahmed', 'Fatima', 'Omar', 'Sara'][Math.floor(Math.random() * 4)],
    avatar: ['🧑‍🎓', '👨‍🎓', '👩‍🎓', '🦸'][Math.floor(Math.random() * 4)],
    score: 0,
    correctAnswers: 0,
    currentQuestion: 0,
    hasAnswered: false,
  });
  
  const [player, setPlayer] = useState<Player>({
    id: user?.id || 'you',
    name: user?.displayName || 'You',
    avatar: user?.avatar || '😊',
    score: 0,
    correctAnswers: 0,
    currentQuestion: 0,
    hasAnswered: false,
  });

  // Redirect if not authenticated
  useEffect(() => {
    if (loading) return; // Wait for loading to finish
    
    if (!isAuthenticated) {
      router.push('/arena/team-battle');
    }
  }, [isAuthenticated, router, loading]);

  // Initialize questions
  useEffect(() => {
    const quizQuestions = getRandomQuestions(10);
    setQuestions(quizQuestions);
  }, []);

  // Countdown timer
  useEffect(() => {
    if (gameState === 'countdown' && countdown > 0) {
      const timer = setTimeout(() => {
        playSound('countdown');
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (gameState === 'countdown' && countdown === 0) {
      playSound('click');
      setGameState('playing');
      setQuestionStartTime(Date.now());
    }
  }, [gameState, countdown, playSound]);

  // Question timer
  useEffect(() => {
    if (gameState === 'playing' && timeLeft > 0 && !showResult) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (gameState === 'playing' && timeLeft === 0 && !showResult) {
      handleAnswer(null);
    }
  }, [gameState, timeLeft, showResult]);

  // Simulate opponent answering
  useEffect(() => {
    if (gameState === 'playing' && !showResult) {
      const opponentDelay = Math.random() * 8000 + 4000; // 4-12 seconds
      const timer = setTimeout(() => {
        // Opponent gets it right 60% of the time
        const opponentCorrect = Math.random() < 0.6;
        // Update opponent state (in real app, this would sync via Firebase)
      }, opponentDelay);
      return () => clearTimeout(timer);
    }
  }, [gameState, currentQuestionIndex, showResult]);

  const handleAnswer = (answerIndex: number | null) => {
    if (showResult || gameState !== 'playing') return;

    setSelectedAnswer(answerIndex);
    setShowResult(true);

    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = answerIndex === currentQuestion.correctAnswer;
    const responseTime = Date.now() - questionStartTime;

    if (isCorrect) {
      playSound('correct');
      // Calculate score: base 100 + time bonus (up to 50 points)
      const timeBonus = Math.max(0, Math.floor((timeLeft / 15) * 50));
      const questionScore = 100 + timeBonus;

      setPlayer((prev) => ({
        ...prev,
        score: prev.score + questionScore,
        correctAnswers: prev.correctAnswers + 1,
        hasAnswered: true,
      }));
    } else {
      playSound('wrong');
      setPlayer((prev) => ({
        ...prev,
        hasAnswered: true,
      }));
    }

    // Move to next question after 2 seconds
    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(null);
        setShowResult(false);
        setTimeLeft(15);
        setQuestionStartTime(Date.now());
        setPlayer((prev) => ({ ...prev, hasAnswered: false, currentQuestion: currentQuestionIndex + 1 }));
      } else {
        playSound('victory');
        
        // Award coins if player won
        if (player.score + (isCorrect ? 100 : 0) > opponent.score) {
          const baseReward = 25;
          const accuracyBonus = player.correctAnswers >= 8 ? 15 : player.correctAnswers >= 6 ? 10 : 0;
          const totalCoins = baseReward + accuracyBonus;
          addCoins(totalCoins, 'Won Team Battle', 'فاز في معركة الفريق');
        }
        
        setGameState('finished');
      }
    }, 2000);
  };

  const handleQuit = () => {
    playSound('click');
    if (confirm('Are you sure you want to quit? This match will count as a loss.')) {
      router.push('/arena/team-battle');
    }
  };

  const handleMuteToggle = () => {
    toggleMute();
    setIsMuted(!isMuted);
    setMuted(!isMuted);
  };

  if (!isAuthenticated || questions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-purple-800 flex items-center justify-center">
        <div className="text-white text-2xl">Loading battle...</div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  // Countdown Screen
  if (gameState === 'countdown') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-purple-800 flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-8">Get Ready!</h1>
          <div className="text-9xl sm:text-[12rem] font-bold text-white animate-pulse">
            {countdown > 0 ? countdown : 'GO!'}
          </div>
          <div className="mt-8 flex items-center justify-center gap-8">
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-lg">
              <div className="text-4xl mb-2">{player.avatar}</div>
              <div className="text-white font-bold">{player.name}</div>
            </div>
            <div className="text-4xl text-white">VS</div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-lg">
              <div className="text-4xl mb-2">{opponent.avatar}</div>
              <div className="text-white font-bold">{opponent.name}</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Results Screen
  if (gameState === 'finished') {
    return (
      <BotMatchResults
        player={player}
        bot={opponent}
        totalQuestions={questions.length}
        botDifficulty="team-battle"
        onPlayAgain={() => router.push('/arena/team-battle/queue')}
        onChangeDifficulty={() => router.push('/arena')}
        playSound={playSound}
      />
    );
  }

  // Game Screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-purple-800 p-2 sm:p-4 lg:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-4 sm:mb-6">
          <button
            onClick={handleQuit}
            className="text-white/70 hover:text-white transition-colors text-sm sm:text-base"
          >
            ← Quit
          </button>
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="bg-white/20 backdrop-blur-lg rounded-full px-3 sm:px-4 py-1 sm:py-2 text-white text-sm sm:text-base font-bold">
              Question {currentQuestionIndex + 1}/{questions.length}
            </div>
            <button
              onClick={handleMuteToggle}
              className="text-2xl sm:text-3xl hover:scale-110 transition-transform"
            >
              {isMuted ? '🔇' : '🔊'}
            </button>
          </div>
        </div>

        {/* Scores */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
          {/* Player */}
          <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-lg rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 border-2 sm:border-4 border-blue-400/50 relative">
            {player.hasAnswered && (
              <div className="absolute top-2 right-2 text-xl sm:text-2xl">✅</div>
            )}
            <div className="flex items-center gap-2 sm:gap-3 mb-2">
              <div className="text-3xl sm:text-4xl">{player.avatar}</div>
              <div>
                <div className="text-white font-bold text-sm sm:text-base lg:text-lg truncate">{player.name}</div>
                <div className="text-blue-200 text-xs sm:text-sm">You</div>
              </div>
            </div>
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">{player.score}</div>
            <div className="text-blue-200 text-xs sm:text-sm mt-1">✓ {player.correctAnswers} correct</div>
          </div>

          {/* Opponent */}
          <div className="bg-gradient-to-br from-red-500/20 to-pink-500/20 backdrop-blur-lg rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 border-2 sm:border-4 border-red-400/50 relative">
            {opponent.hasAnswered && (
              <div className="absolute top-2 right-2 text-xl sm:text-2xl">✅</div>
            )}
            <div className="flex items-center gap-2 sm:gap-3 mb-2">
              <div className="text-3xl sm:text-4xl">{opponent.avatar}</div>
              <div>
                <div className="text-white font-bold text-sm sm:text-base lg:text-lg truncate">{opponent.name}</div>
                <div className="text-red-200 text-xs sm:text-sm">Opponent</div>
              </div>
            </div>
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">{opponent.score}</div>
            <div className="text-red-200 text-xs sm:text-sm mt-1">✓ {opponent.correctAnswers} correct</div>
          </div>
        </div>

        {/* Timer */}
        <div className="mb-4 sm:mb-6">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl sm:rounded-2xl p-3 sm:p-4 border-2 border-white/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white text-sm sm:text-base">Time Left</span>
              <span className={`text-2xl sm:text-3xl font-bold ${timeLeft <= 5 ? 'text-red-400 animate-pulse' : 'text-white'}`}>
                {timeLeft}s
              </span>
            </div>
            <div className="bg-white/20 rounded-full h-2 sm:h-3 overflow-hidden">
              <div
                className={`h-full transition-all duration-1000 ${
                  timeLeft <= 5 ? 'bg-red-500' : 'bg-green-500'
                }`}
                style={{ width: `${(timeLeft / 15) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Question */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border-2 sm:border-4 border-white/20 mb-4 sm:mb-6">
          <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-2 text-center leading-relaxed">
            {currentQuestion.question}
          </div>
          {currentQuestion.questionAr && (
            <div className="text-lg sm:text-xl lg:text-2xl text-purple-200 mb-6 text-center leading-relaxed" dir="rtl">
              {currentQuestion.questionAr}
            </div>
          )}

          {/* Answers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {currentQuestion.options.map((answer: string, index: number) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === currentQuestion.correctAnswer;
              const showCorrect = showResult && isCorrect;
              const showWrong = showResult && isSelected && !isCorrect;
              const optionAr = currentQuestion.optionsAr?.[index];

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={showResult}
                  className={`p-4 sm:p-6 rounded-xl sm:rounded-2xl text-base sm:text-lg lg:text-xl font-bold transition-all transform hover:scale-105 active:scale-95 disabled:cursor-not-allowed border-2 sm:border-4 ${
                    showCorrect
                      ? 'bg-green-500 border-green-400 text-white'
                      : showWrong
                      ? 'bg-red-500 border-red-400 text-white'
                      : 'bg-white/20 border-white/30 text-white hover:bg-white/30'
                  }`}
                >
                  <div>{answer}</div>
                  {optionAr && (
                    <div className="text-sm sm:text-base mt-1 opacity-90" dir="rtl">
                      {optionAr}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Indicator */}
        <div className="flex justify-center">
          <div className="bg-red-500/20 backdrop-blur-lg rounded-full px-4 sm:px-6 py-2 sm:py-3 border-2 border-red-500/50 flex items-center gap-2">
            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-white text-sm sm:text-base font-bold">LIVE</span>
          </div>
        </div>
      </div>
    </div>
  );
}
