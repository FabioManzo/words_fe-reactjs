import { useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, BookOpen, Flame, Clock } from 'lucide-react';

interface StatsPageProps {
  onBack: () => void;
}

interface DayActivity {
  date: Date;
  practiced: boolean;
}

export function StatsPage({ onBack }: StatsPageProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Generate calendar days for current month
  const getDaysInMonth = (date: Date): DayActivity[] => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    
    const days: DayActivity[] = [];
    
    // Mock data - some days practiced, some not
    for (let i = 1; i <= daysInMonth; i++) {
      const dayDate = new Date(year, month, i);
      const isPracticed = Math.random() > 0.4; // 60% chance of practice
      days.push({ date: dayDate, practiced: isPracticed });
    }
    
    return days;
  };

  const daysInMonth = getDaysInMonth(currentMonth);
  const monthName = currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  // Get first day of month to calculate offset
  const firstDayOfWeek = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto bg-white min-h-screen">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 z-10">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <h1 className="text-2xl font-bold text-gray-900">Statistics</h1>
          </div>
        </div>

        <div className="p-6 space-y-8">
          {/* Global Stats Section */}
          <section className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900">Global Statistics</h2>
            
            {/* Total Words Learned */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-6 border-2 border-blue-200">
              <div className="flex items-center gap-3 mb-2">
                <BookOpen className="w-6 h-6 text-blue-600" />
                <span className="text-gray-700 font-medium">Total Words Learned</span>
              </div>
              <div className="text-4xl font-bold text-blue-600">847</div>
            </div>

            {/* Days Streak */}
            <div className="bg-white rounded-2xl p-6 border-2 border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <Flame className="w-6 h-6 text-orange-500" />
                <span className="text-gray-900 font-bold text-lg">Days Streak</span>
                <span className="ml-auto text-2xl font-bold text-orange-500">12 days</span>
              </div>

              {/* Calendar Navigation */}
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={goToPreviousMonth}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>
                <span className="font-semibold text-gray-900">{monthName}</span>
                <button
                  onClick={goToNextMonth}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <ChevronRight className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-2">
                {/* Day headers */}
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="text-center text-xs font-medium text-gray-500 py-1">
                    {day}
                  </div>
                ))}
                
                {/* Empty cells for offset */}
                {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}
                
                {/* Calendar days */}
                {daysInMonth.map((day, index) => (
                  <div
                    key={index}
                    className={`aspect-square flex items-center justify-center rounded-lg text-sm font-medium ${
                      day.practiced
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-100 text-gray-400'
                    }`}
                  >
                    {day.date.getDate()}
                  </div>
                ))}
              </div>
            </div>

            {/* Practice Minutes */}
            <div className="bg-white rounded-2xl p-6 border-2 border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-6 h-6 text-purple-600" />
                <span className="text-gray-900 font-bold text-lg">Practice Time</span>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-purple-50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">1,240</div>
                  <div className="text-sm text-gray-600 mt-1">This Month</div>
                  <div className="text-xs text-gray-500">minutes</div>
                </div>
                <div className="bg-purple-50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">285</div>
                  <div className="text-sm text-gray-600 mt-1">This Week</div>
                  <div className="text-xs text-gray-500">minutes</div>
                </div>
                <div className="bg-purple-50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">45</div>
                  <div className="text-sm text-gray-600 mt-1">Today</div>
                  <div className="text-xs text-gray-500">minutes</div>
                </div>
              </div>
            </div>
          </section>

          {/* Spanish Stats */}
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🇪🇸</span>
              <h2 className="text-xl font-bold text-gray-900">Spanish</h2>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Words Learned */}
              <div className="bg-gradient-to-br from-amber-50 to-orange-100 rounded-xl p-4 border-2 border-orange-200">
                <div className="flex items-center gap-2 mb-1">
                  <BookOpen className="w-5 h-5 text-orange-600" />
                  <span className="text-sm text-gray-700 font-medium">Words Learned</span>
                </div>
                <div className="text-3xl font-bold text-orange-600">342</div>
              </div>

              {/* Streak */}
              <div className="bg-gradient-to-br from-red-50 to-rose-100 rounded-xl p-4 border-2 border-red-200">
                <div className="flex items-center gap-2 mb-1">
                  <Flame className="w-5 h-5 text-red-600" />
                  <span className="text-sm text-gray-700 font-medium">Streak</span>
                </div>
                <div className="text-3xl font-bold text-red-600">8 days</div>
              </div>
            </div>

            {/* Practice Minutes */}
            <div className="bg-white rounded-xl p-4 border-2 border-gray-200">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-5 h-5 text-purple-600" />
                <span className="text-gray-900 font-semibold">Practice Time</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center">
                  <div className="text-xl font-bold text-gray-900">520</div>
                  <div className="text-xs text-gray-600">This Month</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-gray-900">115</div>
                  <div className="text-xs text-gray-600">This Week</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-gray-900">18</div>
                  <div className="text-xs text-gray-600">Today</div>
                </div>
              </div>
            </div>
          </section>

          {/* French Stats */}
          <section className="space-y-6 pb-6">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🇫🇷</span>
              <h2 className="text-xl font-bold text-gray-900">French</h2>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Words Learned */}
              <div className="bg-gradient-to-br from-blue-50 to-sky-100 rounded-xl p-4 border-2 border-blue-200">
                <div className="flex items-center gap-2 mb-1">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                  <span className="text-sm text-gray-700 font-medium">Words Learned</span>
                </div>
                <div className="text-3xl font-bold text-blue-600">505</div>
              </div>

              {/* Streak */}
              <div className="bg-gradient-to-br from-indigo-50 to-violet-100 rounded-xl p-4 border-2 border-indigo-200">
                <div className="flex items-center gap-2 mb-1">
                  <Flame className="w-5 h-5 text-indigo-600" />
                  <span className="text-sm text-gray-700 font-medium">Streak</span>
                </div>
                <div className="text-3xl font-bold text-indigo-600">12 days</div>
              </div>
            </div>

            {/* Practice Minutes */}
            <div className="bg-white rounded-xl p-4 border-2 border-gray-200">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-5 h-5 text-purple-600" />
                <span className="text-gray-900 font-semibold">Practice Time</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center">
                  <div className="text-xl font-bold text-gray-900">720</div>
                  <div className="text-xs text-gray-600">This Month</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-gray-900">170</div>
                  <div className="text-xs text-gray-600">This Week</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-gray-900">27</div>
                  <div className="text-xs text-gray-600">Today</div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
