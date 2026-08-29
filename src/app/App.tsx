import { useState, useEffect, useRef, useCallback } from 'react';
import { CategoryCard, CategoryCardState } from '@/app/components/category-card';
import { TopBar } from '@/app/components/top-bar';
import { BottomNavigation, NavItem } from '@/app/components/bottom-navigation';
import { CategoryPage } from '@/app/components/category-page';
import { StatsPage } from '@/app/components/stats-page';
import { ProfilePage } from '@/app/components/profile-page';
import { Search, X } from 'lucide-react';
import { I18nProvider, useTranslation } from '@/app/i18n';
import { LoginForm } from '@/app/components/login-form';
import { RegistrationForm } from '@/app/components/registration-form';

interface Category {
  id: string;
  name: string;
  imageUrl: string;
  wordsLearned: number;
  totalWords: number;
  state: CategoryCardState;
}

const PAGE_SIZE = 6;

const ALL_CATEGORIES: Category[] = [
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
    {
      id: '7',
      name: 'Health & Body',
      imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      wordsLearned: 0,
      totalWords: 50,
      state: 'locked',
    },
    {
      id: '8',
      name: 'Sports & Hobbies',
      imageUrl: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      wordsLearned: 0,
      totalWords: 45,
      state: 'locked',
    },
    {
      id: '9',
      name: 'Technology',
      imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      wordsLearned: 0,
      totalWords: 55,
      state: 'locked',
    },
    {
      id: '10',
      name: 'Arts & Culture',
      imageUrl: 'https://images.unsplash.com/photo-1541367777708-7905fe3296c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      wordsLearned: 0,
      totalWords: 40,
      state: 'locked',
    },
    {
      id: '11',
      name: 'Animals & Pets',
      imageUrl: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      wordsLearned: 0,
      totalWords: 38,
      state: 'locked',
    },
    {
      id: '12',
      name: 'Emotions & Feelings',
      imageUrl: 'https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      wordsLearned: 0,
      totalWords: 30,
      state: 'locked',
    },
  ];

// Mock API: filters ALL_CATEGORIES by query and returns a paginated slice with a simulated delay
function mockSearchApi(query: string, page: number): Promise<{ items: Category[]; hasMore: boolean }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const lower = query.toLowerCase();
      const filtered = ALL_CATEGORIES.filter((c) =>
        c.name.toLowerCase().includes(lower)
      );
      const start = page * PAGE_SIZE;
      const items = filtered.slice(start, start + PAGE_SIZE);
      resolve({ items, hasMore: start + PAGE_SIZE < filtered.length });
    }, 300);
  });
}

function AppInner() {
  const { t } = useTranslation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authView, setAuthView] = useState<'login' | 'register'>('login');
  const [activeNav, setActiveNav] = useState<NavItem>('home');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  // Search & infinite scroll state — must be declared before any early returns
  const [searchQuery, setSearchQuery] = useState('');
  const [displayedCategories, setDisplayedCategories] = useState<Category[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const activeQueryRef = useRef('');

  const loadPage = useCallback(async (query: string, pageNum: number, replace: boolean) => {
    setIsLoading(true);
    const { items, hasMore: more } = await mockSearchApi(query, pageNum);
    // discard result if a newer query has taken over
    if (activeQueryRef.current !== query) return;
    setDisplayedCategories((prev) => (replace ? items : [...prev, ...items]));
    setHasMore(more);
    setIsLoading(false);
  }, []);

  // Debounce: fire search 500ms after last keystroke
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      activeQueryRef.current = searchQuery;
      setPage(0);
      loadPage(searchQuery, 0, true);
    }, 500);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [searchQuery, loadPage]);

  // Infinite scroll: load next page when sentinel enters viewport
  useEffect(() => {
    if (!sentinelRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          setPage((prev) => {
            const next = prev + 1;
            loadPage(activeQueryRef.current, next, false);
            return next;
          });
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [hasMore, isLoading, loadPage]);

  if (!isLoggedIn) {
    if (authView === 'register') {
      return <RegistrationForm onSwitchToLogin={() => setAuthView('login')} />;
    }
    return (
      <LoginForm
        onLogin={() => setIsLoggedIn(true)}
        onSwitchToRegistration={() => setAuthView('register')}
      />
    );
  }

  const totalWordsLearned = ALL_CATEGORIES.reduce((sum, cat) => sum + cat.wordsLearned, 0);
  const totalWords = ALL_CATEGORIES.reduce((sum, cat) => sum + cat.totalWords, 0);
  const overallProgress = Math.round((totalWordsLearned / totalWords) * 100);

  // If a category is selected, show the category page
  if (selectedCategory) {
    return (
      <CategoryPage
        categoryName={selectedCategory.name}
        totalWords={selectedCategory.totalWords}
        imageUrl={selectedCategory.imageUrl}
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
    return (
      <ProfilePage
        onBack={() => setActiveNav('home')}
        onLogout={() => {
          setIsLoggedIn(false);
          setActiveNav('home');
          setSelectedCategory(null);
        }}
      />
    );
  }

  // Otherwise show the home screen
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      {/* Mobile Frame */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[calc(100vh-2rem)] max-h-[844px]">
        {/* Top Bar */}
        <TopBar overallProgress={overallProgress} streak={7} />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto px-4 py-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">{t('home.categories')}</h1>

          {/* Search input */}
          <div className="relative mb-5">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder={t('home.search.placeholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-9 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Grid - 2 columns */}
          <div className="grid grid-cols-2 gap-4">
            {displayedCategories.map((category) => (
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

          {/* Empty state */}
          {!isLoading && displayedCategories.length === 0 && (
            <p className="text-center text-gray-400 text-sm mt-10">{t('home.noResults')}</p>
          )}

          {/* Loading spinner */}
          {isLoading && (
            <div className="flex justify-center mt-6">
              <div className="w-6 h-6 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
            </div>
          )}

          {/* Infinite scroll sentinel */}
          <div ref={sentinelRef} className="h-4" />
        </main>

        {/* Bottom Navigation */}
        <BottomNavigation activeItem={activeNav} onNavigate={setActiveNav} />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <AppInner />
    </I18nProvider>
  );
}