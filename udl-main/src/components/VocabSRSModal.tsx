import React, { useState, useEffect } from 'react';
import {
  X,
  Volume2,
  Brain,
  RotateCw,
  Check,
  Plus,
  ArrowRight,
  Layers,
  Sparkles,
} from 'lucide-react';
import { VocabItem } from '../types';
import { speakText } from '../utils/speech';

interface VocabSRSModalProps {
  onClose: () => void;
}

export const VocabSRSModal: React.FC<VocabSRSModalProps> = ({ onClose }) => {
  const [items, setItems] = useState<VocabItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [selectedLang, setSelectedLang] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState<boolean>(false);

  // New Word Form State
  const [newTerm, setNewTerm] = useState('');
  const [newPhonetic, setNewPhonetic] = useState('');
  const [newTranslation, setNewTranslation] = useState('');
  const [newExample, setNewExample] = useState('');
  const [newLangCode, setNewLangCode] = useState('ur');

  useEffect(() => {
    fetchVocab();
  }, [selectedLang]);

  const fetchVocab = async () => {
    setIsLoading(true);
    try {
      let url = '/api/vocab';
      if (selectedLang !== 'all') {
        url += `?language=${selectedLang}`;
      }
      const res = await fetch(url);
      const data = await res.json();
      setItems(data);
      setCurrentIndex(0);
      setIsFlipped(false);
    } catch (e) {
      console.error('Failed to load vocabulary', e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReview = async (rating: number) => {
    const currentItem = items[currentIndex];
    if (!currentItem) return;

    try {
      await fetch('/api/vocab/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vocabId: currentItem.id, rating }),
      });

      // Advance to next card
      setIsFlipped(false);
      if (currentIndex < items.length - 1) {
        setCurrentIndex((prev) => prev + 1);
      } else {
        // Refresh list
        fetchVocab();
      }
    } catch (e) {
      console.error('Failed to update review status', e);
    }
  };

  const handleAddWord = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTerm.trim() || !newTranslation.trim()) return;

    try {
      await fetch('/api/vocab/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          term: newTerm,
          phonetic: newPhonetic,
          translation: newTranslation,
          example: newExample,
          languageCode: newLangCode,
        }),
      });

      setNewTerm('');
      setNewPhonetic('');
      setNewTranslation('');
      setNewExample('');
      setShowAddModal(false);
      fetchVocab();
    } catch (e) {
      console.error('Failed to add word', e);
    }
  };

  const currentItem = items[currentIndex];

  // Calculate box counts
  const boxCounts = [1, 2, 3, 4, 5].map(
    (b) => items.filter((i) => i.box === b).length
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-md animate-fade-in">
      <div className="relative flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-amber-500/30 bg-[#070B19] text-slate-100 shadow-[0_0_50px_rgba(0,0,0,0.8)]">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 bg-[#0A1128] px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Brain className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100">Spaced Repetition Vocabulary Bank</h2>
              <p className="text-xs text-slate-400">Leitner 5-Box Cognitive Retention System</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <select
              value={selectedLang}
              onChange={(e) => setSelectedLang(e.target.value)}
              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-amber-300 focus:border-amber-500 focus:outline-none"
            >
              <option value="all">All Languages</option>
              <option value="ur">Urdu 🇵🇰</option>
              <option value="en">English 🇬🇧</option>
              <option value="fr">French 🇫🇷</option>
              <option value="zh">Chinese 🇨🇳</option>
            </select>

            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center space-x-1 rounded-lg bg-amber-500/20 border border-amber-500/40 px-3 py-1.5 text-xs font-semibold text-amber-300 hover:bg-amber-500/30"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Word</span>
            </button>

            <button onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800">
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Leitner Box Progress Tracker */}
        <div className="grid grid-cols-5 gap-2 border-b border-slate-800 bg-[#050813] px-6 py-3">
          {boxCounts.map((count, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center rounded-lg bg-slate-900/50 p-2 border border-slate-800"
            >
              <span className="text-[10px] uppercase font-bold text-slate-400">Box {idx + 1}</span>
              <span className="text-sm font-bold text-amber-400">{count}</span>
              <span className="text-[9px] text-slate-500">
                {idx === 0 ? 'Daily' : idx === 1 ? '3 Days' : idx === 2 ? '1 Week' : idx === 3 ? '2 Weeks' : 'Mastered'}
              </span>
            </div>
          ))}
        </div>

        {/* Card Body */}
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          {isLoading ? (
            <div className="flex flex-col items-center space-y-3">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-amber-500/20 border-t-amber-500"></div>
              <p className="text-xs text-slate-400">Loading SRS deck from database...</p>
            </div>
          ) : !currentItem ? (
            <div className="text-center space-y-3">
              <Sparkles className="mx-auto h-12 w-12 text-amber-400" />
              <h3 className="text-base font-bold text-slate-200">Deck Cleared for Now!</h3>
              <p className="text-xs text-slate-400 max-w-sm">
                You have reviewed all scheduled vocabulary items. Add new words or check back tomorrow as items transition to subsequent Leitner boxes.
              </p>
            </div>
          ) : (
            <div className="w-full max-w-md space-y-6">
              <div className="text-center text-xs text-slate-400">
                Card {currentIndex + 1} of {items.length} • Leitner Box {currentItem.box}
              </div>

              {/* Flashcard with Flip Animation */}
              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="group relative h-64 w-full cursor-pointer rounded-2xl border border-amber-500/30 bg-gradient-to-b from-[#0B1228] to-[#080D1D] p-6 shadow-2xl transition-all hover:border-amber-500/60 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded bg-amber-500/20 px-2 py-0.5 text-amber-300 font-bold uppercase">
                    {currentItem.language_code}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      speakText(currentItem.term, currentItem.language_code);
                    }}
                    className="flex items-center space-x-1 rounded-lg bg-cyan-950/50 border border-cyan-500/30 px-2.5 py-1 text-xs text-cyan-300 hover:bg-cyan-900/60"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>Pronounce</span>
                  </button>
                </div>

                <div className="text-center space-y-2">
                  <h3 className="text-3xl font-black text-amber-200">{currentItem.term}</h3>
                  {currentItem.phonetic && (
                    <p className="font-mono text-xs text-cyan-300">{currentItem.phonetic}</p>
                  )}

                  {isFlipped && (
                    <div className="pt-4 border-t border-slate-800 animate-fade-in space-y-1">
                      <p className="text-lg font-bold text-slate-100">{currentItem.translation}</p>
                      {currentItem.example_sentence && (
                        <p className="text-xs text-slate-400 italic">"{currentItem.example_sentence}"</p>
                      )}
                    </div>
                  )}
                </div>

                <div className="text-center text-[11px] text-slate-500">
                  {isFlipped ? 'Click to hide definition' : 'Click card to reveal definition'}
                </div>
              </div>

              {/* Leitner Rating Buttons */}
              {isFlipped && (
                <div className="grid grid-cols-4 gap-2 animate-fade-in">
                  <button
                    onClick={() => handleReview(1)}
                    className="rounded-xl border border-red-500/30 bg-red-950/20 py-2.5 text-center hover:bg-red-900/40 transition-colors"
                  >
                    <span className="block text-xs font-bold text-red-400">Forgot</span>
                    <span className="text-[10px] text-slate-400">Box 1</span>
                  </button>

                  <button
                    onClick={() => handleReview(3)}
                    className="rounded-xl border border-amber-500/30 bg-amber-950/20 py-2.5 text-center hover:bg-amber-900/40 transition-colors"
                  >
                    <span className="block text-xs font-bold text-amber-400">Hard</span>
                    <span className="text-[10px] text-slate-400">Repeat</span>
                  </button>

                  <button
                    onClick={() => handleReview(4)}
                    className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 py-2.5 text-center hover:bg-emerald-900/40 transition-colors"
                  >
                    <span className="block text-xs font-bold text-emerald-400">Good</span>
                    <span className="text-[10px] text-slate-400">+1 Box</span>
                  </button>

                  <button
                    onClick={() => handleReview(5)}
                    className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 py-2.5 text-center hover:bg-cyan-900/40 transition-colors"
                  >
                    <span className="block text-xs font-bold text-cyan-400">Easy</span>
                    <span className="text-[10px] text-slate-400">Master</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Add Word Modal Drawer */}
        {showAddModal && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/80 p-4">
            <div className="w-full max-w-md rounded-2xl border border-amber-500/40 bg-[#0B1124] p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="font-bold text-slate-100 text-sm">Add New Word to Leitner Deck</h3>
                <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleAddWord} className="space-y-3">
                <div>
                  <label className="text-xs text-slate-400">Language:</label>
                  <select
                    value={newLangCode}
                    onChange={(e) => setNewLangCode(e.target.value)}
                    className="w-full mt-1 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-slate-200"
                  >
                    <option value="ur">Urdu</option>
                    <option value="en">English</option>
                    <option value="fr">French</option>
                    <option value="zh">Chinese</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-slate-400">Term / Word:</label>
                  <input
                    type="text"
                    required
                    value={newTerm}
                    onChange={(e) => setNewTerm(e.target.value)}
                    placeholder="e.g. نفاست"
                    className="w-full mt-1 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-slate-200"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-400">Phonetic / Transliteration:</label>
                  <input
                    type="text"
                    value={newPhonetic}
                    onChange={(e) => setNewPhonetic(e.target.value)}
                    placeholder="e.g. Nifasat"
                    className="w-full mt-1 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-slate-200"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-400">Translation / Definition:</label>
                  <input
                    type="text"
                    required
                    value={newTranslation}
                    onChange={(e) => setNewTranslation(e.target.value)}
                    placeholder="e.g. Refinement, elegance, delicacy"
                    className="w-full mt-1 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-slate-200"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-400">Example Sentence (Optional):</label>
                  <input
                    type="text"
                    value={newExample}
                    onChange={(e) => setNewExample(e.target.value)}
                    placeholder="e.g. ان کی گفتگو میں نفاست نمایاں تھی۔"
                    className="w-full mt-1 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-slate-200"
                  />
                </div>

                <div className="flex justify-end space-x-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="rounded-lg border border-slate-800 px-3 py-1.5 text-xs text-slate-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-amber-500 px-4 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-400"
                  >
                    Add to Box 1
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
