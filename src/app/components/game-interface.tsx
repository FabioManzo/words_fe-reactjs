import { X, CheckCircle, XCircle } from 'lucide-react';
import { useState } from 'react';

export interface GameStats {
  wordsLeft: number;
  correctCount: number;
  wrongCount: number;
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
  onExit,
}: GameInterfaceProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-white shadow-sm">
        <button
          onClick={onExit}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X className="w-6 h-6 text-gray-700" />
        </button>
        
        <div className="flex items-center gap-4 text-sm">
          <span className="text-gray-600">Words left: <span className="font-semibold text-gray-900">{stats.wordsLeft}</span></span>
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

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col p-6">
        {/* Top Content (Image or Audio Button) */}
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
            {languageTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-4 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-b-2 border-blue-500 text-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span className="text-2xl">{tab.flag}</span>
                <span>{tab.name}</span>
              </button>
            ))}
          </div>
          
          <div className="flex-1 p-6 overflow-y-auto">
            {tabContent}
          </div>
        </div>
      </div>
    </div>
  );
}
