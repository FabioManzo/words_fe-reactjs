import { useState } from 'react';
import { GameInterface, GameStats } from '@/app/components/game-interface';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { Lightbulb } from 'lucide-react';

interface WritingGameProps {
  category: string;
  onExit: () => void;
}

export function WritingGame({ category, onExit }: WritingGameProps) {
  const [activeTab, setActiveTab] = useState('es');
  const [inputValue, setInputValue] = useState('');
  const [showHint, setShowHint] = useState(false);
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

  const correctAnswers: Record<string, string> = {
    es: 'Manzana',
    fr: 'Pomme',
    de: 'Apfel',
  };

  const hints: Record<string, string> = {
    es: 'M _ n _ a n a',
    fr: 'P _ m m e',
    de: 'A _ f e l',
  };

  const handleCheck = () => {
    const isCorrect = inputValue.toLowerCase() === correctAnswers[activeTab].toLowerCase();
    setFeedback(isCorrect ? 'correct' : 'incorrect');

    setTimeout(() => {
      setStats((prev) => ({
        ...prev,
        correctCount: isCorrect ? prev.correctCount + 1 : prev.correctCount,
        wrongCount: !isCorrect ? prev.wrongCount + 1 : prev.wrongCount,
        wordsAnswered: prev.wordsAnswered + 1,
      }));
      setInputValue('');
      setFeedback(null);
      setShowHint(false);
      
      const currentIndex = languageTabs.findIndex((t) => t.id === activeTab);
      if (currentIndex < languageTabs.length - 1) {
        setActiveTab(languageTabs[currentIndex + 1].id);
      }
    }, 1500);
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
    <div className="space-y-6">
      {/* Hint Button */}
      <div className="space-y-2">
        <button
          onClick={() => setShowHint(!showHint)}
          className="flex items-center gap-2 text-amber-600 hover:text-amber-700 font-medium"
        >
          <Lightbulb className="w-5 h-5" />
          Give me a hint
        </button>
        
        {showHint && (
          <div className="bg-amber-50 border-2 border-amber-200 rounded-lg p-3">
            <p className="text-amber-900 font-mono text-lg tracking-wider">
              {hints[activeTab]}
            </p>
          </div>
        )}
      </div>

      {/* Input Field */}
      <div className="space-y-3">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type your answer..."
          className={`w-full p-4 rounded-xl border-2 text-lg transition-all ${
            feedback === 'correct'
              ? 'border-green-500 bg-green-50 text-green-700'
              : feedback === 'incorrect'
              ? 'border-red-500 bg-red-50 text-red-700'
              : 'border-gray-300 focus:border-blue-500 focus:outline-none'
          }`}
          disabled={feedback !== null}
        />
        
        {/* Check Button */}
        <button
          onClick={handleCheck}
          disabled={!inputValue.trim() || feedback !== null}
          className={`w-full py-4 rounded-xl font-semibold text-lg transition-all ${
            inputValue.trim() && feedback === null
              ? 'bg-blue-500 text-white hover:bg-blue-600 shadow-lg'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          Check Answer
        </button>
      </div>

      {/* Feedback Message */}
      {feedback === 'correct' && (
        <div className="text-center text-green-600 font-semibold text-lg">
          ✓ Correct!
        </div>
      )}
      {feedback === 'incorrect' && (
        <div className="text-center text-red-600 font-semibold text-lg">
          ✗ Try again next time!
        </div>
      )}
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
