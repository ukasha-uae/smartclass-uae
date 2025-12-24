'use client';

import { useState, useEffect } from 'react';
import { QuizQuestion } from '@smartclass-uae/types/questions';

interface QuestionRendererProps {
  question: QuizQuestion;
  onAnswer: (answer: any) => void;
  selectedAnswer?: any;
  showResult?: boolean;
  isCorrect?: boolean;
  disabled?: boolean;
  language?: 'en' | 'ar';
}

export default function QuestionRenderer({
  question,
  onAnswer,
  selectedAnswer,
  showResult = false,
  isCorrect = false,
  disabled = false,
  language = 'en',
}: QuestionRendererProps) {
  const [inputValue, setInputValue] = useState('');
  const [selectedOptions, setSelectedOptions] = useState<number[]>([]);

  // Reset input states when question changes
  useEffect(() => {
    setInputValue('');
    setSelectedOptions([]);
  }, [question.id]);

  const questionText = language === 'ar' && question.questionAr ? question.questionAr : question.question;

  // Multiple Choice
  if (question.type === 'multiple-choice') {
    const options = language === 'ar' && question.optionsAr ? question.optionsAr : question.options;
    
    return (
      <div className="space-y-3">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4" dir={language === 'ar' ? 'rtl' : 'ltr'}>
          {questionText}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrectOption = showResult && index === question.correctAnswer;
            const isWrongSelected = showResult && isSelected && !isCorrect;

            return (
              <button
                key={index}
                onClick={() => !disabled && onAnswer(index)}
                disabled={disabled}
                className={`p-4 rounded-xl text-left font-semibold transition-all ${
                  isCorrectOption
                    ? 'bg-green-500 text-white border-2 border-green-600'
                    : isWrongSelected
                    ? 'bg-red-500 text-white border-2 border-red-600'
                    : isSelected
                    ? 'bg-blue-500 text-white border-2 border-blue-600'
                    : 'bg-white text-gray-900 border-2 border-gray-200 hover:border-blue-500'
                } ${disabled ? 'cursor-not-allowed' : 'cursor-pointer hover:scale-105'}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm font-bold">
                    {String.fromCharCode(65 + index)}
                  </div>
                  <span>{option}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // True/False
  if (question.type === 'true-false') {
    return (
      <div className="space-y-4">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6" dir={language === 'ar' ? 'rtl' : 'ltr'}>
          {questionText}
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {[
            { value: true, label: 'True', labelAr: 'صحيح', emoji: '✅', color: 'green' },
            { value: false, label: 'False', labelAr: 'خطأ', emoji: '❌', color: 'red' },
          ].map(({ value, label, labelAr, emoji, color }) => {
            const isSelected = selectedAnswer === value;
            const isCorrectOption = showResult && value === question.correctAnswer;
            const isWrongSelected = showResult && isSelected && !isCorrect;

            return (
              <button
                key={String(value)}
                onClick={() => !disabled && onAnswer(value)}
                disabled={disabled}
                className={`p-6 rounded-2xl font-bold transition-all ${
                  isCorrectOption
                    ? 'bg-green-500 text-white border-4 border-green-600 scale-105'
                    : isWrongSelected
                    ? 'bg-red-500 text-white border-4 border-red-600'
                    : isSelected
                    ? 'bg-blue-500 text-white border-4 border-blue-600'
                    : 'bg-white text-gray-900 border-4 border-gray-200 hover:border-blue-500'
                } ${disabled ? 'cursor-not-allowed' : 'cursor-pointer hover:scale-105'}`}
              >
                <div className="text-5xl mb-2">{emoji}</div>
                <div className="text-2xl">{language === 'ar' ? labelAr : label}</div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Number Input
  if (question.type === 'number-input') {
    const handleSubmit = () => {
      const numValue = parseFloat(inputValue);
      if (!isNaN(numValue)) {
        onAnswer(numValue);
      }
    };

    return (
      <div className="space-y-4">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4" dir={language === 'ar' ? 'rtl' : 'ltr'}>
          {questionText}
        </h3>
        <div className="bg-white rounded-xl p-6 border-2 border-gray-200">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
              disabled={disabled}
              placeholder={language === 'ar' ? 'اكتب الإجابة...' : 'Type your answer...'}
              className="flex-1 px-4 py-3 text-2xl font-bold text-center rounded-lg border-2 border-gray-300 focus:border-blue-500 focus:outline-none disabled:bg-gray-100"
            />
            {question.unit && (
              <div className="flex items-center justify-center px-4 py-3 bg-gray-100 rounded-lg text-xl font-semibold text-gray-700">
                {language === 'ar' && question.unitAr ? question.unitAr : question.unit}
              </div>
            )}
          </div>
          <button
            onClick={handleSubmit}
            disabled={disabled || !inputValue}
            className="mt-4 w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 px-6 rounded-xl transition-all"
          >
            {language === 'ar' ? 'إرسال الإجابة' : 'Submit Answer'}
          </button>
        </div>
        {showResult && (
          <div className={`p-4 rounded-xl text-center font-bold ${isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {isCorrect ? (language === 'ar' ? '✅ صحيح!' : '✅ Correct!') : (language === 'ar' ? `❌ خطأ! الإجابة الصحيحة: ${question.correctAnswer}` : `❌ Wrong! Correct answer: ${question.correctAnswer}`)}
          </div>
        )}
      </div>
    );
  }

  // Fill in the Blank
  if (question.type === 'fill-blank') {
    const handleSubmit = () => {
      if (inputValue.trim()) {
        onAnswer(inputValue.trim());
      }
    };

    return (
      <div className="space-y-4">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4" dir={language === 'ar' ? 'rtl' : 'ltr'}>
          {questionText}
        </h3>
        <div className="bg-white rounded-xl p-6 border-2 border-gray-200">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
            disabled={disabled}
            placeholder={language === 'ar' ? 'اكتب الإجابة...' : 'Type your answer...'}
            className="w-full px-4 py-3 text-xl font-semibold text-center rounded-lg border-2 border-gray-300 focus:border-blue-500 focus:outline-none disabled:bg-gray-100"
          />
          <button
            onClick={handleSubmit}
            disabled={disabled || !inputValue.trim()}
            className="mt-4 w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 px-6 rounded-xl transition-all"
          >
            {language === 'ar' ? 'إرسال الإجابة' : 'Submit Answer'}
          </button>
        </div>
        {showResult && (
          <div className={`p-4 rounded-xl text-center font-bold ${isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {isCorrect ? (language === 'ar' ? '✅ صحيح!' : '✅ Correct!') : (language === 'ar' ? `❌ خطأ! الإجابة الصحيحة: ${question.correctAnswers[0]}` : `❌ Wrong! Correct answer: ${question.correctAnswers[0]}`)}
          </div>
        )}
      </div>
    );
  }

  // Multiple Select
  if (question.type === 'multiple-select') {
    const options = language === 'ar' && question.optionsAr ? question.optionsAr : question.options;

    const toggleOption = (index: number) => {
      if (disabled) return;
      
      setSelectedOptions(prev => {
        if (prev.includes(index)) {
          return prev.filter(i => i !== index);
        } else {
          return [...prev, index].sort();
        }
      });
    };

    const handleSubmit = () => {
      if (selectedOptions.length > 0) {
        onAnswer(selectedOptions);
      }
    };

    return (
      <div className="space-y-4">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2" dir={language === 'ar' ? 'rtl' : 'ltr'}>
          {questionText}
        </h3>
        <p className="text-sm text-gray-600 mb-4" dir={language === 'ar' ? 'rtl' : 'ltr'}>
          {language === 'ar' ? '(اختر جميع الإجابات الصحيحة)' : '(Select all correct answers)'}
        </p>
        <div className="grid grid-cols-1 gap-3">
          {options.map((option, index) => {
            const isSelected = selectedOptions.includes(index);
            const isCorrectOption = showResult && question.correctAnswers.includes(index);
            const isWrongSelected = showResult && isSelected && !question.correctAnswers.includes(index);

            return (
              <button
                key={index}
                onClick={() => toggleOption(index)}
                disabled={disabled}
                className={`p-4 rounded-xl text-left font-semibold transition-all ${
                  isCorrectOption
                    ? 'bg-green-500 text-white border-2 border-green-600'
                    : isWrongSelected
                    ? 'bg-red-500 text-white border-2 border-red-600'
                    : isSelected
                    ? 'bg-blue-500 text-white border-2 border-blue-600'
                    : 'bg-white text-gray-900 border-2 border-gray-200 hover:border-blue-500'
                } ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded border-2 flex items-center justify-center ${isSelected ? 'bg-white' : 'bg-gray-100'}`}>
                    {isSelected && <span className="text-blue-600 font-bold">✓</span>}
                  </div>
                  <span>{option}</span>
                </div>
              </button>
            );
          })}
        </div>
        <button
          onClick={handleSubmit}
          disabled={disabled || selectedOptions.length === 0}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 px-6 rounded-xl transition-all mt-4"
        >
          {language === 'ar' ? 'إرسال الإجابات' : 'Submit Answers'}
        </button>
        {showResult && (
          <div className={`p-4 rounded-xl text-center font-bold ${isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {isCorrect ? (language === 'ar' ? '✅ صحيح!' : '✅ Correct!') : (language === 'ar' ? '❌ خطأ! راجع الإجابات الصحيحة' : '❌ Wrong! Check the correct answers')}
          </div>
        )}
      </div>
    );
  }

  // Fallback for legacy questions without type
  return (
    <div className="text-center text-red-600 p-4">
      Unsupported question type
    </div>
  );
}
