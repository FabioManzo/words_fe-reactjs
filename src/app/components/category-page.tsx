import { useState, useRef, useEffect } from 'react';
import {
  Ear,
  Mic,
  PenLine,
  Baby,
  User,
  GraduationCap,
  MousePointerClick,
  Play,
  ChevronDown,
  ChevronUp,
  ArrowLeft,
} from 'lucide-react';
import { CircularProgress } from '@/app/components/circular-progress';
import { WordListItem, WordLearningStatus } from '@/app/components/word-list-item';
import { SelectGame } from '@/app/components/games/select-game';
import { ListeningGame } from '@/app/components/games/listening-game';
import { WritingGame } from '@/app/components/games/writing-game';
import { SpeakingGame } from '@/app/components/games/speaking-game';
import { GameResults } from '@/app/components/game-results';
import { useTranslation } from '@/app/i18n';

interface Skill {
  id: string;
  icon: typeof Ear;
  labelKey: string;
  percentage: number;
}

interface Level {
  id: string;
  labelKey: string;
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
  statusByLanguage: Record<string, WordLearningStatus>;
}

export interface CategoryPageProps {
  categoryName: string;
  totalWords: number;
  imageUrl?: string;
  onBack?: () => void;
}

export function CategoryPage({ categoryName, totalWords, imageUrl, onBack }: CategoryPageProps) {
  const { t } = useTranslation();

  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [isWordListExpanded, setIsWordListExpanded] = useState(false);
  const [activeGameView, setActiveGameView] = useState<'category' | 'game' | 'results'>('category');
  const [wordsLanguage, setWordsLanguage] = useState('es');
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target as Node)) {
        setIsLangDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  // derive which game to launch from selected skills (first selected skill wins)
  const activeGame = selectedSkills[0] ?? 'select';

  const skills: Skill[] = [
    { id: 'select', icon: MousePointerClick, labelKey: 'skill.select', percentage: 72 },
    { id: 'listening', icon: Ear, labelKey: 'skill.listening', percentage: 65 },
    { id: 'speaking', icon: Mic, labelKey: 'skill.speaking', percentage: 42 },
    { id: 'writing', icon: PenLine, labelKey: 'skill.writing', percentage: 78 },
  ];

  const levels: Level[] = [
    { id: 'easy', labelKey: 'level.easy', icon: Baby, percentage: 85 },
    { id: 'medium', labelKey: 'level.medium', icon: User, percentage: 55 },
    { id: 'advanced', labelKey: 'level.advanced', icon: GraduationCap, percentage: 20 },
  ];

  const languages: Language[] = [
    { id: 'es', name: 'Spanish', flag: '🇪🇸', percentage: 60 },
    { id: 'fr', name: 'French', flag: '🇫🇷', percentage: 35 },
    { id: 'de', name: 'German', flag: '🇩🇪', percentage: 15 },
  ];

  const words: Word[] = [
    { word: 'Airport',     statusByLanguage: { es: 'learned',      fr: 'half-learned', de: 'not-learned' } },
    { word: 'Beach',       statusByLanguage: { es: 'learned',      fr: 'learned',      de: 'half-learned' } },
    { word: 'Camera',      statusByLanguage: { es: 'half-learned', fr: 'not-learned',  de: 'not-learned' } },
    { word: 'Destination', statusByLanguage: { es: 'half-learned', fr: 'learned',      de: 'half-learned' } },
    { word: 'Hotel',       statusByLanguage: { es: 'learned',      fr: 'learned',      de: 'learned'      } },
    { word: 'Journey',     statusByLanguage: { es: 'not-learned',  fr: 'not-learned',  de: 'not-learned'  } },
    { word: 'Luggage',     statusByLanguage: { es: 'half-learned', fr: 'half-learned', de: 'not-learned'  } },
    { word: 'Map',         statusByLanguage: { es: 'learned',      fr: 'half-learned', de: 'learned'      } },
    { word: 'Passport',    statusByLanguage: { es: 'not-learned',  fr: 'learned',      de: 'half-learned' } },
    { word: 'Reservation', statusByLanguage: { es: 'not-learned',  fr: 'not-learned',  de: 'not-learned'  } },
    { word: 'Suitcase',    statusByLanguage: { es: 'half-learned', fr: 'not-learned',  de: 'half-learned' } },
    { word: 'Ticket',      statusByLanguage: { es: 'learned',      fr: 'learned',      de: 'not-learned'  } },
    { word: 'Tourist',     statusByLanguage: { es: 'not-learned',  fr: 'half-learned', de: 'not-learned'  } },
    { word: 'Vacation',    statusByLanguage: { es: 'learned',      fr: 'learned',      de: 'learned'      } },
  ];

  const visibleWords = isWordListExpanded ? words : words.slice(0, 5);

  const toggle = (setter: React.Dispatch<React.SetStateAction<string[]>>, id: string) => {
    setter((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const canPlay =
    selectedSkills.length > 0 && selectedLevels.length > 0 && selectedLanguages.length > 0;

  const handlePlayClick = () => {
    if (canPlay) setActiveGameView('game');
  };

  const handleGameExit = () => setActiveGameView('category');
  const handleGameComplete = () => setActiveGameView('results');
  const handleResultsBackHome = () => setActiveGameView('category');

  if (activeGameView === 'game') {
    switch (activeGame) {
      case 'listening':
        return <ListeningGame category={categoryName} onExit={handleGameExit} />;
      case 'writing':
        return <WritingGame category={categoryName} onExit={handleGameExit} />;
      case 'speaking':
        return <SpeakingGame category={categoryName} onExit={handleGameExit} />;
      default:
        return <SelectGame category={categoryName} onExit={handleGameExit} onComplete={handleGameComplete} />;
    }
  }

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
              <p className="text-sm text-gray-600">{t('category.words', { n: totalWords })}</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-4 py-6 space-y-8">
          {/* Category image */}
          {imageUrl && (
            <div className="w-full h-44 rounded-2xl overflow-hidden">
              <img src={imageUrl} alt={categoryName} className="w-full h-full object-cover" />
            </div>
          )}

          {/* Skills Block */}
          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">{t('category.skillsToPractice')}</h2>
            <div className="flex justify-around items-start py-4">
              {skills.map((skill) => (
                <CircularProgress
                  key={skill.id}
                  percentage={skill.percentage}
                  isSelected={selectedSkills.includes(skill.id)}
                  onClick={() => toggle(setSelectedSkills, skill.id)}
                >
                  <skill.icon className="w-6 h-6 text-gray-700" />
                </CircularProgress>
              ))}
            </div>
          </section>

          {/* Levels Block */}
          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">{t('category.levelsToPractice')}</h2>
            <div className="flex justify-around items-start py-4">
              {levels.map((level) => (
                <CircularProgress
                  key={level.id}
                  percentage={level.percentage}
                  isSelected={selectedLevels.includes(level.id)}
                  onClick={() => toggle(setSelectedLevels, level.id)}
                >
                  <level.icon className="w-6 h-6 text-gray-700" />
                </CircularProgress>
              ))}
            </div>
          </section>

          {/* Languages Block */}
          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">{t('category.languagesToPractice')}</h2>
            <div className="flex justify-around items-start py-4">
              {languages.map((language) => (
                <CircularProgress
                  key={language.id}
                  percentage={language.percentage}
                  isSelected={selectedLanguages.includes(language.id)}
                  onClick={() => toggle(setSelectedLanguages, language.id)}
                >
                  <span className="text-3xl">{language.flag}</span>
                </CircularProgress>
              ))}
            </div>
          </section>

          {/* Words Block */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold text-gray-900">{t('category.words.section')}</h2>
              <button
                onClick={() => setIsWordListExpanded(!isWordListExpanded)}
                className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                {isWordListExpanded ? (
                  <>{t('category.words.showLess')} <ChevronUp className="w-4 h-4" /></>
                ) : (
                  <>{t('category.words.showAll', { n: words.length })} <ChevronDown className="w-4 h-4" /></>
                )}
              </button>
            </div>

            {/* Language filter dropdown */}
            <div className="relative mb-3" ref={langDropdownRef}>
              <button
                onClick={() => setIsLangDropdownOpen((o) => !o)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 transition-colors text-sm font-medium text-gray-700"
              >
                <span className="text-lg">{languages.find((l) => l.id === wordsLanguage)?.flag}</span>
                <span>{languages.find((l) => l.id === wordsLanguage)?.name}</span>
                <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isLangDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isLangDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-20 min-w-[160px] overflow-hidden">
                  {languages.map((lang) => (
                    <button
                      key={lang.id}
                      onClick={() => { setWordsLanguage(lang.id); setIsLangDropdownOpen(false); }}
                      className={`w-full flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors hover:bg-gray-50 ${
                        lang.id === wordsLanguage ? 'bg-blue-50 text-blue-700' : 'text-gray-700'
                      }`}
                    >
                      <span className="text-lg">{lang.flag}</span>
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              {visibleWords.map((word, index) => (
                <div
                  key={word.word}
                  className={index !== visibleWords.length - 1 ? 'border-b border-gray-100' : ''}
                >
                  <WordListItem
                    word={word.word}
                    status={word.statusByLanguage[wordsLanguage] ?? 'not-learned'}
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Play button */}
          <section className="pb-6">
            <button
              onClick={handlePlayClick}
              disabled={!canPlay}
              className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-semibold transition-all ${
                canPlay
                  ? 'bg-green-500 text-white hover:bg-green-600 shadow-lg hover:shadow-xl'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <Play className="w-5 h-5" fill="currentColor" />
              {t('category.play')}
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
