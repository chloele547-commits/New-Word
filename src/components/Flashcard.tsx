import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Word } from '../data/vocabulary';
import { BookOpen, Volume2, ArrowRight, ArrowLeft } from 'lucide-react';

interface FlashcardProps {
  words: Word[];
  onFinish: () => void;
}

export const Flashcard: React.FC<FlashcardProps> = ({ words, onFinish }) => {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isFlipped, setIsFlipped] = React.useState(false);

  const handleNext = () => {
    if (currentIndex < words.length - 1) {
      setCurrentIndex(c => c + 1);
      setIsFlipped(false);
    } else {
      onFinish();
    }
  };

  const currentWord = words[currentIndex];

  return (
    <div className="space-y-8 py-4">
      <div className="flex justify-between items-center text-slate-400 px-2">
        <span className="text-sm font-medium">Card {currentIndex + 1} of {words.length}</span>
        <div className="flex bg-slate-100 rounded-full h-2 w-32 overflow-hidden">
          <div 
            className="bg-indigo-500 h-full transition-all duration-500" 
            style={{ width: `${((currentIndex + 1) / words.length) * 100}%` }}
          />
        </div>
      </div>

      <div 
        className="relative h-80 w-full"
        style={{ perspective: '1000px' }}
      >
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ type: 'spring', damping: 20, stiffness: 100 }}
          className="w-full h-full relative cursor-pointer"
          style={{ transformStyle: 'preserve-3d' }}
          onClick={() => setIsFlipped(!isFlipped)}
        >
          {/* Front */}
          <div 
            className="absolute inset-0 bg-white border-2 border-slate-100 rounded-3xl shadow-xl shadow-slate-200/50 flex flex-col items-center justify-center p-8 text-center"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <BookOpen className="w-12 h-12 text-indigo-200 mb-6" />
            <h2 className="text-5xl font-black text-slate-800 tracking-tight">{currentWord.word}</h2>
            <p className="mt-4 text-slate-400 text-sm italic">Click to reveal translation</p>
          </div>

          {/* Back */}
          <div 
            className="absolute inset-0 bg-indigo-600 rounded-3xl shadow-xl flex flex-col items-center justify-center p-8 text-center text-white"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <h2 className="text-4xl font-bold mb-4">{currentWord.translation}</h2>
            <div className="space-y-4 max-w-xs">
              <p className="text-indigo-100 text-sm leading-relaxed">
                <span className="font-bold text-white block mb-1">Definition:</span>
                {currentWord.definition}
              </p>
              <p className="text-indigo-100 text-sm bg-black/10 p-3 rounded-xl italic">
                "{currentWord.example}"
              </p>
            </div>
            <p className="mt-6 text-indigo-300 text-xs">Click to flip back</p>
          </div>
        </motion.div>
      </div>

      <div className="flex justify-center gap-4">
         {currentIndex > 0 && (
            <button 
              onClick={() => { setCurrentIndex(c => c - 1); setIsFlipped(false); }}
              className="p-4 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-all"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
         )}
        <button 
          onClick={handleNext}
          className="px-10 py-4 bg-indigo-600 text-white rounded-full font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-500 hover:-translate-y-1 transition-all flex items-center gap-2"
        >
          {currentIndex === words.length - 1 ? 'Finish Study' : 'Next Word'}
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
