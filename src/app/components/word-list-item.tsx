import { CheckCircle2, Circle, CircleDot } from 'lucide-react';

export type WordLearningStatus = 'learned' | 'half-learned' | 'not-learned';

export interface WordListItemProps {
  word: string;
  status: WordLearningStatus;
}

export function WordListItem({ word, status }: WordListItemProps) {
  return (
    <div className="flex items-center justify-between py-3 px-4 hover:bg-gray-50 rounded-lg transition-colors">
      <span className="text-gray-900 font-medium">{word}</span>
      
      <div className="flex items-center gap-2">
        {/* Fully Learned */}
        <CheckCircle2
          className={`w-5 h-5 ${
            status === 'learned' ? 'text-green-500' : 'text-gray-200'
          }`}
        />
        
        {/* Half Learned */}
        <CircleDot
          className={`w-5 h-5 ${
            status === 'half-learned' ? 'text-yellow-500' : 'text-gray-200'
          }`}
        />
        
        {/* Not Learned */}
        <Circle
          className={`w-5 h-5 ${
            status === 'not-learned' ? 'text-red-500' : 'text-gray-200'
          }`}
        />
      </div>
    </div>
  );
}
