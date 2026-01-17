import { useState } from 'react';
import { Search, Plus, Trash2, Info } from 'lucide-react';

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

interface RegistrationFormProps {
  onSwitchToLogin: () => void;
}

export function RegistrationForm({ onSwitchToLogin }: RegistrationFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    email: '',
    password: '',
    birthDay: '',
    birthMonth: '',
    birthYear: '',
  });

  const [motherTongue, setMotherTongue] = useState<Language | null>(null);
  const [searchMotherTongue, setSearchMotherTongue] = useState('');
  const [showMotherTongueDropdown, setShowMotherTongueDropdown] = useState(false);

  const [learningLanguages, setLearningLanguages] = useState<LearningLanguage[]>([]);
  const [showAddLanguage, setShowAddLanguage] = useState(false);
  const [searchNewLanguage, setSearchNewLanguage] = useState('');
  const [showDeleteTooltip, setShowDeleteTooltip] = useState<string | null>(null);

  const filteredMotherTongueLanguages = AVAILABLE_LANGUAGES.filter((lang) =>
    lang.name.toLowerCase().includes(searchMotherTongue.toLowerCase())
  );

  const availableToAdd = AVAILABLE_LANGUAGES.filter(
    (lang) =>
      !learningLanguages.some((ll) => ll.code === lang.code) &&
      lang.code !== motherTongue?.code &&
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle registration
    console.log('Registration:', { formData, motherTongue, learningLanguages });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Your Account</h1>
          <p className="text-gray-600">Start your language learning journey today</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name and Surname */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Surname</label>
              <input
                type="text"
                value={formData.surname}
                onChange={(e) => setFormData({ ...formData, surname: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          {/* Date of Birth */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
            <div className="grid grid-cols-3 gap-3">
              <input
                type="number"
                placeholder="Day"
                value={formData.birthDay}
                onChange={(e) => setFormData({ ...formData, birthDay: e.target.value })}
                min="1"
                max="31"
                className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
                required
              />
              <input
                type="number"
                placeholder="Month"
                value={formData.birthMonth}
                onChange={(e) => setFormData({ ...formData, birthMonth: e.target.value })}
                min="1"
                max="12"
                className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
                required
              />
              <input
                type="number"
                placeholder="Year"
                value={formData.birthYear}
                onChange={(e) => setFormData({ ...formData, birthYear: e.target.value })}
                min="1900"
                max="2024"
                className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
                required
              />
            </div>
          </div>

          {/* Mother Tongue */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Mother Tongue</label>
            <p className="text-xs text-gray-600">
              This is the starting language in the app. All explanations and the app language will be in this language.
            </p>

            <div className="relative">
              <button
                type="button"
                onClick={() => setShowMotherTongueDropdown(!showMotherTongueDropdown)}
                className="w-full flex items-center gap-3 p-4 bg-white border-2 border-gray-300 rounded-xl hover:border-blue-400 transition-colors"
              >
                {motherTongue ? (
                  <>
                    <span className="text-2xl">{motherTongue.flag}</span>
                    <span className="font-semibold text-gray-900 flex-1 text-left">
                      {motherTongue.name}
                    </span>
                  </>
                ) : (
                  <span className="text-gray-400 flex-1 text-left">Select your mother tongue</span>
                )}
                <Search className="w-5 h-5 text-gray-400" />
              </button>

              {showMotherTongueDropdown && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-gray-300 rounded-xl shadow-xl z-20 max-h-60 overflow-hidden flex flex-col">
                  <div className="p-3 border-b border-gray-200">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={searchMotherTongue}
                        onChange={(e) => setSearchMotherTongue(e.target.value)}
                        placeholder="Search languages..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>
                  <div className="overflow-y-auto">
                    {filteredMotherTongueLanguages.map((lang) => (
                      <button
                        key={lang.code}
                        type="button"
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
          </div>

          {/* Learning Languages */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              What languages do you want to learn?
            </label>

            <div className="space-y-3">
              {learningLanguages.map((lang) => (
                <div key={lang.code} className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{lang.flag}</span>
                    <span className="font-semibold text-gray-900 flex-1">{lang.name}</span>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setShowDeleteTooltip(showDeleteTooltip === lang.code ? null : lang.code)}
                        className="p-2 hover:bg-red-50 rounded-full transition-colors group"
                      >
                        <Trash2 className="w-4 h-4 text-gray-400 group-hover:text-red-500" />
                      </button>
                      
                      {showDeleteTooltip === lang.code && (
                        <div className="absolute right-0 top-full mt-2 w-56 bg-gray-900 text-white text-xs rounded-lg p-3 shadow-xl z-10">
                          <button
                            type="button"
                            onClick={() => handleRemoveLanguage(lang.code)}
                            className="w-full mt-2 bg-red-500 hover:bg-red-600 text-white py-1.5 rounded-lg font-medium transition-colors text-xs"
                          >
                            Remove Language
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-start gap-2 p-2 bg-white rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                      <input
                        type="radio"
                        name={`mode-${lang.code}`}
                        checked={lang.mode === 'practice'}
                        onChange={() => handleModeChange(lang.code, 'practice')}
                        className="mt-1 w-4 h-4 text-blue-600"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-1.5">
                          <span>💪</span>
                          <span className="font-medium text-gray-900 text-sm">Practice with games</span>
                        </div>
                        <p className="text-xs text-gray-600 mt-0.5">
                          Test your knowledge with interactive activities
                        </p>
                      </div>
                    </label>

                    <label className="flex items-start gap-2 p-2 bg-white rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                      <input
                        type="radio"
                        name={`mode-${lang.code}`}
                        checked={lang.mode === 'explore'}
                        onChange={() => handleModeChange(lang.code, 'explore')}
                        className="mt-1 w-4 h-4 text-blue-600"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-1.5">
                          <span>👀</span>
                          <span className="font-medium text-gray-900 text-sm">Explore and observe</span>
                        </div>
                        <p className="text-xs text-gray-600 mt-0.5">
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
                  type="button"
                  onClick={() => setShowAddLanguage(true)}
                  className="w-full flex items-center justify-center gap-2 p-3 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-colors text-gray-600 hover:text-blue-600 font-medium text-sm"
                >
                  <Plus className="w-4 h-4" />
                  Add Language to Learn
                </button>
              ) : (
                <div className="border-2 border-blue-400 rounded-xl p-3 space-y-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={searchNewLanguage}
                      onChange={(e) => setSearchNewLanguage(e.target.value)}
                      placeholder="Search for a language..."
                      className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-sm"
                    />
                  </div>
                  
                  <div className="max-h-40 overflow-y-auto space-y-1">
                    {availableToAdd.map((lang) => (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => handleAddLanguage(lang)}
                        className="w-full flex items-center gap-2 p-2 bg-gray-50 hover:bg-blue-50 rounded-lg transition-colors text-sm"
                      >
                        <span className="text-xl">{lang.flag}</span>
                        <span className="font-medium text-gray-900">{lang.name}</span>
                      </button>
                    ))}
                  </div>
                  
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddLanguage(false);
                      setSearchNewLanguage('');
                    }}
                    className="w-full py-1.5 text-gray-600 hover:text-gray-900 font-medium text-sm"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            Create Account
          </button>

          {/* Social Registration */}
          <div className="space-y-3">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">Or register with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </button>
              <button
                type="button"
                className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium"
              >
                <svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Facebook
              </button>
            </div>
          </div>

          {/* Switch to Login */}
          <div className="text-center">
            <button
              type="button"
              onClick={onSwitchToLogin}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Already have an account? Log in
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
