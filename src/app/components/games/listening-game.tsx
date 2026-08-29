import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { GameInterface, GameStats } from '@/app/components/game-interface';

interface ListeningGameProps {
  category: string;
  onExit: () => void;
}

export function ListeningGame({ category, onExit }: ListeningGameProps) {
  const [activeTab, setActiveTab] = useState('es');
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [stats, setStats] = useState<GameStats>({
    wordsAnswered: 0,
    totalWords: 7,
    correctCount: 0,
    wrongCount: 0,
  });

  const languageTabs = [
    { id: 'es', name: 'Spanish', flag: '🇪🇸' },
    { id: 'fr', name: 'French', flag: '🇫🇷' },
    { id: 'de', name: 'German', flag: '🇩🇪' },
  ];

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

  const handlePlayAudio = () => {
    setIsPlaying(true);
    // Simulate audio playing
    setTimeout(() => {
      setIsPlaying(false);
    }, 1500);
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
        wordsAnswered: prev.wordsAnswered + 1,
      }));
      setSelectedWord(null);
      setFeedback(null);
      
      const currentIndex = languageTabs.findIndex((t) => t.id === activeTab);
      if (currentIndex < languageTabs.length - 1) {
        setActiveTab(languageTabs[currentIndex + 1].id);
      }
    }, 1000);
  };

  const topContent = (
    <button
      onClick={handlePlayAudio}
      className={`relative w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95 ${
        isPlaying ? 'animate-pulse' : ''
      }`}
    >
      <Volume2 className="w-16 h-16 text-white" />
      
      {/* Sound waves animation */}
      {isPlaying && (
        <>
          <div className="absolute inset-0 rounded-full border-4 border-blue-400 animate-ping opacity-75" />
          <div className="absolute inset-0 rounded-full border-4 border-purple-400 animate-ping opacity-50" style={{ animationDelay: '0.3s' }} />
        </>
      )}
    </button>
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
      tabAnswers={{}}
      onExit={onExit}
    />
  );
}
