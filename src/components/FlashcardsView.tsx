import React, { useMemo, useState } from 'react';
import { RotateCcw, Volume2 } from 'lucide-react';
import { VOCABULARY, VocabWord } from '../data/curriculum';
import { audioEngine } from '../utils/audio';
import { WordArtwork } from './WordArtwork';

type CategoryFilter = 'all' | VocabWord['category'];

const CATEGORY_TABS: { id: CategoryFilter; labelHe: string }[] = [
  { id: 'all', labelHe: 'הכל' },
  { id: 'animals', labelHe: 'חיות' },
  { id: 'colors', labelHe: 'צבעים' },
  { id: 'numbers', labelHe: 'מספרים' },
  { id: 'food', labelHe: 'אוכל' },
  { id: 'family', labelHe: 'משפחה ובית' },
  { id: 'body_clothes', labelHe: 'גוף ובגדים' },
  { id: 'school_toys', labelHe: 'בית ספר ומשחקים' },
  { id: 'nature', labelHe: 'טבע ומזג אוויר' },
  { id: 'actions', labelHe: 'פעולות' },
  { id: 'shapes', labelHe: 'צורות' },
  { id: 'wild_animals', labelHe: 'חיות בר וים' },
  { id: 'travel', labelHe: 'תחבורה וטיולים' },
  { id: 'hobbies', labelHe: 'תחביבים ורגשות' },
  { id: 'phrases', labelHe: 'ברכות' },
];

export const FlashcardsView: React.FC = () => {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const filteredWords = useMemo(() => {
    if (filter === 'all') return VOCABULARY;
    return VOCABULARY.filter((w) => w.category === filter);
  }, [filter]);

  const handleTapWord = (word: VocabWord) => {
    setActiveCardId((prev) => (prev === word.id ? null : word.id));
    audioEngine.speakEnglish(word.en, false);
  };

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          כרטיסיות המילים שלי
        </h1>
        <p className="text-slate-600 mt-1 text-sm sm:text-base">
          לחצו על כל כרטיסייה כדי לשמוע איך אומרים את המילה באנגלית ולראות דוגמה!
        </p>
      </div>

      {/* Category Filter Segmented Controls */}
      <div className="flex items-center gap-1.5 flex-wrap p-1.5 bg-slate-200/70 rounded-2xl">
        {CATEGORY_TABS.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                audioEngine.playClick();
                setFilter(tab.id);
              }}
              className={`px-3.5 py-2 rounded-xl text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.labelHe}
            </button>
          );
        })}
      </div>

      {/* Flashcards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {filteredWords.map((word) => {
          const isExpanded = activeCardId === word.id;
          return (
            <div
              key={word.id}
              onClick={() => handleTapWord(word)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleTapWord(word);
                }
              }}
              role="button"
              tabIndex={0}
              className={`group rounded-2xl bg-white border-2 border-b-4 p-4 text-center transition-all cursor-pointer select-none ${
                isExpanded
                  ? 'border-sky-400 bg-sky-50/40'
                  : 'border-slate-200 hover:border-sky-300'
              }`}
            >
              <div className="flex justify-center mb-2">
                <WordArtwork
                  artworkKey={word.artworkKey}
                  className="w-16 h-16 sm:w-20 sm:h-20 transition-transform group-hover:scale-105"
                />
              </div>

              <div dir="ltr" className="font-en text-xl font-black text-slate-900">
                {word.en}
              </div>
              <div className="text-base font-bold text-emerald-700 mt-0.5">
                {word.he}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                הגייה: {word.pronunciationHe}
              </div>

              {isExpanded && (
                <div className="mt-3 pt-3 border-t border-slate-200/80 text-xs text-slate-700 space-y-1 animate-pop-in">
                  <div dir="ltr" className="font-en font-bold text-sky-800">
                    {word.exampleEn}
                  </div>
                  <div>{word.exampleHe}</div>
                </div>
              )}

              <div className="mt-3 flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    audioEngine.speakEnglish(word.en, false);
                  }}
                  aria-label={`השמעת ${word.en}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-800 font-bold text-xs transition-colors whitespace-nowrap"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>שמעו</span>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    audioEngine.speakEnglish(word.en, true);
                  }}
                  aria-label={`השמעה איטית של ${word.en}`}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>לאט</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
