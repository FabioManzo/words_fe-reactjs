import { Lock, CheckCircle2 } from 'lucide-react';
import { Progress } from '@/app/components/ui/progress';

export type CategoryCardState = 'locked' | 'in-progress' | 'completed';

export interface CategoryCardProps {
  name: string;
  imageUrl: string;
  wordsLearned: number;
  totalWords: number;
  state: CategoryCardState;
  onClick?: () => void;
}

export function CategoryCard({
  name,
  imageUrl,
  wordsLearned,
  totalWords,
  state,
  onClick,
}: CategoryCardProps) {
  const progress = (wordsLearned / totalWords) * 100;
  const isLocked = state === 'locked';
  const isCompleted = state === 'completed';

  return (
    <button
      onClick={onClick}
      disabled={isLocked}
      className={`relative overflow-hidden rounded-xl h-40 w-full transition-transform active:scale-95 ${
        isLocked ? 'cursor-not-allowed' : 'cursor-pointer'
      }`}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={imageUrl}
          alt={name}
          className={`w-full h-full object-cover ${
            isLocked ? 'grayscale opacity-40' : ''
          }`}
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-between p-4 text-left">
        {/* Top Section: Lock or Completion Badge */}
        <div className="flex justify-end">
          {isLocked && (
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
              <Lock className="w-4 h-4 text-white" />
            </div>
          )}
          {isCompleted && (
            <div className="bg-green-500 rounded-full p-1">
              <CheckCircle2 className="w-4 h-4 text-white" />
            </div>
          )}
        </div>

        {/* Bottom Section: Category Info */}
        <div className="space-y-2">
          <h3 className="text-white font-semibold text-lg">{name}</h3>
          
          {!isLocked && (
            <>
              <p className="text-white/90 text-sm">
                {wordsLearned} / {totalWords} words learned
              </p>
              <Progress 
                value={progress} 
                className="h-1.5 bg-white/30"
              />
            </>
          )}
          
          {isLocked && (
            <p className="text-white/70 text-sm">Complete previous categories</p>
          )}
        </div>
      </div>
    </button>
  );
}
