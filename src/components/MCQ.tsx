import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Word } from '../data/vocabulary';
import { Check, X, RotateCcw } from 'lucide-react';

interface MCQProps {
  word: Word;
  allWords: Word[];
  onCorrect: () => void;
  onIncorrect: () => void;
}

export const MCQ: React.FC<MCQProps> = ({ word, allWords, onCorrect, onIncorrect }) => {
  const [selected, setSelected] = React.useState<string | null>(null);
  const [isLocked, setIsLocked] = React.useState(false);

  // Generate options
  const options = React.useMemo(() => {
    const distractors = allWords
      .filter(w => w.id !== word.id)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
    return [...distractors, word].sort(() => 0.5 - Math.random());
  }, [word, allWords]);

  const handleSelect = (id: string) => {
    if (isLocked) return;
    setSelected(id);
    setIsLocked(true);
    if (id === word.id) {
      setTimeout(onCorrect, 1000);
    } else {
      setTimeout(onIncorrect, 1500);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider">What is the translation for?</h3>
        <h2 className="text-4xl font-bold text-slate-800">{word.word}</h2>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {options.map((option) => (
          <motion.button
            key={option.id}
            whileHover={!isLocked ? { scale: 1.02 } : {}}
            whileTap={!isLocked ? { scale: 0.98 } : {}}
            onClick={() => handleSelect(option.id)}
            disabled={isLocked}
            className={`
              w-full p-4 rounded-xl text-left border-2 transition-all duration-300 flex items-center justify-between
              ${selected === option.id 
                ? (option.id === word.id ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-rose-50 border-rose-500 text-rose-700')
                : (isLocked && option.id === word.id ? 'border-emerald-500 bg-emerald-50' : 'border-slate-100 hover:border-indigo-400 text-slate-700')
              }
            `}
          >
            <span className="text-lg font-medium">{option.translation}</span>
            {selected === option.id && (
              option.id === word.id ? <Check className="w-6 h-6" /> : <X className="w-6 h-6" />
            )}
            {isLocked && option.id === word.id && selected !== option.id && (
              <Check className="w-6 h-6 opacity-50" />
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
};
