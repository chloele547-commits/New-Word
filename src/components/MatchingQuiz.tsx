import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Word } from '../data/vocabulary';
import { Check, X } from 'lucide-react';

interface MatchingQuizProps {
  words: Word[];
  onFinish: (score: number) => void;
}

export const MatchingQuiz: React.FC<MatchingQuizProps> = ({ words, onFinish }) => {
  const [selectedWord, setSelectedWord] = React.useState<string | null>(null);
  const [selectedTranslation, setSelectedTranslation] = React.useState<string | null>(null);
  const [matches, setMatches] = React.useState<string[]>([]);
  const [misses, setMisses] = React.useState<number>(0);

  const pool = React.useMemo(() => {
    const english = words.map(w => ({ id: w.id, text: w.word, type: 'en' as const })).sort(() => Math.random() - 0.5);
    const vietnamese = words.map(w => ({ id: w.id, text: w.translation, type: 'vn' as const })).sort(() => Math.random() - 0.5);
    return { english, vietnamese };
  }, [words]);

  React.useEffect(() => {
    if (selectedWord && selectedTranslation) {
      if (selectedWord === selectedTranslation) {
        setMatches(prev => [...prev, selectedWord]);
        setSelectedWord(null);
        setSelectedTranslation(null);
      } else {
        setMisses(m => m + 1);
        setTimeout(() => {
          setSelectedWord(null);
          setSelectedTranslation(null);
        }, 500);
      }
    }
  }, [selectedWord, selectedTranslation]);

  React.useEffect(() => {
    if (matches.length === words.length) {
      setTimeout(() => onFinish(Math.max(0, words.length * 10 - misses * 5)), 1000);
    }
  }, [matches, words, onFinish, misses]);

  return (
    <div className="grid grid-cols-2 gap-8 py-4">
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-slate-400 uppercase text-center mb-4">English</h3>
        {pool.english.map(item => (
          <motion.button
            key={item.id}
            onClick={() => !matches.includes(item.id) && setSelectedWord(item.id)}
            className={`
              w-full p-4 rounded-xl text-center font-bold border-2 transition-all
              ${matches.includes(item.id) ? 'opacity-0 pointer-events-none' : ''}
              ${selectedWord === item.id ? 'border-indigo-500 bg-indigo-50 text-indigo-700 scale-105' : 'border-slate-100 hover:border-slate-300 text-slate-600'}
            `}
          >
            {item.text}
          </motion.button>
        ))}
      </div>

      <div className="space-y-3">
        <h3 className="text-xs font-bold text-slate-400 uppercase text-center mb-4">Vietnamese</h3>
        {pool.vietnamese.map(item => (
          <motion.button
            key={item.id}
            onClick={() => !matches.includes(item.id) && setSelectedTranslation(item.id)}
            className={`
              w-full p-4 rounded-xl text-center font-bold border-2 transition-all
              ${matches.includes(item.id) ? 'opacity-0 pointer-events-none' : ''}
              ${selectedTranslation === item.id ? 'border-indigo-500 bg-indigo-50 text-indigo-700 scale-105' : 'border-slate-100 hover:border-slate-300 text-slate-600'}
            `}
          >
            {item.text}
          </motion.button>
        ))}
      </div>
    </div>
  );
};
