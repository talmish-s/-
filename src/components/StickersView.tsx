import React from 'react';
import { Award, CheckCircle2, Lock } from 'lucide-react';
import { STICKERS } from '../data/curriculum';
import { WordArtwork } from './WordArtwork';

interface StickersViewProps {
  earnedStickerIds: string[];
  xp: number;
  completedLessonsCount: number;
  totalLessonsCount: number;
}

export const StickersView: React.FC<StickersViewProps> = ({
  earnedStickerIds,
  xp,
  completedLessonsCount,
  totalLessonsCount,
}) => {
  const rankTitle =
    xp >= 200
      ? 'אלוף האנגלית'
      : xp >= 100
      ? 'חוקר מילים מתקדם'
      : xp >= 40
      ? 'מטייל סקרן'
      : 'מתחיל נלהב';

  const nextMilestone = xp >= 200 ? 300 : xp >= 100 ? 200 : xp >= 40 ? 100 : 40;
  const rankPercent = Math.min(100, Math.round((xp / nextMilestone) * 100));

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          אוסף המדבקות והפרסים
        </h1>
        <p className="text-slate-600 mt-1 text-sm sm:text-base">
          השלימו שיעורים ויחידות כדי לאסוף את כל המדבקות המיוחדות של פיקו!
        </p>
      </div>

      {/* Rank & Summary Banner */}
      <div className="rounded-3xl bg-white border-2 border-slate-200 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
              <Award className="w-8 h-8" />
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-500">הדרגה שלכם</div>
              <div className="text-xl font-extrabold text-slate-900">{rankTitle}</div>
            </div>
          </div>

          <div className="flex items-center gap-6 text-sm text-slate-600 tabular-nums">
            <div>
              <span className="font-extrabold text-slate-900">{earnedStickerIds.length}</span> / {STICKERS.length} מדבקות
            </div>
            <span aria-hidden="true">·</span>
            <div>
              <span className="font-extrabold text-slate-900">{completedLessonsCount}</span> / {totalLessonsCount} שיעורים
            </div>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-semibold text-slate-500 mb-1.5 tabular-nums">
            <span>התקדמות לדרגה הבאה</span>
            <span>{xp} / {nextMilestone} XP</span>
          </div>
          <div className="h-3.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-400 rounded-full transition-all duration-300"
              style={{ width: `${Math.max(5, rankPercent)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Stickers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {STICKERS.map((sticker) => {
          const earned = earnedStickerIds.includes(sticker.id);
          return (
            <div
              key={sticker.id}
              className={`rounded-2xl border-2 p-5 flex items-center gap-4 transition-all ${
                earned
                  ? 'bg-white border-amber-300'
                  : 'bg-slate-100/80 border-slate-200 opacity-75'
              }`}
            >
              <div
                className={`w-20 h-20 rounded-2xl flex items-center justify-center shrink-0 ${
                  earned ? 'bg-amber-50' : 'bg-slate-200/70 grayscale'
                }`}
              >
                <WordArtwork artworkKey={sticker.artworkKey} className="w-16 h-16" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 font-extrabold text-slate-900 text-base">
                  {earned ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                  <span className="truncate">{sticker.titleHe}</span>
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {sticker.descriptionHe}
                </p>
                <div
                  className={`text-xs font-bold mt-2 ${
                    earned ? 'text-emerald-700' : 'text-slate-500'
                  }`}
                >
                  {earned ? 'הושג!' : `יעד: ${sticker.conditionLabelHe}`}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
