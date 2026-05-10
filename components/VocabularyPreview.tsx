import React, { useState } from 'react';
import { Word, Category, VOCABULARY_DATA } from '@/data/vocabulary';

export const VocabularyPreview: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>(VOCABULARY_DATA[0].id);
  
  const currentCategory = VOCABULARY_DATA.find(cat => cat.id === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-2">Vocabulary Learning</h1>
          <p className="text-xl text-gray-600">Master new words with our comprehensive food vocabulary guide</p>
        </div>

        {/* Category Navigation */}
        <div className="mb-8 flex flex-wrap gap-3">
          {VOCABULARY_DATA.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2 rounded-lg font-semibold transition-all duration-200 ${
                selectedCategory === category.id
                  ? 'bg-indigo-600 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Current Category Section */}
        {currentCategory && (
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">{currentCategory.title}</h2>
              <p className="text-gray-600 text-lg">{currentCategory.description}</p>
            </div>

            {/* Words Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentCategory.words.map((word: Word) => (
                <div
                  key={word.id}
                  className="bg-gradient-to-br from-indigo-50 to-blue-50 border-2 border-indigo-200 rounded-lg p-6 hover:shadow-lg transition-shadow duration-200"
                >
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-indigo-600">{word.word}</h3>
                    <p className="text-sm text-gray-500 mt-1">ID: {word.id}</p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <span className="text-xs font-semibold text-gray-500 uppercase">Translation</span>
                      <p className="text-gray-700 font-medium">{word.translation}</p>
                    </div>

                    <div>
                      <span className="text-xs font-semibold text-gray-500 uppercase">Definition</span>
                      <p className="text-gray-700 text-sm">{word.definition}</p>
                    </div>

                    <div>
                      <span className="text-xs font-semibold text-gray-500 uppercase">Example</span>
                      <p className="text-gray-700 text-sm italic">"{word.example}"</p>
                    </div>
                  </div>

                  {word.image && (
                    <div className="mt-4">
                      <img src={word.image} alt={word.word} className="w-full h-32 object-cover rounded" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-gray-600">
                <span className="font-semibold text-gray-800">{currentCategory.words.length}</span> words in this category
              </p>
            </div>
          </div>
        )}

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-500 text-sm font-semibold">Total Categories</p>
            <p className="text-4xl font-bold text-indigo-600">{VOCABULARY_DATA.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-500 text-sm font-semibold">Total Words</p>
            <p className="text-4xl font-bold text-indigo-600">
              {VOCABULARY_DATA.reduce((sum, cat) => sum + cat.words.length, 0)}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-500 text-sm font-semibold">Current Category</p>
            <p className="text-4xl font-bold text-indigo-600">{currentCategory?.words.length || 0}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VocabularyPreview;
