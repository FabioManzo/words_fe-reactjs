import { LucideIcon } from 'lucide-react';

export interface GameCardProps {
  name: string;
  icon: LucideIcon;
  isSelected: boolean;
  onClick: () => void;
}

export function GameCard({ name, icon: Icon, isSelected, onClick }: GameCardProps) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
        isSelected
          ? 'border-blue-500 bg-blue-50 shadow-md'
          : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
      }`}
    >
      <div
        className={`p-3 rounded-full ${
          isSelected ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600'
        }`}
      >
        <Icon className="w-6 h-6" />
      </div>
      <span
        className={`text-sm font-medium ${
          isSelected ? 'text-blue-700' : 'text-gray-700'
        }`}
      >
        {name}
      </span>
    </button>
  );
}
