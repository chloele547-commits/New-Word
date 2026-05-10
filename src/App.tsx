/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { VOCABULARY_DATA, Category, Word } from './data/vocabulary';
import { Flashcard } from './components/Flashcard';
import { MCQ } from './components/MCQ';
import { TypingQuiz } from './components/TypingQuiz';
import { MatchingQuiz } from './components/MatchingQuiz';
import { GameMode } from './types';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [gameMode, setGameMode] = useState<GameMode | null>(null);
  const [gameState, setGameState] = useState({
    currentIndex: 0,
    score: 0,
    shuffledWords: [] as Word[],
  });

  const handleSelectCategory = (cat: Category) => {
    setSelectedCategory(cat);
    setGameMode(null);
  };

  const startMode = (mode: GameMode) => {
    setGameMode(mode);
    setGameState({
      currentIndex: 0,
      score: 0,
      shuffledWords: [...selectedCategory!.words].sort(() => Math.random() - 0.5),
    });
  };

  const handleCorrect = () => {
    setGameState(prev => ({
      ...prev,
      score: prev.score + 1,
      currentIndex: prev.currentIndex + 1
    }));
  };

  const handleIncorrect = () => {
    setGameState(prev => ({
      ...prev,
      currentIndex: prev.currentIndex + 1
    }));
  };

  const isFinished = selectedCategory && gameState.currentIndex >= selectedCategory.words.length;

  const renderGame = () => {
    if (!selectedCategory || !gameMode) return null;

    if (isFinished) {
      return (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-8 py-12"
        >
          <div className="relative inline-block">
            <Icons.Trophy className="w-24 h-24 text-yellow-500 mx-auto" />
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 border-4 border-dashed border-yellow-200 rounded-full -m-4" 
            />
          </div>
          <div className="space-y-2">
            <h2 className="text-4xl font-black text-slate-800">Excellent Work!</h2>
            <p className="text-slate-500 text-lg">You've completed the {selectedCategory.title} module.</p>
          </div>
          <div className="bg-slate-50 p-6 rounded-3xl inline-block px-12 border-2 border-slate-100">
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Final Score</p>
            <p className="text-5xl font-black text-indigo-600">{gameState.score} / {selectedCategory.words.length}</p>
          </div>
          <div className="flex justify-center gap-4">
            <button 
              onClick={() => setSelectedCategory(null)}
              className="px-8 py-4 bg-white border-2 border-slate-200 rounded-2xl font-bold text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Back to Topics
            </button>
            <button 
              onClick={() => startMode(gameMode)}
              className="px-8 py-4 bg-indigo-600 rounded-2xl font-bold text-white shadow-xl shadow-indigo-200 hover:bg-indigo-500 transition-colors"
            >
              Try Again
            </button>
          </div>
        </motion.div>
      );
    }

    const currentWord = gameState.shuffledWords[gameState.currentIndex];

    switch(gameMode) {
      case 'LEARN':
        return <Flashcard words={gameState.shuffledWords} onFinish={() => setGameState(s => ({ ...s, currentIndex: selectedCategory.words.length }))} />;
      case 'QUIZ_MCQ':
        return <MCQ word={currentWord} allWords={selectedCategory.words} onCorrect={handleCorrect} onIncorrect={handleIncorrect} />;
      case 'QUIZ_TYPE':
        return <TypingQuiz word={currentWord} onCorrect={handleCorrect} onIncorrect={handleIncorrect} />;
      case 'QUIZ_MATCH':
        return <MatchingQuiz words={selectedCategory.words} onFinish={(score) => setGameState(s => ({ ...s, score, currentIndex: selectedCategory.words.length }))} />;
      default:
        return <div>Mode not implemented</div>;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-xl border-b border-slate-100 z-50 flex items-center px-6 justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setSelectedCategory(null)}>
          <div className="p-2 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-200">
            <Icons.Sparkles className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-black text-slate-800 tracking-tight">VocabMaster</h1>
        </div>
        {selectedCategory && (
          <div className="flex items-center gap-2 text-slate-400 text-sm font-bold bg-slate-100 py-1.5 px-4 rounded-full">
            <Icons.BookOpen className="w-4 h-4" />
            {selectedCategory.title}
          </div>
        )}
      </header>

      <main className="max-w-5xl mx-auto pt-24 pb-12 px-6">
        <AnimatePresence mode="wait">
          {!selectedCategory ? (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-10"
            >
              <div className="space-y-2">
                <h2 className="text-4xl font-black text-slate-800">Choose your path</h2>
                <p className="text-slate-500">Pick a category to start building your vocabulary.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {VOCABULARY_DATA.map((cat) => {
                  const IconComp = (Icons as any)[cat.icon] || Icons.HelpCircle;
                  return (
                    <motion.div
                      key={cat.id}
                      whileHover={{ scale: 1.03, y: -5 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleSelectCategory(cat)}
                      className="group p-6 bg-white rounded-[2rem] border-2 border-slate-100 shadow-xl shadow-slate-200/50 cursor-pointer hover:border-indigo-200 hover:shadow-indigo-100/50 transition-all duration-300"
                    >
                      <div className="w-14 h-14 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-center justify-center mb-6 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
                        <IconComp className="w-7 h-7" />
                      </div>
                      <h3 className="text-xl font-black text-slate-800 mb-2 truncate">{cat.title}</h3>
                      <p className="text-slate-500 text-sm leading-relaxed mb-6 line-clamp-2">{cat.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{cat.words.length} Words</span>
                        <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                          <Icons.ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-white" />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ) : !gameMode ? (
            <motion.div
              key="modes"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-10"
            >
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setSelectedCategory(null)}
                  className="p-3 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-colors text-slate-400"
                >
                  <Icons.ArrowLeft className="w-5 h-5" />
                </button>
                <div>
                  <h2 className="text-4xl font-black text-slate-800">{selectedCategory.title}</h2>
                  <p className="text-slate-500">Master {selectedCategory.words.length} words through interactive exercises.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ModeButton 
                  mode="LEARN" 
                  title="Flashcards" 
                  desc="Learn the definitions and pronunciation through simple cards."
                  icon={<Icons.Book className="w-6 h-6" />}
                  color="indigo"
                  onClick={() => startMode('LEARN')}
                />
                <ModeButton 
                  mode="QUIZ_MCQ" 
                  title="Word Quiz" 
                  desc="Multiple choice questions to test your fast recognition."
                  icon={<Icons.Target className="w-6 h-6" />}
                  color="emerald"
                  onClick={() => startMode('QUIZ_MCQ')}
                />
                <ModeButton 
                  mode="QUIZ_MATCH" 
                  title="Matching" 
                  desc="Connect English words with their correct translations."
                  icon={<Icons.Layers className="w-6 h-6" />}
                  color="amber"
                  onClick={() => startMode('QUIZ_MATCH')}
                />
                <ModeButton 
                  mode="QUIZ_TYPE" 
                  title="Master Speller" 
                  desc="Type the words correctly to prove your mastery."
                  icon={<Icons.Keyboard className="w-6 h-6" />}
                  color="rose"
                  onClick={() => startMode('QUIZ_TYPE')}
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="game"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-xl mx-auto bg-white rounded-[3rem] p-8 border-2 border-slate-100 shadow-2xl shadow-slate-200/50"
            >
              <div className="flex justify-between items-center mb-8 border-b border-slate-100 pb-6">
                <button 
                  onClick={() => setGameMode(null)}
                  className="px-4 py-2 text-sm font-bold text-slate-400 hover:text-slate-600 flex items-center gap-1 group"
                >
                  <Icons.X className="w-4 h-4 group-hover:rotate-90 transition-transform" />
                  Exit Game
                </button>
                {!isFinished && (
                  <div className="text-right">
                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Efficiency</p>
                    <p className="text-xl font-black text-indigo-600">{Math.round((gameState.score / (gameState.currentIndex || 1)) * 100)}%</p>
                  </div>
                )}
              </div>

              {renderGame()}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function ModeButton({ title, desc, icon, color, onClick }: any) {
  const colors = {
    indigo: "bg-indigo-50 text-indigo-600 border-indigo-100 hover:bg-indigo-600 hover:text-white",
    emerald: "bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-600 hover:text-white",
    amber: "bg-amber-50 text-amber-600 border-amber-100 hover:bg-amber-600 hover:text-white",
    rose: "bg-rose-50 text-rose-600 border-rose-100 hover:bg-rose-600 hover:text-white",
  }[color as 'indigo' | 'emerald' | 'amber' | 'rose'];

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="group flex items-start gap-5 p-8 bg-white border-2 border-slate-100 rounded-3xl text-left transition-all hover:border-slate-300 hover:shadow-xl hover:shadow-slate-100"
    >
      <div className={`w-14 h-14 shrink-0 border rounded-2xl flex items-center justify-center transition-all duration-500 ${colors}`}>
        {icon}
      </div>
      <div>
        <h3 className="text-xl font-black text-slate-800 mb-1">{title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
      </div>
    </motion.button>
  );
}

