import { ChevronDown, Flame } from 'lucide-react';
import { Progress } from '@/app/components/ui/progress';

export interface TopBarProps {
  language: string;
  overallProgress: number;
  streak: number;
}

export function TopBar({ language, overallProgress, streak }: TopBarProps) {
  return (
    <div className="bg-white border-b border-gray-200 px-4 py-3 space-y-3">
      {/* Language Selector and Streak */}
      <div className="flex items-center justify-between">
        <button className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full hover:bg-gray-200 transition-colors">
          <span className="font-semibold text-gray-900">{language}</span>
          <ChevronDown className="w-4 h-4 text-gray-600" />
        </button>

        <div className="flex items-center gap-2 bg-orange-50 px-3 py-2 rounded-full">
          <Flame className="w-5 h-5 text-orange-500" />
          <span className="font-semibold text-orange-600">{streak}</span>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-700 font-medium">Overall Progress</span>
          <span className="text-gray-600">{overallProgress}%</span>
        </div>
        <Progress value={overallProgress} className="h-2" />
      </div>
    </div>
  );
}
