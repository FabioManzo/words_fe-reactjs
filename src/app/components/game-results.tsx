import { useState, useEffect } from 'react';
import { Trophy, Star, CheckCircle, XCircle, Home } from 'lucide-react';

interface LanguageResult {
  language: string;
  flag: string;
  correct: number;
  incorrect: number;
}

export interface GameResultsProps {
  category: string;
  level: 'easy' | 'medium' | 'advanced';
  languageResults: LanguageResult[];
  onBackHome: () => void;
}

export function GameResults({ category, level, languageResults, onBackHome }: GameResultsProps) {
  const [animatedCorrect, setAnimatedCorrect] = useState(0);
  const [animatedIncorrect, setAnimatedIncorrect] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  const totalCorrect = languageResults.reduce((sum, lang) => sum + lang.correct, 0);
  const totalIncorrect = languageResults.reduce((sum, lang) => sum + lang.incorrect, 0);
  const totalWords = totalCorrect + totalIncorrect;
  const successRate = totalWords > 0 ? Math.round((totalCorrect / totalWords) * 100) : 0;

  useEffect(() => {
    // Animate correct counter
    const correctInterval = setInterval(() => {
      setAnimatedCorrect((prev) => {
        if (prev < totalCorrect) {
          // Play "ding" sound here if implementing audio
          return prev + 1;
        }
        clearInterval(correctInterval);
        return prev;
      });
    }, 100);

    // Animate incorrect counter (starts after correct finishes)
    const incorrectTimeout = setTimeout(() => {
      const incorrectInterval = setInterval(() => {
        setAnimatedIncorrect((prev) => {
          if (prev < totalIncorrect) {
            return prev + 1;
          }
          clearInterval(incorrectInterval);
          return prev;
        });
      }, 100);
    }, totalCorrect * 100 + 300);

    // Show confetti animation
    setTimeout(() => {
      setShowConfetti(true);
    }, (totalCorrect + totalIncorrect) * 100 + 500);

    return () => {
      clearInterval(correctInterval);
      clearTimeout(incorrectTimeout);
    };
  }, [totalCorrect, totalIncorrect]);

  const getLevelBadgeColor = () => {
    switch (level) {
      case 'easy':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'advanced':
        return 'bg-purple-100 text-purple-700 border-purple-300';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Confetti Effect */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-3 h-3 animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-10%`,
                backgroundColor: ['#fbbf24', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6'][Math.floor(Math.random() * 5)],
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Results Card */}
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-8 space-y-8 relative z-10">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full p-6 shadow-xl">
              <Trophy className="w-16 h-16 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900">Game Complete!</h1>
          <div className="flex items-center justify-center gap-3">
            <span className="text-gray-600 font-medium">{category}</span>
            <span className="text-gray-400">•</span>
            <span className={`px-4 py-1 rounded-full border-2 font-semibold capitalize ${getLevelBadgeColor()}`}>
              {level}
            </span>
          </div>
        </div>

        {/* Animated Total Scores */}
        <div className="grid grid-cols-2 gap-6">
          {/* Correct */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl p-6 text-center space-y-3 border-2 border-green-200 shadow-lg">
            <CheckCircle className="w-12 h-12 text-green-600 mx-auto" />
            <div className="text-6xl font-bold text-green-700">
              {animatedCorrect}
            </div>
            <p className="text-green-600 font-semibold">Correct</p>
          </div>

          {/* Incorrect */}
          <div className="bg-gradient-to-br from-red-50 to-rose-100 rounded-2xl p-6 text-center space-y-3 border-2 border-red-200 shadow-lg">
            <XCircle className="w-12 h-12 text-red-600 mx-auto" />
            <div className="text-6xl font-bold text-red-700">
              {animatedIncorrect}
            </div>
            <p className="text-red-600 font-semibold">Incorrect</p>
          </div>
        </div>

        {/* Success Rate */}
        <div className="text-center p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border-2 border-blue-200">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
            <span className="text-lg font-semibold text-gray-700">Success Rate</span>
            <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
          </div>
          <div className="text-5xl font-bold text-blue-600">{successRate}%</div>
        </div>

        {/* Language Breakdown */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900 text-center">Results by Language</h2>
          <div className="space-y-3">
            {languageResults.map((result) => (
              <div
                key={result.language}
                className="bg-gray-50 rounded-xl p-4 flex items-center justify-between border border-gray-200"
              >
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{result.flag}</span>
                  <span className="font-semibold text-gray-900">{result.language}</span>
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle className="w-5 h-5" />
                    <span className="font-bold text-lg">{result.correct}</span>
                  </div>
                  <div className="flex items-center gap-2 text-red-600">
                    <XCircle className="w-5 h-5" />
                    <span className="font-bold text-lg">{result.incorrect}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={onBackHome}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
        >
          <Home className="w-6 h-6" />
          Back to Home
        </button>
      </div>
    </div>
  );
}
