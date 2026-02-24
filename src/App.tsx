import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Code, 
  Flame, 
  ChevronRight, 
  CheckCircle2, 
  Layout, 
  Terminal,
  Trophy,
  Menu,
  X,
  Search,
  Settings,
  Moon,
  Sun,
  Languages,
  Zap,
  Star,
  Award
} from 'lucide-react';
import Markdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';
import { COURSES, UI_STRINGS, CHALLENGES, LEVEL_CONFIG } from './constants';
import { Course, Lesson, UserProgress, UserSettings, Challenge } from './types';
import { cn } from './utils';

export default function App() {
  const [activeCourse, setActiveCourse] = useState<Course>(COURSES[0]);
  const [activeLesson, setActiveLesson] = useState<Lesson>(COURSES[0].lessons[0]);
  const [activeView, setActiveView] = useState<'lessons' | 'challenges'>('lessons');
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('tiko_progress');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Migration: ensure new fields exist
      if (!parsed.settings) {
        parsed.settings = { theme: 'light', language: 'en' };
      }
      if (parsed.points === undefined) parsed.points = 0;
      if (!parsed.completedChallenges) parsed.completedChallenges = [];
      return parsed;
    }
    return { 
      completedLessons: [], 
      completedChallenges: [],
      points: 0,
      streak: 0, 
      lastActivityDate: null,
      settings: { theme: 'light', language: 'en' }
    };
  });
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const t = UI_STRINGS[progress.settings.language];
  const isRTL = progress.settings.language === 'ar';

  useEffect(() => {
    localStorage.setItem('tiko_progress', JSON.stringify(progress));
    // Apply theme
    if (progress.settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    // Apply direction
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
  }, [progress, isRTL]);

  // Streak logic
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    if (progress.lastActivityDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];

      if (progress.lastActivityDate !== yesterdayStr && progress.lastActivityDate !== null) {
        setProgress(prev => ({ ...prev, streak: 0 }));
      }
    }
  }, []);

  const updateSettings = (newSettings: Partial<UserSettings>) => {
    setProgress(prev => ({
      ...prev,
      settings: { ...prev.settings, ...newSettings }
    }));
  };

  const completeLesson = (lessonId: string) => {
    const today = new Date().toISOString().split('T')[0];
    setProgress(prev => {
      const isNewCompletion = !prev.completedLessons.includes(lessonId);
      const isNewDay = prev.lastActivityDate !== today;
      
      return {
        ...prev,
        completedLessons: isNewCompletion 
          ? [...prev.completedLessons, lessonId] 
          : prev.completedLessons,
        points: isNewCompletion ? prev.points + 10 : prev.points,
        streak: isNewDay ? prev.streak + 1 : prev.streak,
        lastActivityDate: today
      };
    });
  };

  const completeChallenge = (challengeId: string, points: number) => {
    setProgress(prev => {
      if (prev.completedChallenges.includes(challengeId)) return prev;
      return {
        ...prev,
        completedChallenges: [...prev.completedChallenges, challengeId],
        points: prev.points + points,
      };
    });
  };

  const getCurrentLevel = () => {
    const config = [...LEVEL_CONFIG].reverse().find(c => progress.points >= c.minPoints);
    return config || LEVEL_CONFIG[0];
  };

  const isLessonCompleted = (lessonId: string) => progress.completedLessons.includes(lessonId);
  const isChallengeSolved = (challengeId: string) => progress.completedChallenges.includes(challengeId);

  const currentLevelInfo = getCurrentLevel();

  return (
    <div className={cn(
      "min-h-screen font-sans flex transition-colors duration-300",
      progress.settings.theme === 'dark' ? "bg-[#0A0A0A] text-[#F5F5F0]" : "bg-[#F5F5F0] text-[#141414]"
    )}>
      {/* Sidebar */}
      <AnimatePresence mode="wait">
        {isSidebarOpen && (
          <motion.aside
            initial={{ x: isRTL ? 300 : -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: isRTL ? 300 : -300, opacity: 0 }}
            className={cn(
              "w-80 border-[#141414]/10 h-screen sticky top-0 overflow-y-auto z-50 transition-colors duration-300",
              progress.settings.theme === 'dark' ? "bg-[#141414] border-r-white/5" : "bg-white border-r-[#141414]/10"
            )}
          >
            <div className="p-6 border-bottom border-[#141414]/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
                  progress.settings.theme === 'dark' ? "bg-[#F5F5F0]" : "bg-[#141414]"
                )}>
                  <Terminal className={cn("w-5 h-5", progress.settings.theme === 'dark' ? "text-[#141414]" : "text-white")} />
                </div>
                <h1 className="font-bold tracking-tighter text-xl">{t.appName}</h1>
              </div>
              <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-4 py-2">
              <div className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full mb-6 transition-colors",
                progress.settings.theme === 'dark' ? "bg-white/5" : "bg-[#F5F5F0]"
              )}>
                <Search className="w-4 h-4 opacity-40" />
                <input 
                  type="text" 
                  placeholder={t.searchPlaceholder}
                  className="bg-transparent border-none outline-none text-sm w-full"
                />
              </div>

              <div className="mb-8 space-y-1">
                <button
                  onClick={() => setActiveView('lessons')}
                  className={cn(
                    "w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2",
                    activeView === 'lessons' 
                      ? (progress.settings.theme === 'dark' ? "bg-[#F5F5F0] text-[#141414]" : "bg-[#141414] text-white")
                      : "hover:bg-black/5 dark:hover:bg-white/5"
                  )}
                >
                  <BookOpen className="w-4 h-4 opacity-60" />
                  {isRTL ? 'الدروس' : 'Lessons'}
                </button>
                <button
                  onClick={() => setActiveView('challenges')}
                  className={cn(
                    "w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2",
                    activeView === 'challenges' 
                      ? (progress.settings.theme === 'dark' ? "bg-[#F5F5F0] text-[#141414]" : "bg-[#141414] text-white")
                      : "hover:bg-black/5 dark:hover:bg-white/5"
                  )}
                >
                  <Zap className="w-4 h-4 opacity-60" />
                  {t.challenges}
                </button>
              </div>

              {activeView === 'lessons' && (
                <div className="space-y-8">
                {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
                  <div key={level}>
                    <h3 className="px-4 text-[10px] uppercase tracking-widest font-semibold opacity-40 mb-3">
                      {t[level.toLowerCase() as keyof typeof t]}
                    </h3>
                    <div className="space-y-1">
                      {COURSES.filter(c => c.level === level).map(course => (
                        <div key={course.id}>
                          <button
                            onClick={() => setActiveCourse(course)}
                            className={cn(
                              "w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-between group",
                              activeCourse.id === course.id 
                                ? (progress.settings.theme === 'dark' ? "bg-[#F5F5F0] text-[#141414]" : "bg-[#141414] text-white")
                                : "hover:bg-[#141414]/5 dark:hover:bg-white/5"
                            )}
                          >
                            <span className="flex items-center gap-2">
                              <BookOpen className="w-4 h-4 opacity-60" />
                              {course.title}
                            </span>
                            <ChevronRight className={cn(
                              "w-4 h-4 opacity-40 transition-transform", 
                              activeCourse.id === course.id && (isRTL ? "-rotate-90" : "rotate-90")
                            )} />
                          </button>
                          
                          {activeCourse.id === course.id && (
                            <motion.div 
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              className={cn(
                                "mt-1 pl-4 space-y-1",
                                isRTL ? "mr-4 border-r pr-4 border-l-0" : "ml-4 border-l pl-4 border-r-0",
                                progress.settings.theme === 'dark' ? "border-white/10" : "border-[#141414]/10"
                              )}
                            >
                              {course.lessons.map(lesson => (
                                <button
                                  key={lesson.id}
                                  onClick={() => setActiveLesson(lesson)}
                                  className={cn(
                                    "w-full text-left px-3 py-1.5 rounded-md text-xs transition-colors flex items-center gap-2",
                                    activeLesson.id === lesson.id 
                                      ? (progress.settings.theme === 'dark' ? "text-white font-semibold" : "text-[#141414] font-semibold")
                                      : "opacity-60 hover:opacity-100"
                                  )}
                                >
                                  {isLessonCompleted(lesson.id) ? (
                                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                                  ) : (
                                    <div className={cn(
                                      "w-3 h-3 rounded-full border",
                                      progress.settings.theme === 'dark' ? "border-white/20" : "border-[#141414]/20"
                                    )} />
                                  )}
                                  {lesson.title}
                                </button>
                              ))}
                            </motion.div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              )}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className={cn(
          "h-16 border-b px-8 flex items-center justify-between shrink-0 transition-colors duration-300",
          progress.settings.theme === 'dark' ? "bg-[#141414] border-white/5" : "bg-white border-[#141414]/10"
        )}>
          <div className="flex items-center gap-4">
            {!isSidebarOpen && (
              <button onClick={() => setIsSidebarOpen(true)} className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg">
                <Menu className="w-5 h-5" />
              </button>
            )}
            <div className="flex items-center gap-2 text-sm font-medium opacity-40">
              <span>{t[activeCourse.level.toLowerCase() as keyof typeof t]}</span>
              <ChevronRight className={cn("w-4 h-4", isRTL && "rotate-180")} />
              <span>{activeCourse.title}</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-4">
              <div className="flex flex-col items-end">
                <span className="text-[10px] uppercase tracking-widest font-bold opacity-40">{t.level} {currentLevelInfo.level}</span>
                <span className="text-xs font-bold">{currentLevelInfo.rank}</span>
              </div>
              <div className="flex items-center gap-2 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
                <Star className="w-4 h-4 text-emerald-500 fill-emerald-500" />
                <span className="text-sm font-bold text-emerald-500">{progress.points} {t.points}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-orange-500/10 px-3 py-1.5 rounded-full border border-orange-500/20">
              <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
              <span className="text-sm font-bold text-orange-500">{progress.streak} {t.streak}</span>
            </div>
            <button 
              onClick={() => setIsSettingsOpen(true)}
              className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors"
            >
              <Settings className="w-5 h-5 opacity-60" />
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 lg:p-12">
          <div className="max-w-3xl mx-auto">
            {activeView === 'lessons' ? (
              <motion.div
                key={activeLesson.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <div className="mb-8">
                  <h2 className="text-4xl font-bold tracking-tight mb-4">{activeLesson.title}</h2>
                  <div className={cn(
                    "h-1 w-20 rounded-full",
                    progress.settings.theme === 'dark' ? "bg-[#F5F5F0]" : "bg-[#141414]"
                  )} />
                </div>

                <div className={cn(
                  "prose max-w-none mb-12",
                  progress.settings.theme === 'dark' ? "prose-invert" : "prose-slate"
                )}>
                  <div className="text-lg leading-relaxed opacity-80 space-y-6">
                    <Markdown>{activeLesson.content}</Markdown>
                  </div>
                </div>

                {activeLesson.codeSnippet && (
                  <div className="mb-12">
                    <div className={cn(
                      "rounded-2xl overflow-hidden shadow-2xl",
                      progress.settings.theme === 'dark' ? "bg-white/5" : "bg-[#141414]"
                    )}>
                      <div className={cn(
                        "px-4 py-2 border-b flex items-center justify-between",
                        progress.settings.theme === 'dark' ? "bg-white/5 border-white/10" : "bg-[#141414] border-white/10"
                      )}>
                        <div className="flex gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
                          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/40" />
                          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/40" />
                        </div>
                        <span className="text-[10px] text-white/40 font-mono uppercase tracking-widest">{t.python}</span>
                      </div>
                      <div className="p-6 overflow-x-auto">
                        <pre className="font-mono text-sm text-emerald-400">
                          <code>{activeLesson.codeSnippet}</code>
                        </pre>
                      </div>
                    </div>
                    <p className="mt-3 text-xs opacity-40 font-medium italic text-center">
                      {t.runLocal}
                    </p>
                  </div>
                )}

                <div className={cn(
                  "flex items-center justify-between pt-8 border-t",
                  progress.settings.theme === 'dark' ? "border-white/10" : "border-[#141414]/10"
                )}>
                  <button 
                    className="px-6 py-3 rounded-xl border border-[#141414]/10 dark:border-white/10 font-medium text-sm hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                  >
                    {t.previous}
                  </button>
                  <button 
                    onClick={() => completeLesson(activeLesson.id)}
                    className={cn(
                      "px-8 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2",
                      isLessonCompleted(activeLesson.id) 
                        ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20" 
                        : (progress.settings.theme === 'dark' ? "bg-[#F5F5F0] text-[#141414]" : "bg-[#141414] text-white hover:scale-105 active:scale-95")
                    )}
                  >
                    {isLessonCompleted(activeLesson.id) ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        {t.completed}
                      </>
                    ) : (
                      t.markComplete
                    )}
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="space-y-8"
              >
                <div className="mb-8">
                  <h2 className="text-4xl font-bold tracking-tight mb-4">{t.challenges}</h2>
                  <p className="opacity-60">{isRTL ? 'اختبر مهاراتك في البرمجة مع هذه التحديات.' : 'Test your coding skills with these challenges.'}</p>
                </div>

                <div className="grid gap-6">
                  {CHALLENGES.map(challenge => (
                    <div 
                      key={challenge.id}
                      className={cn(
                        "p-6 rounded-3xl border transition-all",
                        progress.settings.theme === 'dark' ? "bg-white/5 border-white/10" : "bg-white border-[#141414]/10 shadow-sm"
                      )}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className={cn(
                              "text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-full",
                              challenge.difficulty === 'Beginner' ? "bg-emerald-500/10 text-emerald-500" :
                              challenge.difficulty === 'Intermediate' ? "bg-orange-500/10 text-orange-500" :
                              "bg-red-500/10 text-red-500"
                            )}>
                              {t[challenge.difficulty.toLowerCase() as keyof typeof t]}
                            </span>
                            {isChallengeSolved(challenge.id) && (
                              <span className="flex items-center gap-1 text-[10px] uppercase tracking-widest font-bold text-emerald-500">
                                <CheckCircle2 className="w-3 h-3" />
                                {t.solved}
                              </span>
                            )}
                          </div>
                          <h3 className="text-xl font-bold">{challenge.title}</h3>
                        </div>
                        <div className="flex items-center gap-1 text-emerald-500 font-bold">
                          <Star className="w-4 h-4 fill-emerald-500" />
                          <span>+{challenge.points}</span>
                        </div>
                      </div>
                      
                      <p className="text-sm opacity-60 mb-6 leading-relaxed">{challenge.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-xs opacity-40 font-medium">
                          <div className="flex items-center gap-1">
                            <Code className="w-3 h-3" />
                            <span>{challenge.testCase}</span>
                          </div>
                        </div>
                        <button
                          onClick={() => completeChallenge(challenge.id, challenge.points)}
                          disabled={isChallengeSolved(challenge.id)}
                          className={cn(
                            "px-6 py-2 rounded-xl text-sm font-bold transition-all",
                            isChallengeSolved(challenge.id)
                              ? "bg-emerald-500/10 text-emerald-500 cursor-default"
                              : (progress.settings.theme === 'dark' ? "bg-[#F5F5F0] text-[#141414]" : "bg-[#141414] text-white hover:scale-105")
                          )}
                        >
                          {isChallengeSolved(challenge.id) ? t.solved : t.solve}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </main>

      {/* Settings Modal */}
      <AnimatePresence>
        {isSettingsOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSettingsOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className={cn(
                "relative w-full max-w-md rounded-3xl shadow-2xl p-8 transition-colors duration-300",
                progress.settings.theme === 'dark' ? "bg-[#141414] text-white" : "bg-white text-[#141414]"
              )}
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold">{t.settings}</h2>
                <button 
                  onClick={() => setIsSettingsOpen(false)}
                  className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-8">
                {/* Theme Toggle */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 opacity-60">
                    <Sun className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">{t.theme}</span>
                  </div>
                  <div className="flex p-1 bg-black/5 dark:bg-white/5 rounded-2xl">
                    <button
                      onClick={() => updateSettings({ theme: 'light' })}
                      className={cn(
                        "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all",
                        progress.settings.theme === 'light' ? "bg-white shadow-lg text-[#141414]" : "opacity-40"
                      )}
                    >
                      <Sun className="w-4 h-4" />
                      {t.light}
                    </button>
                    <button
                      onClick={() => updateSettings({ theme: 'dark' })}
                      className={cn(
                        "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all",
                        progress.settings.theme === 'dark' ? "bg-[#141414] shadow-lg text-white" : "opacity-40"
                      )}
                    >
                      <Moon className="w-4 h-4" />
                      {t.dark}
                    </button>
                  </div>
                </div>

                {/* Language Selection */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 opacity-60">
                    <Languages className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">{t.language}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => updateSettings({ language: 'en' })}
                      className={cn(
                        "flex flex-col items-center justify-center gap-2 py-4 rounded-2xl border-2 transition-all",
                        progress.settings.language === 'en' 
                          ? "border-[#141414] dark:border-white bg-black/5 dark:bg-white/5" 
                          : "border-transparent bg-black/5 dark:bg-white/5 opacity-40"
                      )}
                    >
                      <span className="text-lg font-bold">EN</span>
                      <span className="text-xs">{t.english}</span>
                    </button>
                    <button
                      onClick={() => updateSettings({ language: 'ar' })}
                      className={cn(
                        "flex flex-col items-center justify-center gap-2 py-4 rounded-2xl border-2 transition-all",
                        progress.settings.language === 'ar' 
                          ? "border-[#141414] dark:border-white bg-black/5 dark:bg-white/5" 
                          : "border-transparent bg-black/5 dark:bg-white/5 opacity-40"
                      )}
                    >
                      <span className="text-lg font-bold">AR</span>
                      <span className="text-xs">{t.arabic}</span>
                    </button>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsSettingsOpen(false)}
                className={cn(
                  "w-full mt-10 py-4 rounded-2xl font-bold transition-all",
                  progress.settings.theme === 'dark' ? "bg-[#F5F5F0] text-[#141414]" : "bg-[#141414] text-white"
                )}
              >
                {t.close}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
