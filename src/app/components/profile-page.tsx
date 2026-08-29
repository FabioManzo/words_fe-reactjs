import { useState } from 'react';
import { ArrowLeft, Search, Trash2, Plus, Info, LogOut } from 'lucide-react';

interface ProfilePageProps {
  userName?: string;
  onBack: () => void;
  onLogout: () => void;
}

interface Language {
  code: string;
  name: string;
  flag: string;
}

interface LearningLanguage extends Language {
  mode: 'practice' | 'explore';
}

const AVAILABLE_LANGUAGES: Language[] = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'es', name: 'Spanish', flag: '🇪🇸' },
  { code: 'fr', name: 'French', flag: '🇫🇷' },
  { code: 'de', name: 'German', flag: '🇩🇪' },
  { code: 'it', name: 'Italian', flag: '🇮🇹' },
  { code: 'pt', name: 'Portuguese', flag: '🇵🇹' },
  { code: 'ru', name: 'Russian', flag: '🇷🇺' },
  { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
  { code: 'zh', name: 'Chinese', flag: '🇨🇳' },
  { code: 'ko', name: 'Korean', flag: '🇰🇷' },
  { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
  { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
];

export function ProfilePage({ userName = 'Maria', onBack, onLogout }: ProfilePageProps) {
  const [motherTongue, setMotherTongue] = useState<Language>(AVAILABLE_LANGUAGES[0]);
  const [searchMotherTongue, setSearchMotherTongue] = useState('');
  const [showMotherTongueDropdown, setShowMotherTongueDropdown] = useState(false);

  const [learningLanguages, setLearningLanguages] = useState<LearningLanguage[]>([
    { code: 'es', name: 'Spanish', flag: '🇪🇸', mode: 'practice' },
    { code: 'fr', name: 'French', flag: '🇫🇷', mode: 'practice' },
  ]);

  const [showAddLanguage, setShowAddLanguage] = useState(false);
  const [searchNewLanguage, setSearchNewLanguage] = useState('');
  const [showDeleteTooltip, setShowDeleteTooltip] = useState<string | null>(null);

  const filteredMotherTongueLanguages = AVAILABLE_LANGUAGES.filter((lang) =>
    lang.name.toLowerCase().includes(searchMotherTongue.toLowerCase())
  );

  const availableToAdd = AVAILABLE_LANGUAGES.filter(
    (lang) =>
      !learningLanguages.some((ll) => ll.code === lang.code) &&
      lang.code !== motherTongue.code &&
      lang.name.toLowerCase().includes(searchNewLanguage.toLowerCase())
  );

  const handleMotherTongueSelect = (lang: Language) => {
    setMotherTongue(lang);
    setShowMotherTongueDropdown(false);
    setSearchMotherTongue('');
  };

  const handleAddLanguage = (lang: Language) => {
    setLearningLanguages([...learningLanguages, { ...lang, mode: 'practice' }]);
    setShowAddLanguage(false);
    setSearchNewLanguage('');
  };

  const handleRemoveLanguage = (code: string) => {
    setLearningLanguages(learningLanguages.filter((l) => l.code !== code));
    setShowDeleteTooltip(null);
  };

  const handleModeChange = (code: string, mode: 'practice' | 'explore') => {
    setLearningLanguages(
      learningLanguages.map((l) => (l.code === code ? { ...l, mode } : l))
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto bg-white min-h-screen">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 z-10">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
          </div>
        </div>

        <div className="p-6 space-y-8">
          {/* Greeting */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
            <h2 className="text-3xl font-bold">Hello, {userName}! 👋</h2>
            <p className="text-blue-100 mt-2">Keep up the great work learning!</p>
          </div>

          {/* Mother Tongue Section */}
          <section className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900">Your Mother Tongue</h3>
            <p className="text-sm text-gray-600">
              This is the starting language in the app. All explanations and the app language will be in this language.
            </p>

            <div className="relative">
              <button
                onClick={() => setShowMotherTongueDropdown(!showMotherTongueDropdown)}
                className="w-full flex items-center gap-3 p-4 bg-white border-2 border-gray-300 rounded-xl hover:border-blue-400 transition-colors"
              >
                <span className="text-3xl">{motherTongue.flag}</span>
                <span className="font-semibold text-gray-900 flex-1 text-left">
                  {motherTongue.name}
                </span>
                <Search className="w-5 h-5 text-gray-400" />
              </button>

              {showMotherTongueDropdown && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-gray-300 rounded-xl shadow-xl z-20 max-h-80 overflow-hidden flex flex-col">
                  <div className="p-3 border-b border-gray-200">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={searchMotherTongue}
                        onChange={(e) => setSearchMotherTongue(e.target.value)}
                        placeholder="Search languages..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                        autoFocus
                      />
                    </div>
                  </div>
                  <div className="overflow-y-auto">
                    {filteredMotherTongueLanguages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => handleMotherTongueSelect(lang)}
                        className="w-full flex items-center gap-3 p-3 hover:bg-blue-50 transition-colors"
                      >
                        <span className="text-2xl">{lang.flag}</span>
                        <span className="font-medium text-gray-900">{lang.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Learning Languages Section */}
          <section className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900">What languages do you want to learn?</h3>

            <div className="space-y-4">
              {learningLanguages.map((lang) => (
                <div key={lang.code} className="bg-white border-2 border-gray-200 rounded-xl p-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{lang.flag}</span>
                    <span className="font-semibold text-gray-900 flex-1">{lang.name}</span>
                    <div className="relative">
                      <button
                        onClick={() => setShowDeleteTooltip(showDeleteTooltip === lang.code ? null : lang.code)}
                        className="p-2 hover:bg-red-50 rounded-full transition-colors group"
                      >
                        <Trash2 className="w-5 h-5 text-gray-400 group-hover:text-red-500" />
                      </button>
                      
                      {showDeleteTooltip === lang.code && (
                        <div className="absolute right-0 top-full mt-2 w-64 bg-gray-900 text-white text-sm rounded-lg p-3 shadow-xl z-10">
                          <div className="flex items-start gap-2">
                            <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                            <p>This will completely delete the language with all your progress in the stats section</p>
                          </div>
                          <button
                            onClick={() => handleRemoveLanguage(lang.code)}
                            className="w-full mt-3 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-medium transition-colors"
                          >
                            Confirm Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                      <input
                        type="radio"
                        name={`mode-${lang.code}`}
                        checked={lang.mode === 'practice'}
                        onChange={() => handleModeChange(lang.code, 'practice')}
                        className="mt-1 w-4 h-4 text-blue-600"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">💪</span>
                          <span className="font-medium text-gray-900">Practice with games</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">
                          Test your knowledge with interactive activities
                        </p>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                      <input
                        type="radio"
                        name={`mode-${lang.code}`}
                        checked={lang.mode === 'explore'}
                        onChange={() => handleModeChange(lang.code, 'explore')}
                        className="mt-1 w-4 h-4 text-blue-600"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">👀</span>
                          <span className="font-medium text-gray-900">Explore and observe</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">
                          Discover new words without direct practice
                        </p>
                      </div>
                    </label>
                  </div>
                </div>
              ))}

              {/* Add New Language */}
              {!showAddLanguage ? (
                <button
                  onClick={() => setShowAddLanguage(true)}
                  className="w-full flex items-center justify-center gap-2 p-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-colors text-gray-600 hover:text-blue-600 font-medium"
                >
                  <Plus className="w-5 h-5" />
                  Add New Language
                </button>
              ) : (
                <div className="border-2 border-blue-400 rounded-xl p-4 space-y-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={searchNewLanguage}
                      onChange={(e) => setSearchNewLanguage(e.target.value)}
                      placeholder="Search for a language..."
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                      autoFocus
                    />
                  </div>
                  
                  <div className="max-h-60 overflow-y-auto space-y-2">
                    {availableToAdd.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => handleAddLanguage(lang)}
                        className="w-full flex items-center gap-3 p-3 bg-gray-50 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <span className="text-2xl">{lang.flag}</span>
                        <span className="font-medium text-gray-900">{lang.name}</span>
                      </button>
                    ))}
                  </div>
                  
                  <button
                    onClick={() => {
                      setShowAddLanguage(false);
                      setSearchNewLanguage('');
                    }}
                    className="w-full py-2 text-gray-600 hover:text-gray-900 font-medium"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </section>
          {/* Logout */}
          <section className="pb-6">
            <button
              onClick={onLogout}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-red-200 text-red-500 hover:bg-red-50 transition-colors font-semibold"
            >
              <LogOut className="w-5 h-5" />
              Log Out
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
