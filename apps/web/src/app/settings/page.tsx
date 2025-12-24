'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { useMockUser } from '@/hooks/useMockUser';
import { useWallet } from '@/hooks/useWallet';

type Language = 'en' | 'ar';
type Theme = 'light' | 'dark' | 'auto';

export default function SettingsPage() {
  const router = useRouter();
  const { playSound, toggleMute } = useSoundEffects();
  const { user, logout } = useMockUser();
  const { coins, getRecentTransactions } = useWallet();
  
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [language, setLanguage] = useState<Language>('en');
  const [theme, setTheme] = useState<Theme>('auto');
  const [notifications, setNotifications] = useState(true);
  const [showConfirmReset, setShowConfirmReset] = useState(false);

  // Load settings from localStorage on mount
  useEffect(() => {
    const savedSound = localStorage.getItem('soundEnabled');
    const savedLang = localStorage.getItem('language') as Language;
    const savedTheme = localStorage.getItem('theme') as Theme;
    const savedNotif = localStorage.getItem('notifications');

    if (savedSound !== null) setSoundEnabled(savedSound === 'true');
    if (savedLang) setLanguage(savedLang);
    if (savedTheme) setTheme(savedTheme);
    if (savedNotif !== null) setNotifications(savedNotif === 'true');
  }, []);

  const handleSoundToggle = () => {
    const newState = !soundEnabled;
    setSoundEnabled(newState);
    localStorage.setItem('soundEnabled', String(newState));
    toggleMute();
    if (newState) {
      playSound('click');
    }
  };

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
    playSound('click');
  };

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    playSound('click');
  };

  const handleNotificationsToggle = () => {
    const newState = !notifications;
    setNotifications(newState);
    localStorage.setItem('notifications', String(newState));
    playSound('click');
  };

  const handleResetData = () => {
    // Clear all localStorage data
    localStorage.clear();
    playSound('achievement');
    setShowConfirmReset(false);
    // Reload page to reset state
    window.location.reload();
  };

  const handleLogout = () => {
    playSound('click');
    logout();
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <button
            onClick={() => {
              playSound('click');
              router.push('/arena');
            }}
            className="mb-6 text-white/70 hover:text-white transition-colors flex items-center gap-2 mx-auto"
          >
            ← Back to Arena
          </button>

          <div className="text-6xl sm:text-7xl mb-4">⚙️</div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-2">
            Settings
          </h1>
          <p className="text-xl text-white/80" dir="rtl">الإعدادات</p>
        </div>

        <div className="space-y-4">
          {/* Account Info */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border-2 border-white/20">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span>👤</span>
              <span>Account • الحساب</span>
            </h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between bg-white/5 p-4 rounded-xl">
                <div>
                  <div className="text-white font-bold">{user?.name || 'Guest'}</div>
                  <div className="text-white/60 text-sm">{user?.email || 'guest@smartclass.ae'}</div>
                </div>
                <div className="text-3xl">{user?.avatar || '😊'}</div>
              </div>
              <div className="flex items-center justify-between bg-white/5 p-4 rounded-xl">
                <div>
                  <div className="text-white font-bold">Coin Balance • رصيد العملات</div>
                  <div className="text-white/60 text-sm">Your total coins</div>
                </div>
                <div className="text-2xl font-bold text-yellow-400">{coins.toLocaleString('en-US')}</div>
              </div>
            </div>
          </div>

          {/* Audio Settings */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border-2 border-white/20">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span>🔊</span>
              <span>Audio • الصوت</span>
            </h2>
            <div className="flex items-center justify-between bg-white/5 p-4 rounded-xl">
              <div>
                <div className="text-white font-bold">Sound Effects</div>
                <div className="text-white/60 text-sm" dir="rtl">المؤثرات الصوتية</div>
              </div>
              <button
                onClick={handleSoundToggle}
                className={`relative w-16 h-8 rounded-full transition-colors ${
                  soundEnabled ? 'bg-green-500' : 'bg-gray-500'
                }`}
              >
                <div
                  className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                    soundEnabled ? 'translate-x-8' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Language Settings */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border-2 border-white/20">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span>🌐</span>
              <span>Language • اللغة</span>
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleLanguageChange('en')}
                className={`p-4 rounded-xl font-bold transition-all ${
                  language === 'en'
                    ? 'bg-blue-500 text-white scale-105'
                    : 'bg-white/5 text-white/70 hover:bg-white/10'
                }`}
              >
                <div className="text-3xl mb-2">🇬🇧</div>
                <div>English</div>
              </button>
              <button
                onClick={() => handleLanguageChange('ar')}
                className={`p-4 rounded-xl font-bold transition-all ${
                  language === 'ar'
                    ? 'bg-blue-500 text-white scale-105'
                    : 'bg-white/5 text-white/70 hover:bg-white/10'
                }`}
              >
                <div className="text-3xl mb-2">🇦🇪</div>
                <div>العربية</div>
              </button>
            </div>
          </div>

          {/* Theme Settings */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border-2 border-white/20">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span>🎨</span>
              <span>Theme • المظهر</span>
            </h2>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => handleThemeChange('light')}
                className={`p-4 rounded-xl font-bold transition-all ${
                  theme === 'light'
                    ? 'bg-yellow-500 text-gray-900 scale-105'
                    : 'bg-white/5 text-white/70 hover:bg-white/10'
                }`}
              >
                <div className="text-3xl mb-2">☀️</div>
                <div className="text-sm">Light</div>
              </button>
              <button
                onClick={() => handleThemeChange('dark')}
                className={`p-4 rounded-xl font-bold transition-all ${
                  theme === 'dark'
                    ? 'bg-indigo-600 text-white scale-105'
                    : 'bg-white/5 text-white/70 hover:bg-white/10'
                }`}
              >
                <div className="text-3xl mb-2">🌙</div>
                <div className="text-sm">Dark</div>
              </button>
              <button
                onClick={() => handleThemeChange('auto')}
                className={`p-4 rounded-xl font-bold transition-all ${
                  theme === 'auto'
                    ? 'bg-purple-600 text-white scale-105'
                    : 'bg-white/5 text-white/70 hover:bg-white/10'
                }`}
              >
                <div className="text-3xl mb-2">🌓</div>
                <div className="text-sm">Auto</div>
              </button>
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border-2 border-white/20">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span>🔔</span>
              <span>Notifications • الإشعارات</span>
            </h2>
            <div className="flex items-center justify-between bg-white/5 p-4 rounded-xl">
              <div>
                <div className="text-white font-bold">Push Notifications</div>
                <div className="text-white/60 text-sm" dir="rtl">إشعارات الدفع</div>
              </div>
              <button
                onClick={handleNotificationsToggle}
                className={`relative w-16 h-8 rounded-full transition-colors ${
                  notifications ? 'bg-green-500' : 'bg-gray-500'
                }`}
              >
                <div
                  className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                    notifications ? 'translate-x-8' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="bg-red-900/20 backdrop-blur-lg rounded-2xl p-6 border-2 border-red-500/50">
            <h2 className="text-2xl font-bold text-red-400 mb-4 flex items-center gap-2">
              <span>⚠️</span>
              <span>Danger Zone • منطقة الخطر</span>
            </h2>
            <div className="space-y-3">
              <button
                onClick={handleLogout}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-xl transition-all"
              >
                <span className="mr-2">🚪</span>
                Logout • تسجيل الخروج
              </button>
              
              {!showConfirmReset ? (
                <button
                  onClick={() => {
                    playSound('click');
                    setShowConfirmReset(true);
                  }}
                  className="w-full bg-red-800 hover:bg-red-900 text-white font-bold py-3 px-6 rounded-xl transition-all"
                >
                  <span className="mr-2">🗑️</span>
                  Reset All Data • إعادة تعيين البيانات
                </button>
              ) : (
                <div className="bg-red-950/50 p-4 rounded-xl border-2 border-red-500">
                  <p className="text-white text-center mb-3 font-bold">
                    ⚠️ Are you sure? This will delete all your progress!
                  </p>
                  <p className="text-white/70 text-center mb-4 text-sm" dir="rtl">
                    هل أنت متأكد؟ سيؤدي هذا إلى حذف جميع تقدمك!
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        playSound('click');
                        setShowConfirmReset(false);
                      }}
                      className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleResetData}
                      className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-all"
                    >
                      Yes, Reset
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* App Info */}
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border-2 border-white/10 text-center">
            <div className="text-4xl mb-3">📱</div>
            <h3 className="text-xl font-bold text-white mb-2">SmartClass UAE</h3>
            <p className="text-white/60 text-sm mb-2">Version 1.0.0</p>
            <p className="text-white/50 text-xs">
              Made with ❤️ in the UAE
            </p>
            <p className="text-white/50 text-xs mt-1" dir="rtl">
              صنع بحب في الإمارات
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
