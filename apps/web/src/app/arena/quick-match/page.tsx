'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getRandomQuestions, type QuizQuestion } from '@smartclass-uae/types/questions';
import { useSoundEffects } from '@/hooks/useSoundEffects';

type GameState = 'matchmaking' | 'ready' | 'playing' | 'finished';

interface Player {
  id: string;
  name: string;
  avatar: string;
  score: number;
  correctAnswers: number;
}

export default function QuickMatchPage() {
  const router = useRouter();
  const { playSound, toggleMute, setMuted } = useSoundEffects();
  const [isMuted, setIsMuted] = useState(false);
  const [gameState, setGameState] = useState<GameState>('matchmaking');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [showResult, setShowResult] = useState(false);
  
  const [player, setPlayer] = useState<Player>({
    id: 'you',
    name: 'You',
    avatar: '😊',
    score: 0,
    correctAnswers: 0,
  });
  
  const [opponent, setOpponent] = useState<Player>({
    id: 'opponent',
    name: 'Ahmed Al Mazrouei',
    avatar: '👨',
    score: 0,
    correctAnswers: 0,
  });

  // Matchmaking simulation
  useEffect(() => {
    if (gameState === 'matchmaking') {
      const timer = setTimeout(() => {
        playSound('match_found', 0.4);
        setGameState('ready');
        setTimeout(() => {
          playSound('countdown', 0.3);
          setGameState('playing');
          setQuestions(getRandomQuestions(10));
          setTimeLeft(15);
        }, 3000);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [gameState, playSound]);

  // Timer countdown
  useEffect(() => {
    if (gameState === 'playing' && !showResult) {
      if (timeLeft > 0) {
        // Play countdown sound when time is running low
        if (timeLeft <= 5) {
          playSound('countdown', 0.2);
        }
        const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
        return () => clearTimeout(timer);
      } else if (timeLeft === 0) {
        // Time's up - move to next question
        playSound('wrong', 0.3);
        handleAnswerSubmit(null);
      }
    }
  }, [timeLeft, gameState, showResult, playSound]);

  const handleAnswerSubmit = (answerIndex: number | null) => {
    if (showResult) return;
    
    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = answerIndex === currentQuestion.correctAnswer;
    
    // Play sound effect
    if (isCorrect) {
      playSound('correct', 0.5);
    } else {
      playSound('wrong', 0.4);
    }
    
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    
    // Update player score
    if (isCorrect) {
      const earnedPoints = currentQuestion.points;
      playSound('coin', 0.3);
      setPlayer(prev => ({
        ...prev,
        score: prev.score + earnedPoints,
        correctAnswers: prev.correctAnswers + 1,
      }));
    }
    
    // Simulate opponent answer (60% correct rate)
    const opponentCorrect = Math.random() < 0.6;
    if (opponentCorrect) {
      setOpponent(prev => ({
        ...prev,
        score: prev.score + currentQuestion.points,
        correctAnswers: prev.correctAnswers + 1,
      }));
    }
    
    // Move to next question after 2 seconds
    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(null);
        setShowResult(false);
        setTimeLeft(questions[currentQuestionIndex + 1].timeLimit);
      } else {
        setGameState('finished');
        // Play victory or defeat sound
        const playerWon = player.score > opponent.score;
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

  if (gameState === 'matchmaking') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
        {/* Mute Button */}
        <button
          onClick={handleMuteToggle}
          className="fixed top-3 right-3 sm:top-4 sm:right-4 z-50 bg-white/20 hover:bg-white/30 text-white p-3 sm:p-4 rounded-full backdrop-blur-sm transition-all"
        >
          <span className="text-xl sm:text-2xl">{isMuted ? '🔇' : '🔊'}</span>
        </button>

        {/* Cancel Button */}
        <button
          onClick={() => {
            playSound('click', 0.3);
            router.push('/arena');
          }}
          className="fixed top-3 left-3 sm:top-4 sm:left-4 z-50 bg-white/20 hover:bg-white/30 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full backdrop-blur-sm transition-all font-semibold text-sm sm:text-base"
        >
          ← Cancel
        </button>

        <div className="text-center text-white">
          <div className="text-6xl sm:text-7xl lg:text-8xl mb-6 sm:mb-8 animate-bounce">🎮</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 px-4">Finding Opponent...</h1>
          <p className="text-xl sm:text-2xl opacity-90" dir="rtl">منتظر مباراة...</p>
          <div className="mt-6 sm:mt-8">
            <div className="inline-block animate-spin rounded-full h-12 w-12 sm:h-16 sm:w-16 border-t-4 border-b-4 border-white"></div>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'ready') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center p-4">
        {/* Mute Button */}
        <button
          onClick={handleMuteToggle}
          className="fixed top-3 right-3 sm:top-4 sm:right-4 z-50 bg-white/20 hover:bg-white/30 text-white p-3 sm:p-4 rounded-full backdrop-blur-sm transition-all"
        >
          <span className="text-xl sm:text-2xl">{isMuted ? '🔇' : '🔊'}</span>
        </button>

        {/* Leave Button */}
        <button
          onClick={() => {
            playSound('click', 0.3);
            router.push('/arena');
          }}
          className="fixed top-3 left-3 sm:top-4 sm:left-4 z-50 bg-white/20 hover:bg-white/30 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full backdrop-blur-sm transition-all font-semibold text-sm sm:text-base"
        >
          ← Leave
        </button>

        <div className="text-center text-white">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8">Match Found! 🎉</h1>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-12 mb-6 sm:mb-8">
            <div className="text-center">
              <div className="text-6xl sm:text-7xl lg:text-8xl mb-3 sm:mb-4">{player.avatar}</div>
              <div className="text-xl sm:text-2xl font-bold">{player.name}</div>
              <div className="text-base sm:text-lg opacity-90">Rating: 1250</div>
            </div>
            <div className="text-4xl sm:text-5xl lg:text-6xl">⚔️</div>
            <div className="text-center">
              <div className="text-6xl sm:text-7xl lg:text-8xl mb-3 sm:mb-4">{opponent.avatar}</div>
              <div className="text-xl sm:text-2xl font-bold">{opponent.name}</div>
              <div className="text-base sm:text-lg opacity-90">Rating: 1280</div>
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
    const playerWon = player.score > opponent.score;
    const isDraw = player.score === opponent.score;
    
    return (
      <div className={`min-h-screen bg-gradient-to-br ${
        playerWon ? 'from-yellow-400 to-orange-500' : isDraw ? 'from-gray-400 to-gray-600' : 'from-red-400 to-red-600'
      } flex items-center justify-center p-4`}>
        <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 max-w-2xl w-full shadow-2xl">
          <div className="text-center mb-6 sm:mb-8">
            <div className="text-6xl sm:text-7xl lg:text-8xl mb-3 sm:mb-4">
              {playerWon ? '🏆' : isDraw ? '🤝' : '😔'}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-2">
              {playerWon ? 'Victory!' : isDraw ? 'Draw!' : 'Defeat'}
            </h1>
            <p className="text-2xl sm:text-3xl text-gray-700" dir="rtl">
              {playerWon ? 'فوز!' : isDraw ? 'تعادل!' : 'خسارة'}
            </p>
          </div>

          {/* Final Scores */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8">
            <div className={`p-4 sm:p-6 rounded-xl ${playerWon ? 'bg-green-100 border-2 sm:border-4 border-green-500' : 'bg-gray-100'}`}>
              <div className="text-4xl sm:text-5xl mb-2 text-center">{player.avatar}</div>
              <div className="font-bold text-gray-900 text-center mb-2 text-sm sm:text-base truncate">{player.name}</div>
              <div className="text-3xl sm:text-4xl font-bold text-blue-600 text-center">{player.score}</div>
              <div className="text-xs sm:text-sm text-gray-600 text-center mt-2">
                {player.correctAnswers}/{questions.length} correct
              </div>
            </div>
            <div className={`p-4 sm:p-6 rounded-xl ${!playerWon && !isDraw ? 'bg-green-100 border-2 sm:border-4 border-green-500' : 'bg-gray-100'}`}>
              <div className="text-4xl sm:text-5xl mb-2 text-center">{opponent.avatar}</div>
              <div className="font-bold text-gray-900 text-center mb-2 text-sm sm:text-base truncate">{opponent.name}</div>
              <div className="text-3xl sm:text-4xl font-bold text-blue-600 text-center">{opponent.score}</div>
              <div className="text-xs sm:text-sm text-gray-600 text-center mt-2">
                {opponent.correctAnswers}/{questions.length} correct
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="bg-gray-50 p-4 sm:p-6 rounded-xl mb-6 sm:mb-8">
            <h3 className="font-bold text-gray-900 mb-3 sm:mb-4 text-center text-base sm:text-lg">Match Statistics</h3>
            <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center">
              <div>
                <div className="text-xl sm:text-2xl font-bold text-blue-600">{player.correctAnswers}</div>
                <div className="text-xs sm:text-sm text-gray-600">Correct</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-green-600">
                  {Math.round((player.correctAnswers / questions.length) * 100)}%
                </div>
                <div className="text-xs sm:text-sm text-gray-600">Accuracy</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-purple-600">
                  {playerWon ? '+25' : isDraw ? '+5' : '-10'}
                </div>
                <div className="text-xs sm:text-sm text-gray-600">Rating</div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <button
              onClick={() => {
                playSound('click', 0.3);
                window.location.reload();
              }}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 sm:py-4 rounded-xl transition-colors text-sm sm:text-base"
            >
              Play Again
            </button>
            <button
              onClick={() => {
                playSound('click', 0.3);
                router.push('/arena');
              }}
              className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 sm:py-4 rounded-xl transition-colors text-sm sm:text-base"
            >
              Back to Arena
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Playing state
  if (gameState === 'playing' && questions.length > 0) {
    const currentQuestion = questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
{/* Forfeit Button */}
        <button
          onClick={() => {
            const confirmForfeit = window.confirm('Are you sure you want to forfeit this match?');
            if (confirmForfeit) {
              playSound('click', 0.3);
              router.push('/arena');
            }
          }}
          className="fixed top-3 left-3 sm:top-4 sm:left-4 z-50 bg-red-500 hover:bg-red-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full shadow-xl transition-all font-semibold text-sm sm:text-base"
        >
          ✕ Forfeit
        </button>

        
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 p-3 sm:p-4">
        {/* Mute Button */}
        <button
          onClick={handleMuteToggle}
          className="fixed top-3 right-3 sm:top-4 sm:right-4 z-50 bg-white hover:bg-gray-100 p-3 sm:p-4 rounded-full shadow-xl transition-all"
        >
          <span className="text-xl sm:text-2xl">{isMuted ? '🔇' : '🔊'}</span>
        </button>

        <div className="max-w-5xl mx-auto">
          {/* Header - Player Scores */}
          <div className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 mb-3 sm:mb-4 lg:mb-6 shadow-xl">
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
                  <div className="font-bold text-gray-900 text-sm sm:text-base truncate">{opponent.name}</div>
                  <div className="text-xl sm:text-2xl font-bold text-blue-600">{opponent.score}</div>
                </div>
                <div className="text-3xl sm:text-4xl flex-shrink-0 order-1 sm:order-2">{opponent.avatar}</div>
              </div>
            </div>
          </div>

        {/* Timer */}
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

        {/* Question Card */}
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

          {/* Answer Options */}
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

          {/* Explanation */}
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
