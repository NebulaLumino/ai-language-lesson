'use client';
import { useState } from 'react';

const LANGUAGES = ['Spanish', 'Mandarin Chinese', 'Japanese', 'Korean', 'French', 'German', 'Italian', 'Portuguese', 'Arabic', 'Russian', 'Hindi', 'Dutch', 'Swedish', 'Turkish', 'Vietnamese', 'Thai'];
const PROFICIENCIES = ['Complete Beginner (A1)', 'Elementary (A2)', 'Intermediate (B1)', 'Upper-Intermediate (B2)', 'Advanced (C1)', 'Fluent / Near-Native (C2)'];
const GOALS = ['Travel & Basic Communication', 'Business & Professional', 'Academic Research & Study', 'Cultural Appreciation & Literature', 'Immigration & Citizenship', 'Daily Life & Integration', 'Reading & Translation Skills'];

export default function LanguageLesson() {
  const [language, setLanguage] = useState('');
  const [proficiency, setProficiency] = useState('');
  const [goal, setGoal] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!language || !proficiency) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `You are an expert language teacher and immersion specialist. Generate a comprehensive language learning lesson plan and immersion guide.

**Target Language:** ${language}
**Current Proficiency Level:** ${proficiency}
**Learning Goal:** ${goal || 'General proficiency and fluency'}

Provide a detailed guide in markdown format:

## 📚 Personalized Lesson Plan (4 Weeks)
Week-by-week structured lesson plan to progress from ${proficiency} to the next level in ${language}:
- Week 1: Core vocabulary and basic grammar foundations
- Week 2: Sentence structures and practical phrases
- Week 3: Listening comprehension and speaking practice
- Week 4: Reading, writing, and fluency consolidation
- Daily practice schedule (time per day recommended)

## 🎯 Key Grammar Concepts for ${language}
Essential grammar points to master at ${proficiency} level:
- Most important verb conjugations
- Essential noun cases/genders
- Sentence structure rules
- Common patterns and exceptions

## 🗣️ Must-Know Vocabulary Sets
Top 50 essential words/phrases at ${proficiency} level:
- Everyday greetings and politeness expressions
- Numbers, time, and dates
- Food, travel, and shopping vocabulary
- Work/business essential vocabulary

## 🎧 Immersion Strategy
Full immersion techniques for learning ${language}:
- Best podcasts and YouTube channels
- Movies and TV shows at your level
- Music recommendations with lyrics study
- ${language}-only social media accounts to follow
- Language exchange apps and partners

## 📱 Best Apps & Tools
Recommended tools for ${language} learning:
- Flashcard apps (Anki settings for ${language})
- Grammar reference resources
- Dictionary recommendations
- Writing correction tools
- Speech practice apps

## 💬 Practice Conversation Scenarios
Role-play scenarios to practice ${language} speaking:
- Ordering food and restaurant conversations
- Asking for directions and transportation
- Shopping and bargaining
- Making appointments and calls
- Business introductions

## ⚠️ Common Mistakes to Avoid
Top errors learners of ${language} make and how to avoid them

## 📈 Progress Tracking
How to measure your ${language} learning progress and know when to advance to the next level

Format with clear markdown headers, bullet points, and emoji.`
        })
      });
      const data = await res.json();
      setOutput(data.output || 'No output generated.');
    } catch { setOutput('Error generating report. Please try again.'); }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="text-5xl mb-3">🗣️</div>
          <h1 className="text-3xl font-bold text-red-400 mb-2">AI Language Learning Lesson Plan</h1>
          <p className="text-gray-400">Personalized lesson plan, vocabulary, and immersion guide for any language</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-6 space-y-5">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Target Language</label>
              <select value={language} onChange={e => setLanguage(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-red-500">
                <option value="">Select language...</option>
                {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Current Proficiency</label>
              <select value={proficiency} onChange={e => setProficiency(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-red-500">
                <option value="">Select proficiency...</option>
                {PROFICIENCIES.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Learning Goal</label>
              <select value={goal} onChange={e => setGoal(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-red-500">
                <option value="">Select goal...</option>
                {GOALS.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <button onClick={generate} disabled={loading || !language || !proficiency}
              className="w-full bg-red-600 hover:bg-red-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold py-3 rounded-xl transition-colors">
              {loading ? '⏳ Generating...' : '🗣️ Generate Lesson Plan'}
            </button>
          </div>
          <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-red-300 mb-4">📄 Lesson Plan</h2>
            {loading && <div className="flex items-center justify-center h-64 text-gray-400"><div className="text-center"><div className="animate-spin text-3xl mb-3">⚙️</div><p>Generating your lesson plan...</p></div></div>}
            {!loading && !output && <div className="flex items-center justify-center h-64 text-gray-500"><p>Your lesson plan will appear here</p></div>}
            {output && <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap overflow-auto max-h-[600px]">{output}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
