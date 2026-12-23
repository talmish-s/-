import React, { useEffect, useState } from 'react';
import { AudioLines, Check, Sparkles, Turtle, Volume2, X } from 'lucide-react';
import { audioEngine, VoiceOption } from '../utils/audio';

interface VoiceSettingsModalProps {
  selectedVoiceURI: string | null;
  onSelectVoice: (uri: string | null) => void;
  onClose: () => void;
}

export const VoiceSettingsModal: React.FC<VoiceSettingsModalProps> = ({
  selectedVoiceURI,
  onSelectVoice,
  onClose,
}) => {
  const [voices, setVoices] = useState<VoiceOption[]>(() =>
    audioEngine.getAvailableEnglishVoices()
  );

  useEffect(() => {
    const sync = () => setVoices(audioEngine.getAvailableEnglishVoices());
    sync();
    return audioEngine.subscribeVoices(sync);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const bestAutoVoice = voices[0] ?? null;
  const activeOption = selectedVoiceURI
    ? voices.find((v) => v.uri === selectedVoiceURI) ?? bestAutoVoice
    : bestAutoVoice;

  const handleChoose = (uri: string | null) => {
    onSelectVoice(uri);
    audioEngine.speakEnglish("Hello! Welcome to Lingo Kid. Let's play!", false, {
      voiceURI: uri,
      force: true,
    });
  };

  const handlePreviewNormal = () => {
    audioEngine.speakEnglish("Hello! Let's learn English together!", false, {
      voiceURI: selectedVoiceURI,
      force: true,
    });
  };

  const handlePreviewSlow = () => {
    audioEngine.speakEnglish('Cat. Dog. Happy apple.', true, {
      voiceURI: selectedVoiceURI,
      force: true,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="voice-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[88vh] flex flex-col rounded-3xl bg-white border-2 border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <AudioLines className="w-5 h-5" />
            </div>
            <div>
              <h2 id="voice-modal-title" className="text-lg font-extrabold text-slate-900">
                בחירת קול הדיבור
              </h2>
              <p className="text-xs text-slate-500">
                בחרו את הקול האנושי והנעים ביותר במכשיר שלכם
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="סגירת חלון בחירת קול"
            className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Active Voice Preview Bar */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-xs font-semibold text-slate-500">הקול הפעיל כרגע</div>
            <div className="text-sm font-extrabold text-slate-900 truncate">
              {activeOption ? activeOption.displayName : 'קול ברירת המחדל של המכשיר'}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePreviewNormal}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-extrabold border-b-2 border-emerald-700 active:translate-y-0.5 transition-all whitespace-nowrap"
            >
              <Volume2 className="w-4 h-4" />
              <span>בדיקת קול</span>
            </button>

            <button
              type="button"
              onClick={handlePreviewSlow}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200 transition-colors whitespace-nowrap"
            >
              <Turtle className="w-4 h-4 text-sky-600" />
              <span>לאט</span>
            </button>
          </div>
        </div>

        {/* Voice Options List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-2.5">
          {/* Auto Best Voice Option */}
          <button
            type="button"
            onClick={() => handleChoose(null)}
            className={`w-full text-right p-3.5 rounded-2xl border-2 transition-colors flex items-center justify-between gap-3 ${
              selectedVoiceURI === null
                ? 'bg-emerald-50 border-emerald-400'
                : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 font-extrabold text-sm text-slate-900">
                <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>אוטומטי — הקול הטבעי ביותר במכשיר</span>
              </div>
              <div className="text-xs text-slate-500 mt-0.5 truncate">
                {bestAutoVoice
                  ? `נבחר כרגע: ${bestAutoVoice.displayName} · ${bestAutoVoice.accentLabel}`
                  : 'בוחר אוטומטית את הקול האיכותי ביותר שזמין'}
              </div>
            </div>

            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                selectedVoiceURI === null
                  ? 'bg-emerald-500 text-white'
                  : 'border-2 border-slate-300'
              }`}
            >
              {selectedVoiceURI === null && <Check className="w-3.5 h-3.5 stroke-[3]" />}
            </div>
          </button>

          {voices.length > 0 ? (
            <div className="pt-1 space-y-2">
              <div className="text-xs font-bold text-slate-500 px-1">
                קולות באנגלית שזמינים במכשיר ({voices.length})
              </div>
              {voices.map((voice) => {
                const isSelected = selectedVoiceURI === voice.uri;
                return (
                  <button
                    key={voice.uri}
                    type="button"
                    onClick={() => handleChoose(voice.uri)}
                    className={`w-full text-right p-3.5 rounded-2xl border-2 transition-colors flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-emerald-50 border-emerald-400'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-sm text-slate-900 truncate" dir="auto">
                        {voice.displayName}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {voice.accentLabel}
                        {voice.isHighQuality ? ' · איכות טבעית גבוהה' : ''}
                      </div>
                    </div>

                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-emerald-500 text-white' : 'border-2 border-slate-300'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-600 text-center">
              הדפדפן טוען את רשימת הקולות, או משתמש בקול ברירת המחדל של המכשיר.
            </div>
          )}
        </div>

        {/* Helpful Tablet Tip Footer */}
        <div className="px-6 py-4 bg-sky-50/70 border-t border-sky-100 text-xs text-slate-700 leading-relaxed">
          <div className="font-extrabold text-sky-900 mb-1">
            טיפ לקול אנושי במיוחד בטאבלט (חינם):
          </div>
          <p>
            באייפד: היכנסו ל<span className="font-bold">הגדרות ← נגישות ← תוכן מדובר ← קולות ← אנגלית</span> והורידו קול משופר (Enhanced / Premium) כמו <span className="font-en font-bold" dir="ltr">Ava</span> או <span className="font-en font-bold" dir="ltr">Samantha</span>. באנדרואיד: ודאו ש<span className="font-bold">שירותי דיבור של Google</span> מעודכנים.
          </p>
        </div>
      </div>
    </div>
  );
};
