import { useState, useEffect } from 'react';
import { GameInterface, GameStats, TabAnswer } from '@/app/components/game-interface';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

interface SelectGameProps {
  category: string;
  onExit: () => void;
  onComplete: () => void;
}

interface GameWord {
  word: string;
  imageUrl: string;
  correct: Record<string, string>;
  options: Record<string, string[]>;
}

const GAME_WORDS: GameWord[] = [
  {
    word: 'Apple',
    imageUrl: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400',
    correct: { es: 'Manzana', fr: 'Pomme', de: 'Apfel' },
    options: {
      es: ['Manzana', 'Naranja', 'Plátano', 'Uva'],
      fr: ['Pomme', 'Orange', 'Banane', 'Raisin'],
      de: ['Apfel', 'Orange', 'Banane', 'Traube'],
    },
  },
  {
    word: 'Car',
    imageUrl: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400',
    correct: { es: 'Coche', fr: 'Voiture', de: 'Auto' },
    options: {
      es: ['Coche', 'Bicicleta', 'Tren', 'Avión'],
      fr: ['Voiture', 'Vélo', 'Train', 'Avion'],
      de: ['Auto', 'Fahrrad', 'Zug', 'Flugzeug'],
    },
  },
  {
    word: 'House',
    imageUrl: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=400',
    correct: { es: 'Casa', fr: 'Maison', de: 'Haus' },
    options: {
      es: ['Casa', 'Edificio', 'Tienda', 'Iglesia'],
      fr: ['Maison', 'Bâtiment', 'Magasin', 'Église'],
      de: ['Haus', 'Gebäude', 'Geschäft', 'Kirche'],
    },
  },
  {
    word: 'Dog',
    imageUrl: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400',
    correct: { es: 'Perro', fr: 'Chien', de: 'Hund' },
    options: {
      es: ['Perro', 'Gato', 'Pájaro', 'Pez'],
      fr: ['Chien', 'Chat', 'Oiseau', 'Poisson'],
      de: ['Hund', 'Katze', 'Vogel', 'Fisch'],
    },
  },
  {
    word: 'Book',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    correct: { es: 'Libro', fr: 'Livre', de: 'Buch' },
    options: {
      es: ['Libro', 'Revista', 'Periódico', 'Cuaderno'],
      fr: ['Livre', 'Magazine', 'Journal', 'Cahier'],
      de: ['Buch', 'Magazin', 'Zeitung', 'Heft'],
    },
  },
];

const LANGUAGE_TABS = [
  { id: 'es', name: 'Spanish', flag: '🇪🇸' },
  { id: 'fr', name: 'French', flag: '🇫🇷' },
  { id: 'de', name: 'German', flag: '🇩🇪' },
];

export function SelectGame({ category, onExit, onComplete }: SelectGameProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('es');
  const [tabAnswers, setTabAnswers] = useState<Record<string, TabAnswer | null>>({
    es: null, fr: null, de: null,
  });
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);

  const currentWord = GAME_WORDS[wordIndex];
  const totalWords = GAME_WORDS.length;

  // Count how many words have been fully answered (all tabs)
  const wordsAnswered = wordIndex; // words before current are all done

  const allTabsAnswered = LANGUAGE_TABS.every((t) => tabAnswers[t.id] !== null);

  // Auto-advance when all tabs answered
  useEffect(() => {
    if (!allTabsAnswered) return;
    const timer = setTimeout(() => {
      if (wordIndex < GAME_WORDS.length - 1) {
        setWordIndex((i) => i + 1);
        setActiveTab('es');
        setTabAnswers({ es: null, fr: null, de: null });
      } else {
        onComplete();
      }
    }, 800);
    return () => clearTimeout(timer);
  }, [allTabsAnswered, wordIndex, onComplete]);

  const handleWordSelect = (word: string) => {
    // Ignore if already answered this tab
    if (tabAnswers[activeTab] !== null) return;

    const isCorrect = word === currentWord.correct[activeTab];
    setTabAnswers((prev) => ({
      ...prev,
      [activeTab]: { word, isCorrect },
    }));
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
    } else {
      setWrongCount((c) => c + 1);
    }

    // Auto-switch to next unanswered tab
    const nextUnanswered = LANGUAGE_TABS.find(
      (t) => t.id !== activeTab && tabAnswers[t.id] === null
    );
    if (nextUnanswered) {
      setTimeout(() => setActiveTab(nextUnanswered.id), 400);
    }
  };

  const stats: GameStats = {
    wordsAnswered,
    totalWords,
    correctCount,
    wrongCount,
  };

  const topContent = (
    <div className="w-64 h-64 bg-gray-100 rounded-xl overflow-hidden">
      <ImageWithFallback
        src={currentWord.imageUrl}
        alt={currentWord.word}
        className="w-full h-full object-cover"
      />
    </div>
  );

  const currentAnswer = tabAnswers[activeTab];
  const tabContent = (
    <div className="space-y-3">
      {currentWord.options[activeTab]?.map((word) => {
        const isSelected = currentAnswer?.word === word;
        const isAnswered = currentAnswer !== null;

        let style = 'bg-gray-50 border-2 border-gray-200 hover:border-blue-400 hover:bg-blue-50';
        if (isSelected) {
          style = currentAnswer.isCorrect
            ? 'bg-green-100 border-2 border-green-500 text-green-700'
            : 'bg-red-100 border-2 border-red-500 text-red-700';
        }

        return (
          <button
            key={word}
            onClick={() => handleWordSelect(word)}
            disabled={isAnswered}
            className={`w-full p-4 rounded-xl font-medium text-lg transition-all ${style}`}
          >
            {word}
          </button>
        );
      })}
    </div>
  );

  return (
    <GameInterface
      category={category}
      word={currentWord.word}
      stats={stats}
      topContent={topContent}
      languageTabs={LANGUAGE_TABS}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      tabContent={tabContent}
      tabAnswers={tabAnswers}
      onExit={onExit}
    />
  );
}
