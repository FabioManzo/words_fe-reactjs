import { useState } from 'react';
import { 
  Headphones, 
  Mic, 
  PenLine, 
  Baby, 
  User, 
  GraduationCap,
  MousePointerClick,
  Ear,
  Play,
  BarChart3,
  ChevronDown,
  ChevronUp,
  ArrowLeft
} from 'lucide-react';
import { CircularProgress } from '@/app/components/circular-progress';
import { GameCard } from '@/app/components/game-card';
import { WordListItem, WordLearningStatus } from '@/app/components/word-list-item';
import { SelectGame } from '@/app/components/games/select-game';
import { ListeningGame } from '@/app/components/games/listening-game';
import { WritingGame } from '@/app/components/games/writing-game';
import { SpeakingGame } from '@/app/components/games/speaking-game';
import { GameResults } from '@/app/components/game-results';

interface Skill {
  id: string;
  icon: typeof Headphones;
  percentage: number;
}

interface Level {
  id: string;
  name: string;
  icon: typeof Baby;
  percentage: number;
}

interface Language {
  id: string;
  name: string;
  flag: string;
  percentage: number;
}

interface Word {
  word: string;
  status: WordLearningStatus;
}

interface Game {
  id: string;
  name: string;
  icon: typeof MousePointerClick;
}

export interface CategoryPageProps {
  categoryName: string;
  totalWords: number;
  onBack?: () => void;
}

export function CategoryPage({ categoryName, totalWords, onBack }: CategoryPageProps) {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [selectedGame, setSelectedGame] = useState<string>('');
  const [isWordListExpanded, setIsWordListExpanded] = useState(false);
  const [activeGameView, setActiveGameView] = useState<'category' | 'game' | 'results'>('category');
  const [showStats, setShowStats] = useState(false);

  const skills: Skill[] = [
    { id: 'listening', icon: Headphones, percentage: 65 },
    { id: 'speaking', icon: Mic, percentage: 42 },
    { id: 'writing', icon: PenLine, percentage: 78 },
  ];

  const levels: Level[] = [
    { id: 'easy', name: 'Easy', icon: Baby, percentage: 85 },
    { id: 'medium', name: 'Medium', icon: User, percentage: 55 },
    { id: 'advanced', name: 'Advanced', icon: GraduationCap, percentage: 20 },
  ];

  const languages: Language[] = [
    { id: 'es', name: 'Spanish', flag: '🇪🇸', percentage: 60 },
    { id: 'fr', name: 'French', flag: '🇫🇷', percentage: 35 },
    { id: 'de', name: 'German', flag: '🇩🇪', percentage: 15 },
  ];

  const games: Game[] = [
    { id: 'select', name: 'Select', icon: MousePointerClick },
    { id: 'listening', name: 'Listening', icon: Ear },
    { id: 'writing', name: 'Writing', icon: PenLine },
    { id: 'speaking', name: 'Speaking', icon: Mic },
  ];

  const words: Word[] = [
    { word: 'Airport', status: 'learned' },
    { word: 'Beach', status: 'learned' },
    { word: 'Camera', status: 'half-learned' },
    { word: 'Destination', status: 'half-learned' },
    { word: 'Hotel', status: 'learned' },
    { word: 'Journey', status: 'not-learned' },
    { word: 'Luggage', status: 'half-learned' },
    { word: 'Map', status: 'learned' },
    { word: 'Passport', status: 'not-learned' },
    { word: 'Reservation', status: 'not-learned' },
    { word: 'Suitcase', status: 'half-learned' },
    { word: 'Ticket', status: 'learned' },
    { word: 'Tourist', status: 'not-learned' },
    { word: 'Vacation', status: 'learned' },
  ];

  const visibleWords = isWordListExpanded ? words : words.slice(0, 5);

  const toggleSkill = (id: string) => {
    setSelectedSkills((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const toggleLevel = (id: string) => {
    setSelectedLevels((prev) =>
      prev.includes(id) ? prev.filter((l) => l !== id) : [...prev, id]
    );
  };

  const toggleLanguage = (id: string) => {
    setSelectedLanguages((prev) =>
      prev.includes(id) ? prev.filter((l) => l !== id) : [...prev, id]
    );
  };

  const canPlay =
    selectedSkills.length > 0 &&
    selectedLevels.length > 0 &&
    selectedLanguages.length > 0 &&
    selectedGame !== '';

  const handlePlayClick = () => {
    if (canPlay) {
      setActiveGameView('game');
    }
  };

  const handleGameExit = () => {
    setActiveGameView('category');
  };

  const handleGameComplete = () => {
    setActiveGameView('results');
  };

  const handleResultsBackHome = () => {
    setActiveGameView('category');
    // Reset selections
    setSelectedGame('');
  };

  // Show game based on selection
  if (activeGameView === 'game') {
    switch (selectedGame) {
      case 'select':
        return <SelectGame category={categoryName} onExit={handleGameExit} onComplete={handleGameComplete} />;
      case 'listening':
        return <ListeningGame category={categoryName} onExit={handleGameExit} />;
      case 'writing':
        return <WritingGame category={categoryName} onExit={handleGameExit} />;
      case 'speaking':
        return <SpeakingGame category={categoryName} onExit={handleGameExit} />;
      default:
        setActiveGameView('category');
        return null;
    }
  }

  // Show results screen
  if (activeGameView === 'results') {
    return (
      <GameResults
        category={categoryName}
        level={selectedLevels[0] as 'easy' | 'medium' | 'advanced'}
        languageResults={[
          { language: 'Spanish', flag: '🇪🇸', correct: 9, incorrect: 1 },
          { language: 'French', flag: '🇫🇷', correct: 4, incorrect: 6 },
          { language: 'German', flag: '🇩🇪', correct: 3, incorrect: 7 },
        ]}
        onBackHome={handleResultsBackHome}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto bg-white min-h-screen">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 z-10">
          <div className="flex items-center gap-3 mb-2">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{categoryName}</h1>
              <p className="text-sm text-gray-600">{totalWords} words</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-4 py-6 space-y-8">
          {/* Skills Block */}
          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Skills</h2>
            <div className="flex justify-around items-start py-4">
              {skills.map((skill) => (
                <CircularProgress
                  key={skill.id}
                  percentage={skill.percentage}
                  isSelected={selectedSkills.includes(skill.id)}
                  onClick={() => toggleSkill(skill.id)}
                >
                  <skill.icon className="w-6 h-6 text-gray-700" />
                </CircularProgress>
              ))}
            </div>
          </section>

          {/* Levels Block */}
          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Levels</h2>
            <div className="flex justify-around items-start py-4">
              {levels.map((level) => (
                <CircularProgress
                  key={level.id}
                  percentage={level.percentage}
                  isSelected={selectedLevels.includes(level.id)}
                  onClick={() => toggleLevel(level.id)}
                >
                  <level.icon className="w-6 h-6 text-gray-700" />
                </CircularProgress>
              ))}
            </div>
          </section>

          {/* Languages Block */}
          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Languages</h2>
            <div className="flex justify-around items-start py-4">
              {languages.map((language) => (
                <CircularProgress
                  key={language.id}
                  percentage={language.percentage}
                  isSelected={selectedLanguages.includes(language.id)}
                  onClick={() => toggleLanguage(language.id)}
                >
                  <span className="text-3xl">{language.flag}</span>
                </CircularProgress>
              ))}
            </div>
          </section>

          {/* Games Block */}
          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Select a Game</h2>
            <div className="grid grid-cols-2 gap-3">
              {games.map((game) => (
                <GameCard
                  key={game.id}
                  name={game.name}
                  icon={game.icon}
                  isSelected={selectedGame === game.id}
                  onClick={() => setSelectedGame(game.id)}
                />
              ))}
            </div>
          </section>

          {/* Words Block */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Words</h2>
              <button
                onClick={() => setIsWordListExpanded(!isWordListExpanded)}
                className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                {isWordListExpanded ? (
                  <>
                    Show Less <ChevronUp className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    Show All ({words.length}) <ChevronDown className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              {visibleWords.map((word, index) => (
                <div
                  key={word.word}
                  className={index !== visibleWords.length - 1 ? 'border-b border-gray-100' : ''}
                >
                  <WordListItem word={word.word} status={word.status} />
                </div>
              ))}
            </div>
          </section>

          {/* Action Buttons */}
          <section className="flex gap-3 pb-6">
            <button
              onClick={handlePlayClick}
              disabled={!canPlay}
              className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-semibold transition-all ${
                canPlay
                  ? 'bg-green-500 text-white hover:bg-green-600 shadow-lg hover:shadow-xl'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <Play className="w-5 h-5" fill="currentColor" />
              PLAY
            </button>
            <button 
              onClick={() => setShowStats(true)}
              className="px-6 py-4 bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-600 transition-colors shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              <BarChart3 className="w-5 h-5" />
              STATS
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}