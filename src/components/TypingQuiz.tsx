import React from 'react';
import { motion } from 'motion/react';
import { Word } from '../data/vocabulary';
import { Check, X } from 'lucide-react';

interface TypingQuizProps {
  word: Word;
  onCorrect: () => void;
  onIncorrect: () => void;
}

export const TypingQuiz: React.FC<TypingQuizProps> = ({ word, onCorrect, onIncorrect }) => {
  const [input, setInput] = React.useState('');
  const [status, setStatus] = React.useState<'idle' | 'correct' | 'incorrect'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== 'idle') return;

    if (input.toLowerCase().trim() === word.word.toLowerCase().trim()) {
      setStatus('correct');
      setTimeout(onCorrect, 1000);
    } else {
      setStatus('incorrect');
      setTimeout(() => {
        setStatus('idle');
        setInput('');
        onIncorrect();
      }, 1500);
    }
  };

  return (
    <div className="space-y-8 py-4">
      <div className="text-center space-y-4">
        <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider">How do you spell...?</h3>
        <h2 className="text-3xl font-bold text-slate-800">"{word.translation}"</h2>
        <p className="text-slate-500 italic">Example: {word.example.replace(new RegExp(word.word, 'gi'), '_____')}</p>
      </div>

      <form onSubmit={handleSubmit} className="relative max-w-sm mx-auto">
        <input
          autoFocus
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={status !== 'idle'}
          placeholder="Type the word in English..."
          className={`
            w-full p-4 rounded-xl text-center text-2xl font-bold border-4 outline-none transition-all
            ${status === 'correct' ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : ''}
            ${status === 'incorrect' ? 'border-rose-500 bg-rose-50 text-rose-700 animate-shake' : ''}
            ${status === 'idle' ? 'border-slate-200 focus:border-indigo-500' : ''}
          `}
        />
        <div className="absolute right-4 top-1/2 -translate-y-1/2">
          {status === 'correct' && <Check className="text-emerald-500" />}
          {status === 'incorrect' && <X className="text-rose-500" />}
        </div>
        <button type="submit" className="hidden">Submit</button>
      </form>

      <div className="text-center">
        <p className="text-xs text-slate-400">Press Enter to check</p>
      </div>
    </div>
  );
};
