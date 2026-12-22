import React from 'react';
import { Check, Lock, Play, Star } from 'lucide-react';
import { ALL_LESSONS, Lesson, UNITS, Unit } from '../data/curriculum';
import { audioEngine } from '../utils/audio';
import { SafeImage } from './SafeImage';
import { WordArtwork } from './WordArtwork';

interface LearningPathProps {
  completedLessonIds: string[];
  perfectLessonIds: string[];
  unlockedUnitIds: string[];
  onStartLesson: (lesson: Lesson) => void;
  onUnlockUnit: (unitId: string) => void;
}

const WINDING_OFFSETS = [
  'translate-x-0',
  'sm:-translate-x-12',
  'sm:translate-x-10',
  'sm:-translate-x-8',
];

export const LearningPath: React.FC<LearningPathProps> = ({
  completedLessonIds,
  perfectLessonIds,
  unlockedUnitIds,
  onStartLesson,
  onUnlockUnit,
}) => {
  const isLessonUnlocked = (lesson: Lesson, unit: Unit): boolean => {
    if (completedLessonIds.includes(lesson.id)) return true;
    if (lesson.indexInUnit === 0 && (unit.number === 1 || unlockedUnitIds.includes(unit.id))) {
      return true;
    }
    const globalIdx = ALL_LESSONS.findIndex((l) => l.id === lesson.id);
    if (globalIdx === 0) return true;
    const prevLesson = ALL_LESSONS[globalIdx - 1];
    return prevLesson ? completedLessonIds.includes(prevLesson.id) : false;
  };

  // Identify the primary next recommended lesson
  const nextLessonId =
    ALL_LESSONS.find((l) => !completedLessonIds.includes(l.id))?.id ??
    ALL_LESSONS[0]?.id;

  return (
    <div className="space-y-8 pb-12">
      {/* Quick Unit Jump Strip */}
      <div className="bg-white rounded-2xl border-2 border-slate-200 p-3">
        <div className="text-xs font-bold text-slate-500 mb-2 px-1">
          קפיצה מהירה ליחידה ({UNITS.length} יחידות · {ALL_LESSONS.length} שיעורים):
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {UNITS.map((unit) => {
            const doneCount = unit.lessons.filter((l) =>
              completedLessonIds.includes(l.id)
            ).length;
            const unitComplete = doneCount === unit.lessons.length;
            return (
              <button
                key={unit.id}
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  const el = document.getElementById(`unit-section-${unit.id}`);
                  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                  unitComplete
                    ? 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {unit.number}. {unit.titleHe}
              </button>
            );
          })}
        </div>
      </div>

      {UNITS.map((unit) => {
        const unitCompletedCount = unit.lessons.filter((l) =>
          completedLessonIds.includes(l.id)
        ).length;
        const unitIsAccessible =
          unit.number === 1 ||
          unlockedUnitIds.includes(unit.id) ||
          unit.lessons.some((l) => isLessonUnlocked(l, unit));

        return (
          <section
            key={unit.id}
            id={`unit-section-${unit.id}`}
            aria-labelledby={`unit-heading-${unit.id}`}
            className="scroll-mt-20"
          >
            {/* Unit Banner Header */}
            <div className="relative rounded-3xl overflow-hidden border-2 border-slate-200 bg-white">
              {unit.bannerImage ? (
                <div className="relative h-44 sm:h-48 w-full">
                  <SafeImage
                    src={unit.bannerImage}
                    alt={unit.titleHe}
                    className="w-full h-full object-cover"
                    fallbackBg={`${unit.accentBg} text-white`}
                  />
                  {/* Measured contrast scrim for WCAG AA legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                    <div>
                      <div className="text-xs font-semibold text-white/85 mb-1">
                        יחידה {unit.number} · {unitCompletedCount} מתוך {unit.lessons.length} שיעורים
                      </div>
                      <h2
                        id={`unit-heading-${unit.id}`}
                        className="text-2xl sm:text-3xl font-extrabold text-white leading-tight"
                      >
                        {unit.titleHe}
                      </h2>
                      <p className="text-sm text-white/90 mt-1">{unit.subtitleHe}</p>
                    </div>

                    {!unitIsAccessible && (
                      <button
                        type="button"
                        onClick={() => {
                          audioEngine.playPop();
                          onUnlockUnit(unit.id);
                        }}
                        className="px-4 py-2 rounded-xl bg-white/95 hover:bg-white text-slate-900 font-bold text-sm border-b-4 border-slate-300 active:translate-y-0.5 transition-all whitespace-nowrap shrink-0"
                      >
                        פתיחת יחידה
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className={`${unit.accentBg} p-5 sm:p-6 flex items-center justify-between gap-4`}>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                      <WordArtwork artworkKey="sun" className="w-12 h-12" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white/85 mb-1">
                        יחידה {unit.number} · {unitCompletedCount} מתוך {unit.lessons.length} שיעורים
                      </div>
                      <h2
                        id={`unit-heading-${unit.id}`}
                        className="text-2xl font-extrabold text-white leading-tight"
                      >
                        {unit.titleHe}
                      </h2>
                      <p className="text-sm text-white/90 mt-0.5">{unit.subtitleHe}</p>
                    </div>
                  </div>

                  {!unitIsAccessible && (
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.playPop();
                        onUnlockUnit(unit.id);
                      }}
                      className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-900 font-bold text-sm border-b-4 border-violet-800 active:translate-y-0.5 transition-all whitespace-nowrap shrink-0"
                    >
                      פתיחת יחידה
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Winding Stepping-Stone Lesson Nodes */}
            <div className="relative pt-8 pb-4 flex flex-col items-center gap-7">
              {/* Subtle vertical path spine */}
              <div
                aria-hidden="true"
                className="absolute top-6 bottom-6 w-1.5 bg-slate-200 rounded-full"
              />

              {unit.lessons.map((lesson, idx) => {
                const isDone = completedLessonIds.includes(lesson.id);
                const isPerfect = perfectLessonIds.includes(lesson.id);
                const unlocked = isLessonUnlocked(lesson, unit);
                const isNext = lesson.id === nextLessonId && unlocked;
                const offsetClass = WINDING_OFFSETS[idx % WINDING_OFFSETS.length];

                return (
                  <div
                    key={lesson.id}
                    className={`relative z-10 flex flex-col items-center ${offsetClass}`}
                  >
                    {isNext && (
                      <div className="mb-2.5 px-4 py-1.5 rounded-xl bg-white border-2 border-emerald-500 text-emerald-700 font-extrabold text-sm shadow-sm animate-gentle-float">
                        מתחילים כאן!
                      </div>
                    )}

                    <button
                      type="button"
                      disabled={!unlocked}
                      onClick={() => {
                        audioEngine.playPop();
                        onStartLesson(lesson);
                      }}
                      className={`group flex items-center gap-4 w-72 sm:w-80 p-4 rounded-2xl border-2 border-b-4 text-right transition-all ${
                        isDone
                          ? 'bg-white border-amber-300 hover:border-amber-400 active:translate-y-0.5'
                          : unlocked
                          ? `bg-white ${unit.accentBorder} hover:bg-slate-50 active:translate-y-0.5`
                          : 'bg-slate-100 border-slate-200 opacity-75 cursor-not-allowed'
                      }`}
                    >
                      {/* Circular Stepping-Stone Medal */}
                      <div
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border-b-4 transition-transform group-hover:scale-105 ${
                          isDone
                            ? 'bg-amber-400 border-amber-600 text-white'
                            : unlocked
                            ? `${unit.accentBg} ${unit.accentBorder} text-white`
                            : 'bg-slate-200 border-slate-300 text-slate-400'
                        }`}
                      >
                        {isDone ? (
                          isPerfect ? (
                            <Star className="w-7 h-7 fill-white text-white" />
                          ) : (
                            <Check className="w-7 h-7 stroke-[3]" />
                          )
                        ) : unlocked ? (
                          <Play className="w-6 h-6 fill-white text-white" />
                        ) : (
                          <Lock className="w-6 h-6" />
                        )}
                      </div>

                      {/* Lesson Label */}
                      <div className="min-w-0 flex-1">
                        <div className="font-extrabold text-slate-900 text-base truncate">
                          {lesson.titleHe}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5 truncate">
                          {lesson.subtitleHe}
                        </div>
                        <div className="text-xs font-semibold text-slate-500 mt-1.5 flex items-center gap-1.5">
                          <span className={isDone ? 'text-amber-600' : unlocked ? unit.accentText : 'text-slate-400'}>
                            {isDone ? 'הושלם · לחצו לתרגול נוסף' : unlocked ? `+${lesson.xpReward} XP` : 'נעול'}
                          </span>
                        </div>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
};
