import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Heart,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { ASSETS, Exercise, Lesson } from '../data/curriculum';
import { audioEngine } from '../utils/audio';
import { SafeImage } from './SafeImage';
import { WordArtwork } from './WordArtwork';

interface LessonPlayerProps {
  lesson: Lesson;
  hearts: number;
  maxHearts: number;
  onLoseHeart: () => void;
  onRefillHearts: () => void;
  onComplete: (result: { xpEarned: number; perfect: boolean; accuracy: number }) => void;
  onExit: () => void;
}

type FeedbackState = 'idle' | 'correct' | 'wrong';

interface IndexedTile {
  uid: string;
  word: string;
}

export const LessonPlayer: React.FC<LessonPlayerProps> = ({
  lesson,
  hearts,
  maxHearts,
  onLoseHeart,
  onRefillHearts,
  onComplete,
  onExit,
}) => {
  const [queue, setQueue] = useState<Exercise[]>(() => [...lesson.exercises]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [selectedWordTiles, setSelectedWordTiles] = useState<IndexedTile[]>([]);
  const [feedback, setFeedback] = useState<FeedbackState>('idle');
  const [mistakes, setMistakes] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [combo, setCombo] = useState(0);
  const [completed, setCompleted] = useState(false);

  // Match pairs state
  const [selectedEnId, setSelectedEnId] = useState<string | null>(null);
  const [selectedHeId, setSelectedHeId] = useState<string | null>(null);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [wrongPairFlash, setWrongPairFlash] = useState(false);

  const currentExercise = queue[currentIndex];
  const progressPercent = completed
    ? 100
    : Math.round((currentIndex / Math.max(queue.length, 1)) * 100);

  // Shuffled match columns memoized per exercise
  const matchColumns = useMemo(() => {
    if (!currentExercise || currentExercise.type !== 'match_pairs' || !currentExercise.pairs) {
      return { enList: [], heList: [] };
    }
    const enList = [...currentExercise.pairs];
    // Deterministic kid-friendly shuffle so left and right aren't identically aligned
    const heList = [...currentExercise.pairs].sort((a, b) =>
      a.he.localeCompare(b.he, 'he')
    );
    if (
      heList.length > 1 &&
      heList.every((item, idx) => item.id === enList[idx]?.id)
    ) {
      const first = heList.shift();
      if (first) heList.push(first);
    }
    return { enList, heList };
  }, [currentExercise]);

  // Indexed bank tiles so duplicate words work reliably
  const allBankTiles: IndexedTile[] = useMemo(() => {
    if (!currentExercise?.bankWords) return [];
    return currentExercise.bankWords.map((word, idx) => ({
      uid: `${currentExercise.id}-tile-${idx}`,
      word,
    }));
  }, [currentExercise]);

  // Auto-speak audio on listening / picture questions when entering a new exercise
  useEffect(() => {
    if (!currentExercise || completed) return;
    if (
      currentExercise.audioText &&
      (currentExercise.type === 'listen_pick' ||
        currentExercise.type === 'pick_image' ||
        currentExercise.type === 'translate_to_he')
    ) {
      const timer = window.setTimeout(() => {
        audioEngine.speakEnglish(currentExercise.audioText!);
      }, 220);
      return () => window.clearTimeout(timer);
    }
  }, [currentExercise, completed]);

  const resetExerciseLocalState = () => {
    setSelectedOptionId(null);
    setSelectedWordTiles([]);
    setFeedback('idle');
    setSelectedEnId(null);
    setSelectedHeId(null);
    setMatchedPairIds([]);
    setWrongPairFlash(false);
  };

  const handleSelectOption = (optionId: string, speakLabel?: string) => {
    if (feedback !== 'idle') return;
    audioEngine.playClick();
    setSelectedOptionId(optionId);
    if (speakLabel) {
      audioEngine.speakEnglish(speakLabel);
    }
  };

  const handleTapBankTile = (tile: IndexedTile) => {
    if (feedback !== 'idle') return;
    audioEngine.playPop();
    audioEngine.speakEnglish(tile.word);
    setSelectedWordTiles((prev) => [...prev, tile]);
  };

  const handleRemoveAnswerTile = (uid: string) => {
    if (feedback !== 'idle') return;
    audioEngine.playClick();
    setSelectedWordTiles((prev) => prev.filter((t) => t.uid !== uid));
  };

  const handleTapMatchSide = (side: 'en' | 'he', id: string, enWord?: string) => {
    if (feedback !== 'idle' || matchedPairIds.includes(id)) return;
    audioEngine.playClick();
    if (side === 'en' && enWord) {
      audioEngine.speakEnglish(enWord);
    }

    const nextEn = side === 'en' ? id : selectedEnId;
    const nextHe = side === 'he' ? id : selectedHeId;

    if (side === 'en') setSelectedEnId(id);
    if (side === 'he') setSelectedHeId(id);

    if (nextEn && nextHe) {
      if (nextEn === nextHe) {
        audioEngine.playMatch();
        const updatedMatched = [...matchedPairIds, nextEn];
        setMatchedPairIds(updatedMatched);
        setSelectedEnId(null);
        setSelectedHeId(null);

        if (
          currentExercise?.pairs &&
          updatedMatched.length === currentExercise.pairs.length
        ) {
          setTotalAttempts((t) => t + 1);
          setCombo((c) => c + 1);
          setFeedback('correct');
          audioEngine.playCorrect();
        }
      } else {
        audioEngine.playWrong();
        setWrongPairFlash(true);
        setMistakes((m) => m + 1);
        setCombo(0);
        window.setTimeout(() => {
          setSelectedEnId(null);
          setSelectedHeId(null);
          setWrongPairFlash(false);
        }, 420);
      }
    }
  };

  const canCheck = useMemo(() => {
    if (!currentExercise || feedback !== 'idle') return false;
    if (currentExercise.type === 'word_bank') {
      return selectedWordTiles.length > 0;
    }
    if (currentExercise.type === 'match_pairs') {
      return false; // Auto-completes when all pairs are matched
    }
    return selectedOptionId !== null;
  }, [currentExercise, feedback, selectedOptionId, selectedWordTiles.length]);

  const handleCheckAnswer = () => {
    if (!currentExercise || !canCheck) return;

    let isCorrect = false;
    if (currentExercise.type === 'word_bank') {
      const built = selectedWordTiles.map((t) => t.word).join(' ').toLowerCase();
      const target = (currentExercise.targetWords || []).join(' ').toLowerCase();
      isCorrect = built === target;
    } else {
      isCorrect = selectedOptionId === currentExercise.correctOptionId;
    }

    setTotalAttempts((t) => t + 1);

    if (isCorrect) {
      setFeedback('correct');
      setCombo((c) => c + 1);
      audioEngine.playCorrect();
      if (currentExercise.audioText) {
        window.setTimeout(() => audioEngine.speakEnglish(currentExercise.audioText!), 240);
      }
    } else {
      setFeedback('wrong');
      setMistakes((m) => m + 1);
      setCombo(0);
      onLoseHeart();
      audioEngine.playWrong();
      // Add missed question back to the end of queue for mastery (avoid infinite duplicates)
      setQueue((prev) => {
        const remainingSame = prev
          .slice(currentIndex + 1)
          .some((ex) => ex.id === currentExercise.id);
        return remainingSame ? prev : [...prev, currentExercise];
      });
    }
  };

  const handleContinue = () => {
    audioEngine.playClick();
    if (currentIndex + 1 >= queue.length) {
      setCompleted(true);
      audioEngine.playLessonComplete();
      const accuracy =
        totalAttempts > 0
          ? Math.max(50, Math.round(((totalAttempts - mistakes) / totalAttempts) * 100))
          : 100;
      const bonusXp = mistakes === 0 ? 10 : 0;
      onComplete({
        xpEarned: lesson.xpReward + bonusXp,
        perfect: mistakes === 0,
        accuracy,
      });
    } else {
      setCurrentIndex((i) => i + 1);
      resetExerciseLocalState();
    }
  };

  const correctAnswerDisplay = useMemo(() => {
    if (!currentExercise) return '';
    if (currentExercise.type === 'word_bank' && currentExercise.targetWords) {
      return currentExercise.targetWords.join(' ');
    }
    const opt = currentExercise.options?.find(
      (o) => o.id === currentExercise.correctOptionId
    );
    if (!opt) return '';
    if (opt.labelEn && opt.labelHe) return `${opt.labelEn} (${opt.labelHe})`;
    return opt.labelEn || opt.labelHe || '';
  }, [currentExercise]);

  // Out of hearts gentle modal — kids can refill freely and keep learning!
  if (hearts <= 0 && !completed) {
    return (
      <div className="min-h-screen bg-[#F7F9FC] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-3xl border-2 border-slate-200 p-8 text-center animate-pop-in">
          <SafeImage
            src={ASSETS.pikoHappy}
            alt="פיקו מעודד אתכם"
            className="w-36 h-36 mx-auto object-contain rounded-2xl mb-4"
          />
          <h2 className="text-2xl font-extrabold text-slate-900 mb-2">
            נגמרו הלבבות לרגע!
          </h2>
          <p className="text-slate-600 mb-6 leading-relaxed">
            לא נורא בכלל — ככה לומדים אנגלית! פיקו הכין לכם לבבות חדשים כדי שתוכלו להמשיך.
          </p>
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                audioEngine.playCorrect();
                onRefillHearts();
              }}
              className="w-full py-3.5 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-base border-b-4 border-emerald-700 active:border-b-2 active:translate-y-0.5 transition-all whitespace-nowrap"
            >
              מילוי 5 לבבות והמשך שיעור
            </button>
            <button
              type="button"
              onClick={onExit}
              className="w-full py-3 px-6 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition-colors whitespace-nowrap"
            >
              חזרה למסלול הלמידה
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Celebration Screen
  if (completed) {
    const accuracy =
      totalAttempts > 0
        ? Math.max(50, Math.round(((totalAttempts - mistakes) / totalAttempts) * 100))
        : 100;
    const totalXp = lesson.xpReward + (mistakes === 0 ? 10 : 0);

    return (
      <div className="min-h-screen bg-[#F7F9FC] flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-white rounded-3xl border-2 border-slate-200 p-8 sm:p-10 text-center animate-pop-in">
          <SafeImage
            src={ASSETS.pikoCelebrate}
            alt="פיקו חוגג איתכם הצלחה"
            className="w-44 h-44 mx-auto object-contain mb-4 animate-gentle-float"
          />
          <h1 className="text-3xl font-extrabold text-slate-900 mb-2">
            כל הכבוד! סיימתם את השיעור!
          </h1>
          <p className="text-slate-600 mb-8">
            {mistakes === 0
              ? 'שיעור מושלם בלי אף טעות! קיבלתם בונוס מיוחד מפיקו.'
              : `השלמתם את "${lesson.titleHe}" בהצלחה רבה.`}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-4">
              <div className="text-xs font-semibold text-amber-800 mb-1">נקודות XP</div>
              <div className="text-3xl font-extrabold text-amber-600 font-en tabular-nums">
                +{totalXp}
              </div>
            </div>
            <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-4">
              <div className="text-xs font-semibold text-emerald-800 mb-1">רמת דיוק</div>
              <div className="text-3xl font-extrabold text-emerald-600 font-en tabular-nums">
                {accuracy}%
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onExit}
            className="w-full py-4 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-lg border-b-4 border-emerald-700 active:border-b-2 active:translate-y-0.5 transition-all whitespace-nowrap"
          >
            המשך למסלול
          </button>
        </div>
      </div>
    );
  }

  if (!currentExercise) return null;

  return (
    <div className="min-h-screen bg-[#F7F9FC] flex flex-col">
      {/* Focused Lesson Top HUD */}
      <header className="w-full bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-4">
          <button
            type="button"
            onClick={onExit}
            aria-label="יציאה מהשיעור"
            className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors shrink-0"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Progress Bar */}
          <div className="flex-1 h-4 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${Math.max(8, progressPercent)}%` }}
            />
          </div>

          {/* Hearts Meter with explicit numeric count */}
          <div
            className="flex items-center gap-1.5 text-rose-600 font-extrabold shrink-0 tabular-nums"
            aria-label={`${hearts} מתוך ${maxHearts} לבבות`}
          >
            <Heart className="w-6 h-6 fill-rose-500 text-rose-500" />
            <span className="text-lg">{hearts}</span>
          </div>
        </div>
      </header>

      {/* Main Interactive Exercise Stage */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col justify-center">
        {/* Subtle combo celebration line (unboxed clean text, no pill clutter) */}
        <div className="min-h-6 mb-2 flex items-center justify-between text-sm text-slate-500">
          <span>
            שאלה {Math.min(currentIndex + 1, queue.length)} מתוך {queue.length}
          </span>
          {combo >= 2 && (
            <span className="flex items-center gap-1.5 font-bold text-amber-600 animate-pop-in">
              <Sparkles className="w-4 h-4" />
              רצף מעולה של {combo}!
            </span>
          )}
        </div>

        {/* Prompt Header */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6 leading-snug">
          {currentExercise.promptHe}
        </h1>

        {/* Audio & Prompt Spotlight Area */}
        {(currentExercise.audioText || currentExercise.artworkKey) &&
          currentExercise.type !== 'match_pairs' && (
            <div className="flex flex-wrap items-center gap-4 mb-7 p-4 sm:p-5 rounded-2xl bg-white border-2 border-slate-200">
              {currentExercise.artworkKey && (
                <div className="shrink-0">
                  <WordArtwork artworkKey={currentExercise.artworkKey} className="w-16 h-16 sm:w-20 sm:h-20" />
                </div>
              )}

              {currentExercise.audioText && (
                <div className="flex items-center gap-3 flex-wrap">
                  <button
                    type="button"
                    onClick={() => audioEngine.speakEnglish(currentExercise.audioText!, false)}
                    className="flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-bold border-b-4 border-sky-700 active:border-b-2 active:translate-y-0.5 transition-all whitespace-nowrap"
                  >
                    <Volume2 className="w-5 h-5" />
                    <span>האזנה</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => audioEngine.speakEnglish(currentExercise.audioText!, true)}
                    className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-sky-50 hover:bg-sky-100 text-sky-800 font-semibold border-2 border-sky-200 border-b-4 active:border-b-2 active:translate-y-0.5 transition-all whitespace-nowrap text-sm"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>לאט</span>
                  </button>
                </div>
              )}

              {currentExercise.promptEn && currentExercise.type !== 'listen_pick' && (
                <div
                  dir="ltr"
                  className="font-en text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mr-auto"
                >
                  {currentExercise.promptEn}
                </div>
              )}
            </div>
          )}

        {/* TYPE 1 & 4: Pick Image / Listen & Pick (2x2 Illustrated Cards) */}
        {(currentExercise.type === 'pick_image' ||
          currentExercise.type === 'listen_pick') &&
          currentExercise.options && (
            <div className="grid grid-cols-2 gap-4">
              {currentExercise.options.map((opt) => {
                const isSelected = selectedOptionId === opt.id;
                const showCorrect =
                  feedback !== 'idle' && opt.id === currentExercise.correctOptionId;
                const showWrong =
                  feedback === 'wrong' &&
                  isSelected &&
                  opt.id !== currentExercise.correctOptionId;

                let cardStyle =
                  'bg-white border-slate-200 hover:border-sky-300 hover:bg-sky-50/40 text-slate-900';
                if (showCorrect) {
                  cardStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900';
                } else if (showWrong) {
                  cardStyle = 'bg-rose-50 border-rose-500 text-rose-900 animate-shake-soft';
                } else if (isSelected) {
                  cardStyle = 'bg-sky-50 border-sky-500 text-sky-900';
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={feedback !== 'idle'}
                    onClick={() => handleSelectOption(opt.id, opt.labelEn)}
                    className={`flex flex-col items-center justify-center p-5 sm:p-6 rounded-2xl border-2 border-b-4 transition-all active:translate-y-0.5 ${cardStyle}`}
                  >
                    {opt.artworkKey && (
                      <WordArtwork
                        artworkKey={opt.artworkKey}
                        className="w-20 h-20 sm:w-24 sm:h-24 mb-3"
                      />
                    )}
                    {currentExercise.type === 'listen_pick' && opt.labelEn && (
                      <span dir="ltr" className="font-en text-xl font-extrabold">
                        {opt.labelEn}
                      </span>
                    )}
                    {currentExercise.type === 'pick_image' && opt.labelHe && (
                      <span className="text-base font-bold text-slate-700">
                        {opt.labelHe}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

        {/* TYPE 2 & 3: Multiple Choice Translation */}
        {(currentExercise.type === 'translate_to_en' ||
          currentExercise.type === 'translate_to_he') &&
          currentExercise.options && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {currentExercise.options.map((opt, idx) => {
                const isSelected = selectedOptionId === opt.id;
                const showCorrect =
                  feedback !== 'idle' && opt.id === currentExercise.correctOptionId;
                const showWrong =
                  feedback === 'wrong' &&
                  isSelected &&
                  opt.id !== currentExercise.correctOptionId;

                let cardStyle =
                  'bg-white border-slate-200 hover:border-sky-300 hover:bg-sky-50/40 text-slate-900';
                if (showCorrect) {
                  cardStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900';
                } else if (showWrong) {
                  cardStyle = 'bg-rose-50 border-rose-500 text-rose-900 animate-shake-soft';
                } else if (isSelected) {
                  cardStyle = 'bg-sky-50 border-sky-500 text-sky-900';
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={feedback !== 'idle'}
                    onClick={() => handleSelectOption(opt.id, opt.labelEn)}
                    className={`flex items-center justify-between px-5 py-4 rounded-2xl border-2 border-b-4 transition-all active:translate-y-0.5 ${cardStyle}`}
                  >
                    <span className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
                      {idx + 1}
                    </span>
                    <span
                      dir={opt.labelEn ? 'ltr' : 'rtl'}
                      className={`text-xl font-extrabold flex-1 text-center ${
                        opt.labelEn ? 'font-en' : ''
                      }`}
                    >
                      {opt.labelEn || opt.labelHe}
                    </span>
                    <span className="w-8 shrink-0" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          )}

        {/* TYPE 5: Word Bank Sentence Builder (strict LTR tray for English sentence order!) */}
        {currentExercise.type === 'word_bank' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border-2 border-slate-200 p-5 min-h-[88px]">
              <div className="text-xs font-semibold text-slate-500 mb-3">
                המשפט שלכם באנגלית (משמאל לימין):
              </div>
              <div
                dir="ltr"
                className="flex flex-wrap items-center gap-2.5 min-h-[48px]"
              >
                {selectedWordTiles.length === 0 ? (
                  <span dir="rtl" className="text-slate-400 text-sm">
                    לחצו על המילים למטה כדי לבנות את המשפט...
                  </span>
                ) : (
                  selectedWordTiles.map((tile) => (
                    <button
                      key={tile.uid}
                      type="button"
                      disabled={feedback !== 'idle'}
                      onClick={() => handleRemoveAnswerTile(tile.uid)}
                      className="px-4 py-2.5 rounded-xl bg-sky-50 border-2 border-sky-400 border-b-4 text-sky-950 font-en font-extrabold text-lg hover:bg-sky-100 transition-all animate-pop-in"
                    >
                      {tile.word}
                    </button>
                  ))
                )}
              </div>
            </div>

            <div dir="ltr" className="flex flex-wrap items-center justify-center gap-3">
              {allBankTiles.map((tile) => {
                const isUsed = selectedWordTiles.some((t) => t.uid === tile.uid);
                return (
                  <button
                    key={tile.uid}
                    type="button"
                    disabled={isUsed || feedback !== 'idle'}
                    onClick={() => handleTapBankTile(tile)}
                    className={`px-5 py-3 rounded-xl font-en font-extrabold text-lg border-2 border-b-4 transition-all ${
                      isUsed
                        ? 'bg-slate-100 border-slate-200 text-transparent select-none cursor-default'
                        : 'bg-white border-slate-300 text-slate-900 hover:border-sky-400 hover:bg-sky-50 active:translate-y-0.5'
                    }`}
                  >
                    {tile.word}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* TYPE 6: Match Pairs (Duolingo Match Madness) */}
        {currentExercise.type === 'match_pairs' && (
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {/* Hebrew Column (Right in RTL) */}
            <div className="space-y-3">
              <div className="text-xs font-semibold text-slate-500 text-center">עברית</div>
              {matchColumns.heList.map((pair) => {
                const matched = matchedPairIds.includes(pair.id);
                const selected = selectedHeId === pair.id;
                let style =
                  'bg-white border-slate-200 text-slate-900 hover:border-sky-300';
                if (matched) {
                  style =
                    'bg-emerald-50 border-emerald-300 text-emerald-600 opacity-50 cursor-default';
                } else if (selected && wrongPairFlash) {
                  style = 'bg-rose-50 border-rose-500 text-rose-900 animate-shake-soft';
                } else if (selected) {
                  style = 'bg-sky-50 border-sky-500 text-sky-900';
                }
                return (
                  <button
                    key={pair.id}
                    type="button"
                    disabled={matched}
                    onClick={() => handleTapMatchSide('he', pair.id)}
                    className={`w-full py-4 px-4 rounded-2xl border-2 border-b-4 font-bold text-lg transition-all ${style}`}
                  >
                    {pair.he}
                  </button>
                );
              })}
            </div>

            {/* English Column (Left in RTL) */}
            <div className="space-y-3">
              <div className="text-xs font-semibold text-slate-500 text-center">English</div>
              {matchColumns.enList.map((pair) => {
                const matched = matchedPairIds.includes(pair.id);
                const selected = selectedEnId === pair.id;
                let style =
                  'bg-white border-slate-200 text-slate-900 hover:border-sky-300';
                if (matched) {
                  style =
                    'bg-emerald-50 border-emerald-300 text-emerald-600 opacity-50 cursor-default';
                } else if (selected && wrongPairFlash) {
                  style = 'bg-rose-50 border-rose-500 text-rose-900 animate-shake-soft';
                } else if (selected) {
                  style = 'bg-sky-50 border-sky-500 text-sky-900';
                }
                return (
                  <button
                    key={pair.id}
                    type="button"
                    disabled={matched}
                    onClick={() => handleTapMatchSide('en', pair.id, pair.en)}
                    dir="ltr"
                    className={`w-full py-4 px-4 rounded-2xl border-2 border-b-4 font-en font-extrabold text-lg transition-all ${style}`}
                  >
                    {pair.en}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* Duolingo-style Bottom Feedback & Check Dock */}
      <footer
        className={`w-full border-t-2 transition-colors duration-200 ${
          feedback === 'correct'
            ? 'bg-emerald-50 border-emerald-200'
            : feedback === 'wrong'
            ? 'bg-rose-50 border-rose-200'
            : 'bg-white border-slate-200'
        }`}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Status feedback text + icon (never hue-only) */}
          <div className="flex items-center gap-3 w-full sm:w-auto">
            {feedback === 'correct' && (
              <>
                <CheckCircle2 className="w-9 h-9 text-emerald-600 shrink-0" />
                <div>
                  <div className="text-lg font-extrabold text-emerald-800">
                    מעולה! תשובה נכונה!
                  </div>
                  {currentExercise.tipHe && (
                    <div className="text-sm text-emerald-700 font-medium">
                      {currentExercise.tipHe}
                    </div>
                  )}
                </div>
              </>
            )}

            {feedback === 'wrong' && (
              <>
                <XCircle className="w-9 h-9 text-rose-600 shrink-0" />
                <div>
                  <div className="text-lg font-extrabold text-rose-800">
                    כמעט! התשובה הנכונה היא:
                  </div>
                  <div className="text-base font-bold text-rose-700 font-en">
                    {correctAnswerDisplay}
                  </div>
                </div>
              </>
            )}

            {feedback === 'idle' && (
              <div className="text-sm text-slate-500 font-medium hidden sm:block">
                {currentExercise.type === 'match_pairs'
                  ? 'בחרו מילה בעברית ואז את הפירוש שלה באנגלית'
                  : 'בחרו את התשובה ולחצו על בדיקה'}
              </div>
            )}
          </div>

          {/* Primary Action Button */}
          <div className="w-full sm:w-auto">
            {feedback === 'idle' ? (
              currentExercise.type !== 'match_pairs' && (
                <button
                  type="button"
                  disabled={!canCheck}
                  onClick={handleCheckAnswer}
                  className={`w-full sm:w-44 py-3.5 px-6 rounded-2xl font-extrabold text-base border-b-4 transition-all whitespace-nowrap ${
                    canCheck
                      ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-700 active:border-b-2 active:translate-y-0.5'
                      : 'bg-slate-200 text-slate-400 border-slate-300 cursor-not-allowed'
                  }`}
                >
                  בדיקה
                </button>
              )
            ) : (
              <button
                type="button"
                onClick={handleContinue}
                className={`w-full sm:w-44 py-3.5 px-6 rounded-2xl font-extrabold text-base text-white border-b-4 active:border-b-2 active:translate-y-0.5 transition-all whitespace-nowrap ${
                  feedback === 'correct'
                    ? 'bg-emerald-500 hover:bg-emerald-600 border-emerald-700'
                    : 'bg-rose-500 hover:bg-rose-600 border-rose-700'
                }`}
              >
                המשך
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
};
