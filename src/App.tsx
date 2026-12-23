import React, { useEffect, useMemo, useState } from 'react';
import {
  AudioLines,
  Award,
  BookOpen,
  Compass,
  Flame,
  Heart,
  Play,
  RotateCcw,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ALL_LESSONS, ASSETS, Lesson, UNITS } from './data/curriculum';
import { FlashcardsView } from './components/FlashcardsView';
import { LearningPath } from './components/LearningPath';
import { LessonPlayer } from './components/LessonPlayer';
import { SafeImage } from './components/SafeImage';
import { StickersView } from './components/StickersView';
import { VoiceSettingsModal } from './components/VoiceSettingsModal';
import { audioEngine } from './utils/audio';

type NavTab = 'learn' | 'flashcards' | 'stickers';

interface PlayerProgress {
  completedLessonIds: string[];
  perfectLessonIds: string[];
  unlockedUnitIds: string[];
  xp: number;
  dailyXp: number;
  streak: number;
  lastPlayedDate: string | null;
  hearts: number;
  muted: boolean;
  voiceURI: string | null;
}

const STORAGE_KEY = 'lingokid_progress_v1';
const MAX_HEARTS = 5;
const DAILY_GOAL_XP = 50;

const getTodayKey = (): string => new Date().toISOString().slice(0, 10);

const DEFAULT_PROGRESS: PlayerProgress = {
  completedLessonIds: [],
  perfectLessonIds: [],
  unlockedUnitIds: ['unit-1'],
  xp: 0,
  dailyXp: 0,
  streak: 1,
  lastPlayedDate: null,
  hearts: MAX_HEARTS,
  muted: false,
  voiceURI: null,
};

function loadProgress(): PlayerProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    const today = getTodayKey();
    const isSameDay = parsed.lastPlayedDate === today;

    return {
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds
        : [],
      perfectLessonIds: Array.isArray(parsed.perfectLessonIds)
        ? parsed.perfectLessonIds
        : [],
      unlockedUnitIds: Array.isArray(parsed.unlockedUnitIds)
        ? parsed.unlockedUnitIds
        : ['unit-1'],
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      dailyXp: isSameDay && typeof parsed.dailyXp === 'number' ? parsed.dailyXp : 0,
      streak: typeof parsed.streak === 'number' ? parsed.streak : 1,
      lastPlayedDate: parsed.lastPlayedDate ?? null,
      hearts: typeof parsed.hearts === 'number' ? parsed.hearts : MAX_HEARTS,
      muted: Boolean(parsed.muted),
      voiceURI: typeof parsed.voiceURI === 'string' ? parsed.voiceURI : null,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [progress, setProgress] = useState<PlayerProgress>(() => loadProgress());
  const [activeTab, setActiveTab] = useState<NavTab>('learn');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);

  // Sync mute & voice preferences and persist to localStorage
  useEffect(() => {
    audioEngine.setMuted(progress.muted);
    audioEngine.setPreferredVoiceURI(progress.voiceURI);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  // Compute earned stickers dynamically from progress
  const earnedStickerIds = useMemo(() => {
    const earned: string[] = [];
    if (progress.completedLessonIds.length >= 1) earned.push('first-lesson');
    if (progress.perfectLessonIds.length >= 1) earned.push('perfect-score');

    const unitDone = (unitId: string) => {
      const unit = UNITS.find((u) => u.id === unitId);
      return Boolean(
        unit &&
          unit.lessons.length > 0 &&
          unit.lessons.every((l) => progress.completedLessonIds.includes(l.id))
      );
    };

    if (unitDone('unit-1')) earned.push('animal-friend');
    if (unitDone('unit-2')) earned.push('rainbow-artist');
    if (unitDone('unit-3')) earned.push('super-chef');
    if (unitDone('unit-5')) earned.push('style-star');
    if (unitDone('unit-6')) earned.push('school-champ');
    if (unitDone('unit-7')) earned.push('nature-explorer');
    if (unitDone('unit-9')) earned.push('shape-master');
    if (unitDone('unit-10')) earned.push('safari-guide');
    if (unitDone('unit-11')) earned.push('world-traveler');
    if (unitDone('unit-12')) earned.push('super-speaker');
    if (progress.xp >= 100) earned.push('xp-100');
    if (UNITS.every((u) => unitDone(u.id))) earned.push('lingo-champion');
    return earned;
  }, [progress]);

  const nextRecommendedLesson = useMemo(() => {
    return (
      ALL_LESSONS.find((l) => !progress.completedLessonIds.includes(l.id)) ??
      ALL_LESSONS[0]
    );
  }, [progress.completedLessonIds]);

  const handleStartLesson = (lesson: Lesson) => {
    setProgress((prev) => ({
      ...prev,
      hearts: prev.hearts <= 0 ? MAX_HEARTS : prev.hearts,
    }));
    setActiveLesson(lesson);
  };

  const handleLoseHeart = () => {
    setProgress((prev) => ({
      ...prev,
      hearts: Math.max(0, prev.hearts - 1),
    }));
  };

  const handleRefillHearts = () => {
    setProgress((prev) => ({
      ...prev,
      hearts: MAX_HEARTS,
    }));
  };

  const handleCompleteLesson = (result: {
    xpEarned: number;
    perfect: boolean;
    accuracy: number;
  }) => {
    if (!activeLesson) return;
    const today = getTodayKey();

    setProgress((prev) => {
      const completedLessonIds = prev.completedLessonIds.includes(activeLesson.id)
        ? prev.completedLessonIds
        : [...prev.completedLessonIds, activeLesson.id];

      const perfectLessonIds =
        result.perfect && !prev.perfectLessonIds.includes(activeLesson.id)
          ? [...prev.perfectLessonIds, activeLesson.id]
          : prev.perfectLessonIds;

      const isNewDay = prev.lastPlayedDate !== null && prev.lastPlayedDate !== today;
      const nextStreak = prev.lastPlayedDate === null ? 1 : isNewDay ? prev.streak + 1 : prev.streak;

      return {
        ...prev,
        completedLessonIds,
        perfectLessonIds,
        xp: prev.xp + result.xpEarned,
        dailyXp: (prev.lastPlayedDate === today ? prev.dailyXp : 0) + result.xpEarned,
        streak: nextStreak,
        lastPlayedDate: today,
      };
    });
  };

  const handleUnlockUnit = (unitId: string) => {
    setProgress((prev) => ({
      ...prev,
      unlockedUnitIds: prev.unlockedUnitIds.includes(unitId)
        ? prev.unlockedUnitIds
        : [...prev.unlockedUnitIds, unitId],
    }));
  };

  const handleResetProgress = () => {
    setProgress({
      ...DEFAULT_PROGRESS,
      muted: progress.muted,
      voiceURI: progress.voiceURI,
    });
    setResetConfirmOpen(false);
    audioEngine.playClick();
  };

  // Focused Lesson Mode (Full-Screen Game Stage)
  if (activeLesson) {
    return (
      <LessonPlayer
        lesson={activeLesson}
        hearts={progress.hearts}
        maxHearts={MAX_HEARTS}
        onLoseHeart={handleLoseHeart}
        onRefillHearts={handleRefillHearts}
        onComplete={handleCompleteLesson}
        onExit={() => setActiveLesson(null)}
      />
    );
  }

  const dailyGoalPercent = Math.min(
    100,
    Math.round((progress.dailyXp / DAILY_GOAL_XP) * 100)
  );

  const pikoMessage =
    progress.completedLessonIds.length === 0
      ? 'שלום! אני פיקו. בואו נתחיל את השיעור הראשון ונלמד מילים חדשות באנגלית!'
      : progress.dailyXp >= DAILY_GOAL_XP
      ? 'וואו! השגתם את היעד היומי שלכם! אתם אלופי האנגלית!'
      : `נהדר! השלמתם כבר ${progress.completedLessonIds.length} שיעורים. מוכנים לשלב הבא?`;

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-slate-900 flex flex-col lg:flex-row">
      {/* Mobile Compact Header (under 15% viewport height cap) */}
      <header className="lg:hidden sticky top-0 z-30 bg-white border-b border-slate-200 px-4 h-14 flex items-center justify-between gap-4">
        <span className="text-xl font-extrabold text-emerald-600 tracking-tight whitespace-nowrap shrink-0">
          לינגו-קיד
        </span>

        <div className="flex items-center gap-3 text-sm font-extrabold tabular-nums">
          <span className="flex items-center gap-1 text-amber-600" aria-label={`${progress.xp} נקודות ניסיון`}>
            <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
            {progress.xp}
          </span>
          <span className="flex items-center gap-1 text-orange-600" aria-label={`רצף של ${progress.streak} ימים`}>
            <Flame className="w-4 h-4 fill-orange-400 text-orange-500" />
            {progress.streak}
          </span>
          <span className="flex items-center gap-1 text-rose-600" aria-label={`${progress.hearts} לבבות`}>
            <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
            {progress.hearts}
          </span>
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setVoiceModalOpen(true);
            }}
            aria-label="בחירת קול הדיבור"
            title="בחירת קול הדיבור"
            className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0"
          >
            <AudioLines className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setProgress((p) => ({ ...p, muted: !p.muted }))}
            aria-label={progress.muted ? 'הפעלת צלילים' : 'השתקת צלילים'}
            className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 shrink-0"
          >
            {progress.muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Desktop Right Navigation Rail (RTL start side) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-white border-l border-slate-200 p-5 sticky top-0 h-screen">
        <div className="px-3 py-2 mb-6">
          <span className="text-2xl font-extrabold text-emerald-600 tracking-tight whitespace-nowrap">
            לינגו-קיד
          </span>
        </div>

        <nav className="space-y-2 flex-1" aria-label="ניווט ראשי">
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setActiveTab('learn');
            }}
            className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl font-bold text-base transition-colors whitespace-nowrap ${
              activeTab === 'learn'
                ? 'bg-emerald-50 text-emerald-700 border-2 border-emerald-200'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 border-2 border-transparent'
            }`}
          >
            <Compass className="w-5 h-5 shrink-0" />
            <span>מסלול הלמידה</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setActiveTab('flashcards');
            }}
            className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl font-bold text-base transition-colors whitespace-nowrap ${
              activeTab === 'flashcards'
                ? 'bg-sky-50 text-sky-700 border-2 border-sky-200'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 border-2 border-transparent'
            }`}
          >
            <BookOpen className="w-5 h-5 shrink-0" />
            <span>כרטיסיות מילים</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setActiveTab('stickers');
            }}
            className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl font-bold text-base transition-colors whitespace-nowrap ${
              activeTab === 'stickers'
                ? 'bg-amber-50 text-amber-700 border-2 border-amber-200'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 border-2 border-transparent'
            }`}
          >
            <Award className="w-5 h-5 shrink-0" />
            <span>המדבקות שלי</span>
          </button>
        </nav>

        {/* Bottom Audio & Reset Controls */}
        <div className="pt-4 border-t border-slate-200 space-y-2">
          <button
            type="button"
            onClick={() => setProgress((p) => ({ ...p, muted: !p.muted }))}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            {progress.muted ? (
              <>
                <VolumeX className="w-5 h-5 text-slate-400 shrink-0" />
                <span>צלילים מושתקים</span>
              </>
            ) : (
              <>
                <Volume2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>צלילים והגייה פעילים</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setVoiceModalOpen(true);
            }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            <AudioLines className="w-5 h-5 text-sky-600 shrink-0" />
            <span>בחירת קול דיבור</span>
          </button>

          {!resetConfirmOpen ? (
            <button
              type="button"
              onClick={() => setResetConfirmOpen(true)}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>איפוס התקדמות</span>
            </button>
          ) : (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 space-y-2">
              <div className="text-xs font-bold text-rose-800">לאפס את כל ההתקדמות?</div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleResetProgress}
                  className="flex-1 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700"
                >
                  כן, אפס
                </button>
                <button
                  type="button"
                  onClick={() => setResetConfirmOpen(false)}
                  className="flex-1 py-1.5 rounded-lg bg-white text-slate-700 text-xs font-semibold border border-slate-200"
                >
                  ביטול
                </button>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content + Left Companion Column */}
      <div className="flex-1 flex flex-col xl:flex-row justify-center gap-8 px-4 sm:px-8 py-6 lg:py-8 pb-24 lg:pb-10 max-w-[1200px] mx-auto w-full">
        {/* Central Learning / Flashcards / Stickers Stage */}
        <main className="flex-1 max-w-2xl w-full mx-auto">
          {activeTab === 'learn' && (
            <LearningPath
              completedLessonIds={progress.completedLessonIds}
              perfectLessonIds={progress.perfectLessonIds}
              unlockedUnitIds={progress.unlockedUnitIds}
              onStartLesson={handleStartLesson}
              onUnlockUnit={handleUnlockUnit}
            />
          )}

          {activeTab === 'flashcards' && <FlashcardsView />}

          {activeTab === 'stickers' && (
            <StickersView
              earnedStickerIds={earnedStickerIds}
              xp={progress.xp}
              completedLessonsCount={progress.completedLessonIds.length}
              totalLessonsCount={ALL_LESSONS.length}
            />
          )}
        </main>

        {/* Left Companion Column (RTL end side) — Piko Mascot, HUD & Daily Goal */}
        <aside className="w-full xl:w-80 xl:shrink-0 space-y-6">
          {/* Clean Unboxed Game HUD Metrics Strip (Desktop) */}
          <div className="hidden lg:flex items-center justify-between px-4 py-3.5 rounded-2xl bg-white border-2 border-slate-200 tabular-nums">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
              <div>
                <div className="text-base font-extrabold text-slate-900 leading-none">
                  {progress.xp}
                </div>
                <div className="text-[11px] font-medium text-slate-500 mt-0.5">נקודות XP</div>
              </div>
            </div>

            <div className="h-7 w-px bg-slate-200" aria-hidden="true" />

            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 fill-orange-400 text-orange-500" />
              <div>
                <div className="text-base font-extrabold text-slate-900 leading-none">
                  {progress.streak}
                </div>
                <div className="text-[11px] font-medium text-slate-500 mt-0.5">ימי רצף</div>
              </div>
            </div>

            <div className="h-7 w-px bg-slate-200" aria-hidden="true" />

            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
              <div>
                <div className="text-base font-extrabold text-slate-900 leading-none">
                  {progress.hearts}/{MAX_HEARTS}
                </div>
                <div className="text-[11px] font-medium text-slate-500 mt-0.5">לבבות</div>
              </div>
            </div>
          </div>

          {/* Piko Companion Card & Quick Play CTA */}
          <div className="rounded-3xl bg-white border-2 border-slate-200 p-6 text-center">
            <SafeImage
              src={ASSETS.pikoHappy}
              alt="פיקו התוכי החוקר"
              className="w-32 h-32 mx-auto object-contain mb-3"
            />
            <h2 className="text-lg font-extrabold text-slate-900 mb-1.5">
              החבר שלכם פיקו
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              {pikoMessage}
            </p>

            {nextRecommendedLesson && (
              <button
                type="button"
                onClick={() => {
                  audioEngine.playPop();
                  handleStartLesson(nextRecommendedLesson);
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-base border-b-4 border-emerald-700 active:border-b-2 active:translate-y-0.5 transition-all whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>התחל שיעור עכשיו</span>
              </button>
            )}
          </div>

          {/* Daily Goal Progress Card */}
          <div className="rounded-3xl bg-white border-2 border-slate-200 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-slate-900 text-base">היעד היומי</h3>
              <span className="text-sm font-bold text-emerald-700 tabular-nums">
                {progress.dailyXp} / {DAILY_GOAL_XP} XP
              </span>
            </div>

            <div className="h-3.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                style={{ width: `${Math.max(4, dailyGoalPercent)}%` }}
              />
            </div>

            <p className="text-xs text-slate-500">
              {progress.dailyXp >= DAILY_GOAL_XP
                ? 'השלמתם את היעד היומי! כל הכבוד!'
                : `עוד ${Math.max(0, DAILY_GOAL_XP - progress.dailyXp)} נקודות להשלמת היעד להיום.`}
            </p>

            {progress.hearts < MAX_HEARTS && (
              <button
                type="button"
                onClick={() => {
                  audioEngine.playCorrect();
                  handleRefillHearts();
                }}
                className="w-full mt-2 py-2.5 px-4 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs border border-rose-200 transition-colors whitespace-nowrap"
              >
                מילוי כל הלבבות חינם ({progress.hearts}/{MAX_HEARTS})
              </button>
            )}
          </div>
        </aside>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="ניווט תחתון"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 h-16 px-4 flex items-center justify-around"
      >
        <button
          type="button"
          onClick={() => {
            audioEngine.playClick();
            setActiveTab('learn');
          }}
          className={`flex flex-col items-center justify-center gap-0.5 px-4 py-1.5 rounded-xl font-bold text-xs transition-colors ${
            activeTab === 'learn' ? 'text-emerald-700 bg-emerald-50' : 'text-slate-500'
          }`}
        >
          <Compass className="w-5 h-5" />
          <span>למידה</span>
        </button>

        <button
          type="button"
          onClick={() => {
            audioEngine.playClick();
            setActiveTab('flashcards');
          }}
          className={`flex flex-col items-center justify-center gap-0.5 px-4 py-1.5 rounded-xl font-bold text-xs transition-colors ${
            activeTab === 'flashcards' ? 'text-sky-700 bg-sky-50' : 'text-slate-500'
          }`}
        >
          <BookOpen className="w-5 h-5" />
          <span>כרטיסיות</span>
        </button>

        <button
          type="button"
          onClick={() => {
            audioEngine.playClick();
            setActiveTab('stickers');
          }}
          className={`flex flex-col items-center justify-center gap-0.5 px-4 py-1.5 rounded-xl font-bold text-xs transition-colors ${
            activeTab === 'stickers' ? 'text-amber-700 bg-amber-50' : 'text-slate-500'
          }`}
        >
          <Award className="w-5 h-5" />
          <span>מדבקות</span>
        </button>
      </nav>

      {voiceModalOpen && (
        <VoiceSettingsModal
          selectedVoiceURI={progress.voiceURI}
          onSelectVoice={(uri) =>
            setProgress((prev) => ({
              ...prev,
              voiceURI: uri,
              muted: false,
            }))
          }
          onClose={() => setVoiceModalOpen(false)}
        />
      )}
    </div>
  );
}
