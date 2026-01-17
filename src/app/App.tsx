import { useState } from 'react';
import { CategoryCard, CategoryCardState } from '@/app/components/category-card';
import { TopBar } from '@/app/components/top-bar';
import { BottomNavigation, NavItem } from '@/app/components/bottom-navigation';
import { CategoryPage } from '@/app/components/category-page';
import { StatsPage } from '@/app/components/stats-page';
import { ProfilePage } from '@/app/components/profile-page';

interface Category {
  id: string;
  name: string;
  imageUrl: string;
  wordsLearned: number;
  totalWords: number;
  state: CategoryCardState;
}

export default function App() {
  const [activeNav, setActiveNav] = useState<NavItem>('home');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  const categories: Category[] = [
    {
      id: '1',
      name: 'Travel & Places',
      imageUrl: 'https://images.unsplash.com/photo-1585716517566-568f0646f456?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBsYW5kbWFya3N8ZW58MXx8fHwxNzY4NjY2MDM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      wordsLearned: 45,
      totalWords: 50,
      state: 'completed',
    },
    {
      id: '2',
      name: 'Food & Dining',
      imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwZm9vZHxlbnwxfHx8fDE3Njg1ODU0ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      wordsLearned: 28,
      totalWords: 60,
      state: 'in-progress',
    },
    {
      id: '3',
      name: 'Business',
      imageUrl: 'https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG9mZmljZXxlbnwxfHx8fDE3Njg2NjYwMzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      wordsLearned: 12,
      totalWords: 55,
      state: 'in-progress',
    },
    {
      id: '4',
      name: 'Family & Home',
      imageUrl: 'https://images.unsplash.com/photo-1606788075819-9574a6edfab3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBob21lfGVufDF8fHx8MTc2ODU4NTUzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      wordsLearned: 0,
      totalWords: 45,
      state: 'locked',
    },
    {
      id: '5',
      name: 'Shopping',
      imageUrl: 'https://images.unsplash.com/photo-1640350411942-412ce8bc62b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaG9wcGluZyUyMG1hcmtldHxlbnwxfHx8fDE3Njg2NjYwMzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      wordsLearned: 0,
      totalWords: 40,
      state: 'locked',
    },
    {
      id: '6',
      name: 'Weather & Nature',
      imageUrl: 'https://images.unsplash.com/photo-1663639662325-e2873388927d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjB3ZWF0aGVyfGVufDF8fHx8MTc2ODY2NjAzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      wordsLearned: 0,
      totalWords: 35,
      state: 'locked',
    },
  ];

  const totalWordsLearned = categories.reduce((sum, cat) => sum + cat.wordsLearned, 0);
  const totalWords = categories.reduce((sum, cat) => sum + cat.totalWords, 0);
  const overallProgress = Math.round((totalWordsLearned / totalWords) * 100);

  // If a category is selected, show the category page
  if (selectedCategory) {
    return (
      <CategoryPage
        categoryName={selectedCategory.name}
        totalWords={selectedCategory.totalWords}
        onBack={() => setSelectedCategory(null)}
      />
    );
  }

  // Show stats page
  if (activeNav === 'review') {
    return <StatsPage onBack={() => setActiveNav('home')} />;
  }

  // Show profile page
  if (activeNav === 'profile') {
    return <ProfilePage onBack={() => setActiveNav('home')} />;
  }

  // Otherwise show the home screen
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      {/* Mobile Frame */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[calc(100vh-2rem)] max-h-[844px]">
        {/* Top Bar */}
        <TopBar language="Spanish" overallProgress={overallProgress} streak={7} />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto px-4 py-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Categories</h1>
          
          {/* Category Grid - 2 columns */}
          <div className="grid grid-cols-2 gap-4">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                name={category.name}
                imageUrl={category.imageUrl}
                wordsLearned={category.wordsLearned}
                totalWords={category.totalWords}
                state={category.state}
                onClick={() => {
                  if (category.state !== 'locked') {
                    setSelectedCategory(category);
                  }
                }}
              />
            ))}
          </div>
        </main>

        {/* Bottom Navigation */}
        <BottomNavigation activeItem={activeNav} onNavigate={setActiveNav} />
      </div>
    </div>
  );
}