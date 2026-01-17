import { useState, useEffect } from 'react';
import { GameInterface, GameStats } from '@/app/components/game-interface';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

interface SelectGameProps {
  category: string;
  onExit: () => void;
  onComplete: (results: GameResults) => void;
}

export interface GameResults {
  category: string;
  level: string;
  languageResults: {
    language: string;
    correct: number;
    incorrect: number;
  }[];
}

export function SelectGame({ category, onExit, onComplete }: SelectGameProps) {
  const [activeTab, setActiveTab] = useState('es');
  const [stats, setStats] = useState<GameStats>({
    wordsLeft: 7,
    correctCount: 0,
    wrongCount: 0,
  });
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);

  const languageTabs = [
    { id: 'es', name: 'Spanish', flag: '🇪🇸' },
    { id: 'fr', name: 'French', flag: '🇫🇷' },
    { id: 'de', name: 'German', flag: '🇩🇪' },
  ];

  // Example word options for each language
  const wordOptions: Record<string, string[]> = {
    es: ['Manzana', 'Naranja', 'Plátano', 'Uva'],
    fr: ['Pomme', 'Orange', 'Banane', 'Raisin'],
    de: ['Apfel', 'Orange', 'Banane', 'Traube'],
  };

  const correctAnswers: Record<string, string> = {
    es: 'Manzana',
    fr: 'Pomme',
    de: 'Apfel',
  };

  const handleWordSelect = (word: string) => {
    setSelectedWord(word);
    const isCorrect = word === correctAnswers[activeTab];
    setFeedback(isCorrect ? 'correct' : 'incorrect');

    setTimeout(() => {
      setStats((prev) => ({
        ...prev,
        correctCount: isCorrect ? prev.correctCount + 1 : prev.correctCount,
        wrongCount: !isCorrect ? prev.wrongCount + 1 : prev.wrongCount,
        wordsLeft: Math.max(0, prev.wordsLeft - 1),
      }));
      setSelectedWord(null);
      setFeedback(null);
      
      // Move to next tab or complete
      const currentIndex = languageTabs.findIndex((t) => t.id === activeTab);
      if (currentIndex < languageTabs.length - 1) {
        setActiveTab(languageTabs[currentIndex + 1].id);
      }
    }, 1000);
  };

  const topContent = (
    <div className="w-64 h-64 bg-gray-100 rounded-xl overflow-hidden">
      <ImageWithFallback
        src="https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400"
        alt="Apple"
        className="w-full h-full object-cover"
      />
    </div>
  );

  const tabContent = (
    <div className="space-y-3">
      {wordOptions[activeTab]?.map((word) => {
        const isSelected = selectedWord === word;
        const showFeedback = isSelected && feedback;
        
        return (
          <button
            key={word}
            onClick={() => handleWordSelect(word)}
            disabled={selectedWord !== null}
            className={`w-full p-4 rounded-xl font-medium text-lg transition-all ${
              showFeedback === 'correct'
                ? 'bg-green-100 border-2 border-green-500 text-green-700'
                : showFeedback === 'incorrect'
                ? 'bg-red-100 border-2 border-red-500 text-red-700'
                : 'bg-gray-50 border-2 border-gray-200 hover:border-blue-400 hover:bg-blue-50'
            }`}
          >
            {word}
          </button>
        );
      })}
    </div>
  );

  return (
    <GameInterface
      category="Fruit"
      word="Apple"
      stats={stats}
      topContent={topContent}
      languageTabs={languageTabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      tabContent={tabContent}
      onExit={onExit}
    />
  );
}
