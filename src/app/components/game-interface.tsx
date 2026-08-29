import { X, CheckCircle, XCircle } from 'lucide-react';

export interface GameStats {
  wordsAnswered: number;
  totalWords: number;
  correctCount: number;
  wrongCount: number;
}

export interface TabAnswer {
  word: string;
  isCorrect: boolean;
}

export interface GameInterfaceProps {
  category: string;
  word: string;
  stats: GameStats;
  topContent: React.ReactNode;
  languageTabs: { id: string; name: string; flag: string }[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  tabContent: React.ReactNode;
  tabAnswers: Record<string, TabAnswer | null>;
  onExit: () => void;
}

export function GameInterface({
  category,
  word,
  stats,
  topContent,
  languageTabs,
  activeTab,
  onTabChange,
  tabContent,
  tabAnswers,
  onExit,
}: GameInterfaceProps) {
  const progress = stats.totalWords > 0
    ? Math.round((stats.wordsAnswered / stats.totalWords) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="flex items-center justify-between p-4">
          <button
            onClick={onExit}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-700" />
          </button>

          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1 text-green-600">
              <CheckCircle className="w-4 h-4" />
              <span className="font-semibold">{stats.correctCount}</span>
            </div>
            <div className="flex items-center gap-1 text-red-600">
              <XCircle className="w-4 h-4" />
              <span className="font-semibold">{stats.wrongCount}</span>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="px-4 pb-3">
          <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
            <span>{stats.wordsAnswered} / {stats.totalWords} words</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col p-6">
        {/* Top Content */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <div className="flex justify-end mb-4">
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
              {category}
            </span>
          </div>
          <div className="flex flex-col items-center gap-6">
            {topContent}
            <h2 className="text-3xl font-bold text-gray-900">{word}</h2>
          </div>
        </div>

        {/* Language Tabs */}
        <div className="bg-white rounded-2xl shadow-lg flex-1 flex flex-col overflow-hidden">
          <div className="flex border-b border-gray-200">
            {languageTabs.map((tab) => {
              const answer = tabAnswers[tab.id];
              const isActive = activeTab === tab.id;

              let tabBg = '';
              let indicator: React.ReactNode = null;
              if (answer) {
                tabBg = answer.isCorrect ? 'bg-green-50' : 'bg-red-50';
                indicator = answer.isCorrect
                  ? <CheckCircle className="w-4 h-4 text-green-500" />
                  : <XCircle className="w-4 h-4 text-red-500" />;
              } else {
                tabBg = isActive ? 'bg-blue-50' : '';
              }

              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-4 font-medium transition-colors relative ${tabBg} ${
                    isActive && !answer ? 'border-b-2 border-blue-500 text-blue-600' : ''
                  } ${answer?.isCorrect ? 'border-b-2 border-green-500' : answer ? 'border-b-2 border-red-500' : ''}`}
                >
                  <span className="text-2xl">{tab.flag}</span>
                  {indicator}
                </button>
              );
            })}
          </div>

          <div className="flex-1 p-6 overflow-y-auto">
            {tabContent}
          </div>
        </div>
      </div>
    </div>
  );
}
