import { Home, RotateCcw, Dumbbell, User } from 'lucide-react';

export type NavItem = 'home' | 'review' | 'practice' | 'profile';

export interface BottomNavigationProps {
  activeItem: NavItem;
  onNavigate?: (item: NavItem) => void;
}

export function BottomNavigation({ activeItem, onNavigate }: BottomNavigationProps) {
  const navItems = [
    { id: 'home' as NavItem, icon: Home, label: 'Home' },
    { id: 'review' as NavItem, icon: RotateCcw, label: 'Review' },
    { id: 'practice' as NavItem, icon: Dumbbell, label: 'Practice' },
    { id: 'profile' as NavItem, icon: User, label: 'Profile' },
  ];

  return (
    <nav className="bg-white border-t border-gray-200 px-4 py-2">
      <div className="flex items-center justify-around">
        {navItems.map(({ id, icon: Icon, label }) => {
          const isActive = activeItem === id;
          return (
            <button
              key={id}
              onClick={() => onNavigate?.(id)}
              className="flex flex-col items-center gap-1 py-2 px-4 rounded-lg transition-colors hover:bg-gray-50"
            >
              <Icon
                className={`w-6 h-6 ${
                  isActive ? 'text-blue-600' : 'text-gray-400'
                }`}
              />
              <span
                className={`text-xs font-medium ${
                  isActive ? 'text-blue-600' : 'text-gray-500'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
