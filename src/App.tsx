/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  BookOpen, 
  Volume2, 
  Sparkles, 
  Award, 
  WifiOff, 
  Heart, 
  ChevronDown, 
  Play, 
  Pause, 
  CheckCircle2, 
  Menu, 
  X, 
  Download, 
  HelpCircle, 
  Mail, 
  MessageCircle, 
  ArrowRight,
  ShieldCheck,
  Smartphone,
  Globe
} from 'lucide-react';
import heroBannerImg from './assets/images/farsi_joon_hero_banner_1796026684584.jpg';
import alphabetCardImg from './assets/images/farsi_joon_alphabet_card_1796026684697.jpg';
import appPreviewImg from './assets/images/farsi_joon_app_preview_1796026683756.jpg';
import audioStoriesImg from './assets/images/farsi_joon_audio_stories_1796026684049.jpg';
import founderPortraitImg from './assets/images/founder_portrait_edited_1796049875199.jpg';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'alphabet' | 'vocabulary' | 'stories' | 'quizzes'>('alphabet');
  
  // Audio player state
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState('The Nightingale & The Rose (Classic Tale)');
  const [quizSelected, setQuizSelected] = useState<string | null>(null);
  const [quizResult, setQuizResult] = useState<string | null>(null);

  const handleQuizAnswer = (option: string) => {
    setQuizSelected(option);
    if (option === 'Hello') {
      setQuizResult('Correct! «سلام» (Salam) means Hello.');
    } else {
      setQuizResult('Not quite! «سلام» means Hello. Try again!');
    }
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-slate-900 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Top Navigation Bar adhering strictly to Top Bar Contract */}
      <header className="sticky top-0 z-50 bg-[#faf8f5]/90 backdrop-blur-md border-b border-amber-900/10 px-6 lg:px-12 py-4 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a href="index.html" className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-[#0d5c5f] whitespace-nowrap shrink-0 group">
          <div className="w-9 h-9 rounded-xl bg-[#0d5c5f] text-[#faf8f5] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 text-[#f6b352]" />
          </div>
          <span className="font-extrabold text-2xl tracking-tight">Farsi-Joon</span>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-700">
          <a href="#about" className="hover:text-[#0d5c5f] transition-colors whitespace-nowrap shrink-0">About</a>
          <a href="#experience" className="hover:text-[#0d5c5f] transition-colors whitespace-nowrap shrink-0">Learning Experience</a>
          <a href="#audio" className="hover:text-[#0d5c5f] transition-colors whitespace-nowrap shrink-0">Audio Stories</a>
          <a href="culture.html" className="text-[#0d5c5f] font-bold transition-colors whitespace-nowrap shrink-0">Cultural Initiative</a>
          <a href="#founder" className="hover:text-[#0d5c5f] transition-colors whitespace-nowrap shrink-0">Founder</a>
          <a href="#why-us" className="hover:text-[#0d5c5f] transition-colors whitespace-nowrap shrink-0">Why Farsi-Joon</a>
          <a href="#faq" className="hover:text-[#0d5c5f] transition-colors whitespace-nowrap shrink-0">FAQ</a>
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a 
            href="#download" 
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-[#0d5c5f] hover:bg-[#09484b] rounded-xl shadow-sm hover:shadow transition-all whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4 text-[#f6b352]" />
            <span>Download App</span>
          </a>
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-[#0d5c5f]"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[73px] bg-[#faf8f5] border-b border-amber-900/10 p-6 shadow-xl z-40 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200">
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold text-slate-800 py-2 border-b border-slate-200">About</a>
          <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold text-slate-800 py-2 border-b border-slate-200">Learning Experience</a>
          <a href="#audio" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold text-slate-800 py-2 border-b border-slate-200">Audio Stories</a>
          <a href="#founder" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold text-slate-800 py-2 border-b border-slate-200">Founder</a>
          <a href="#why-us" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold text-slate-800 py-2 border-b border-slate-200">Why Farsi-Joon</a>
          <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold text-slate-800 py-2 border-b border-slate-200">FAQ</a>
          <a href="#download" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-white bg-[#0d5c5f] rounded-xl shadow-md mt-2">
            <Download className="w-4 h-4 text-[#f6b352]" />
            <span>Download App</span>
          </a>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-32 px-6 lg:px-12 bg-gradient-to-b from-[#faf8f5] via-[#f5ede4] to-[#faf8f5]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#0d5c5f]/10 text-[#0d5c5f] rounded-full text-xs font-bold tracking-wide w-fit">
              <Sparkles className="w-3.5 h-3.5 text-[#e88846]" />
              <span>For the Global Persian Diaspora</span>
            </div>
            
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
              Your Roots. <br />
              <span className="text-[#0d5c5f]">Your Language.</span> <br />
              Your Story.
            </h1>

            <p className="text-lg lg:text-xl text-slate-700 max-w-2xl leading-relaxed">
              Reconnect with the richness of Persian heritage. Farsi-Joon is your joyful, welcoming companion for learning reading, writing, and authentic conversation — wherever you call home.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a 
                href="#download"
                className="flex items-center gap-3 bg-[#0d5c5f] hover:bg-[#09484b] text-white px-8 py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
              >
                <div className="w-7 h-7 bg-white/10 rounded-lg flex items-center justify-center">
                  <Download className="w-4 h-4 text-[#f6b352]" />
                </div>
                <div className="text-left">
                  <div className="text-[10px] uppercase tracking-wider opacity-80 font-medium">Get it on</div>
                  <div className="text-base font-extrabold -mt-0.5">Google Play</div>
                </div>
              </a>

              <div className="flex items-center gap-3 px-4 py-3 bg-white/80 border border-amber-900/10 rounded-2xl shadow-sm">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-[#f26b5b] text-white font-bold text-xs flex items-center justify-center border-2 border-white">آ</div>
                  <div className="w-8 h-8 rounded-full bg-[#f6b352] text-white font-bold text-xs flex items-center justify-center border-2 border-white">ب</div>
                  <div className="w-8 h-8 rounded-full bg-[#0d5c5f] text-white font-bold text-xs flex items-center justify-center border-2 border-white">پ</div>
                </div>
                <div className="text-xs font-semibold text-slate-700">
                  <span className="text-[#0d5c5f] font-bold">4.9 ★</span> Rated by diaspora families worldwide
                </div>
              </div>
            </div>

            <div className="text-xs text-slate-500 pt-2 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#0d5c5f]" />
              <span>20 free offline lessons · Zero ads during learning · Optional cloud sync</span>
            </div>
          </div>

          <div className="lg:col-span-5 relative flex justify-center">
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#0d5c5f]/20 via-[#f6b352]/20 to-[#f26b5b]/25 rounded-3xl blur-2xl -z-10"></div>
            <div className="relative w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
              <img 
                src={heroBannerImg} 
                alt="Farsi-Joon App Preview" 
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 lg:py-28 px-6 lg:px-12 bg-white border-y border-amber-900/10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-[#faf8f5]">
              <img 
                src={alphabetCardImg} 
                alt="Persian Alphabet Cards" 
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <div className="text-xs font-bold uppercase tracking-widest text-[#0d5c5f]">About Farsi-Joon</div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Bridging Generations Through the Beauty of Persian
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Language is the heartbeat of culture. For second and third-generation Persian diaspora youth and adults around the world, staying connected to grandparents, poetry, and heritage can feel challenging.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              <strong className="text-slate-900 font-bold">Farsi-Joon</strong> (affectionately named "Dear Farsi") is crafted with warmth and pedagogical care. We combine bite-sized alphabet lessons, captivating audio stories, vocabulary drills, and cultural wisdom into an intuitive experience designed specifically for heritage learners.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              <div className="p-4 bg-[#faf8f5] rounded-2xl border border-amber-900/10">
                <div className="text-2xl font-extrabold text-[#0d5c5f]">20</div>
                <div className="text-xs font-medium text-slate-600 mt-1">Offline Lessons</div>
              </div>
              <div className="p-4 bg-[#faf8f5] rounded-2xl border border-amber-900/10">
                <div className="text-2xl font-extrabold text-[#f26b5b]">3</div>
                <div className="text-xs font-medium text-slate-600 mt-1">Alphabet Modules</div>
              </div>
              <div className="p-4 bg-[#faf8f5] rounded-2xl border border-amber-900/10">
                <div className="text-2xl font-extrabold text-[#e88846]">4</div>
                <div className="text-xs font-medium text-slate-600 mt-1">Cultural Stories</div>
              </div>
              <div className="p-4 bg-[#faf8f5] rounded-2xl border border-amber-900/10">
                <div className="text-2xl font-extrabold text-[#0d5c5f]">Free</div>
                <div className="text-xs font-medium text-slate-600 mt-1">Zero Learning Ads</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Experience Section with Interactive Tabs */}
      <section id="experience" className="py-20 lg:py-28 px-6 lg:px-12 bg-[#faf8f5]">
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-4 mb-16">
          <div className="text-xs font-bold uppercase tracking-widest text-[#0d5c5f]">Curriculum & Features</div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            A Delightful Learning Journey
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl">
            Explore how Farsi-Joon transforms language learning into a rewarding, culturally rich daily habit.
          </p>

          {/* Interactive Feature Tabs */}
          <div className="flex flex-wrap justify-center gap-2 pt-6 bg-white p-2 rounded-2xl shadow-sm border border-amber-900/10">
            <button 
              onClick={() => setActiveTab('alphabet')}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'alphabet' ? 'bg-[#0d5c5f] text-white shadow' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Alphabet & Writing
            </button>
            <button 
              onClick={() => setActiveTab('vocabulary')}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'vocabulary' ? 'bg-[#0d5c5f] text-white shadow' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Vocabulary & Phrases
            </button>
            <button 
              onClick={() => setActiveTab('stories')}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'stories' ? 'bg-[#0d5c5f] text-white shadow' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Audio Stories & Poetry
            </button>
            <button 
              onClick={() => setActiveTab('quizzes')}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'quizzes' ? 'bg-[#0d5c5f] text-white shadow' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Interactive Quizzes
            </button>
          </div>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {activeTab === 'alphabet' && (
            <>
              <div className="lg:col-span-6 flex flex-col gap-6 text-left">
                <div className="w-12 h-12 rounded-2xl bg-[#0d5c5f]/10 text-[#0d5c5f] flex items-center justify-center font-bold text-xl">
                  آ
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Master the Persian Alphabet with Confidence</h3>
                <p className="text-slate-700 leading-relaxed">
                  Persian letters change shape depending on their position in a word (Isolated, Initial, Medial, Final). Farsi-Joon breaks down every letter with animated stroke orders, audio pronunciation by native speakers, and memorable mnemonic associations like <strong className="text-slate-900">«آ» (Alef - Anar / Pomegranate)</strong>.
                </p>
                <ul className="space-y-3 text-sm text-slate-700 font-medium">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0d5c5f] shrink-0" />
                    <span>Step-by-step finger tracing guide for correct writing</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0d5c5f] shrink-0" />
                    <span>Clear audio recordings for subtle vowel nuances</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0d5c5f] shrink-0" />
                    <span>Instant feedback on letter recognition</span>
                  </li>
                </ul>
              </div>
              <div className="lg:col-span-6">
                <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-white">
                  <img 
                    src={alphabetCardImg} 
                    alt="Alphabet Learning" 
                    className="w-full h-auto object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </>
          )}

          {activeTab === 'vocabulary' && (
            <>
              <div className="lg:col-span-6 flex flex-col gap-6 text-left">
                <div className="w-12 h-12 rounded-2xl bg-[#f26b5b]/10 text-[#f26b5b] flex items-center justify-center font-bold text-xl">
                  ک
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Everyday Vocabulary & Family Phrases</h3>
                <p className="text-slate-700 leading-relaxed">
                  Learn practical words you can use right away with family and friends. From greeting elders with respect (<span className="font-semibold text-[#0d5c5f]">«روز بخیر»</span>) to sharing warm compliments and food terms at family dinners.
                </p>
                <ul className="space-y-3 text-sm text-slate-700 font-medium">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#f26b5b] shrink-0" />
                    <span>20 structured offline lessons covering everyday diaspora life</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#f26b5b] shrink-0" />
                    <span>Smart Leitner spaced-repetition review for long-term memory</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#f26b5b] shrink-0" />
                    <span>Local pronunciation practice & optional Gemini AI Persian Tutor</span>
                  </li>
                </ul>
              </div>
              <div className="lg:col-span-6">
                <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-white">
                  <img 
                    src={appPreviewImg} 
                    alt="Vocabulary App Preview" 
                    className="w-full h-auto object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </>
          )}

          {activeTab === 'stories' && (
            <>
              <div className="lg:col-span-6 flex flex-col gap-6 text-left">
                <div className="w-12 h-12 rounded-2xl bg-[#f6b352]/10 text-[#f6b352] flex items-center justify-center font-bold text-xl">
                  ق
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Immersive Audio Stories & Persian Poetry</h3>
                <p className="text-slate-700 leading-relaxed">
                  Immerse your ears in the melodic cadence of spoken Persian. Listen to simplified folklore tales, gentle poetry by Rumi and Hafez, and modern cultural anecdotes narrated by native speakers at a comfortable learning pace.
                </p>
                <ul className="space-y-3 text-sm text-slate-700 font-medium">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#f6b352] shrink-0" />
                    <span>Synchronized dual-language subtitles (Farsi & English)</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#f6b352] shrink-0" />
                    <span>Adjustable playback speed for easy listening comprehension</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#f6b352] shrink-0" />
                    <span>Download audio tracks for offline listening on the go</span>
                  </li>
                </ul>
              </div>
              <div className="lg:col-span-6">
                <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-white">
                  <img 
                    src={audioStoriesImg} 
                    alt="Audio Stories" 
                    className="w-full h-auto object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </>
          )}

          {activeTab === 'quizzes' && (
            <>
              <div className="lg:col-span-6 flex flex-col gap-6 text-left">
                <div className="w-12 h-12 rounded-2xl bg-[#0d5c5f]/10 text-[#0d5c5f] flex items-center justify-center font-bold text-xl">
                  ت
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Fun Quizzes & Progress Tracking</h3>
                <p className="text-slate-700 leading-relaxed">
                  Learning is most effective when it is fun. Test your knowledge with gamified quizzes, earn cultural badges (like the Nightingale and Pomegranate badges), and watch your streak grow every single day.
                </p>
                <div className="p-6 bg-white rounded-2xl border border-amber-900/10 shadow-sm mt-2">
                  <div className="text-xs font-bold text-[#0d5c5f] uppercase tracking-wider mb-2">Try a Quick Quiz Question</div>
                  <div className="text-lg font-bold text-slate-900 mb-1">What does «سلام» (Salam) mean?</div>
                  <div className="grid grid-cols-2 gap-3 mt-4">
                    {['Hello', 'Goodbye', 'Thank you', 'Please'].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleQuizAnswer(opt)}
                        className={`p-3 rounded-xl text-sm font-semibold border text-left transition-all ${quizSelected === opt ? 'bg-[#0d5c5f] text-white border-[#0d5c5f]' : 'bg-[#faf8f5] hover:bg-slate-100 text-slate-800 border-amber-900/10'}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {quizResult && (
                    <div className="mt-4 p-3 bg-amber-50 border border-amber-200 text-amber-900 rounded-xl text-xs font-bold animate-in fade-in">
                      {quizResult}
                    </div>
                  )}
                </div>
              </div>
              <div className="lg:col-span-6">
                <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-white">
                  <img 
                    src={appPreviewImg} 
                    alt="Quiz Preview" 
                    className="w-full h-auto object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Audio Experience Section */}
      <section id="audio" className="py-20 lg:py-28 px-6 lg:px-12 bg-white border-y border-amber-900/10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6 text-left">
            <div className="text-xs font-bold uppercase tracking-widest text-[#0d5c5f]">Sound of Culture</div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Experience the Melodic Art of Persian Storytelling
            </h2>
            <p className="text-base text-slate-700 leading-relaxed">
              Listen to professionally recorded audio stories, poetry readings, and conversational dialogues. Designed to attune your ear to the subtle nuances, poetic intonation, and emotional warmth of the Persian language.
            </p>

            {/* Interactive Audio Player Widget Placeholder */}
            <div className="p-6 bg-[#faf8f5] rounded-3xl border border-amber-900/10 shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-12 h-12 rounded-full bg-[#0d5c5f] text-white flex items-center justify-center shadow hover:scale-105 transition-transform"
                    aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                  </button>
                  <div>
                    <div className="text-xs font-bold text-[#0d5c5f] uppercase tracking-wider">Sample Audio Track</div>
                    <div className="text-sm font-extrabold text-slate-900">{currentTrack}</div>
                  </div>
                </div>
                <div className="text-xs font-mono text-slate-500">2:45 / 5:00</div>
              </div>

              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden relative cursor-pointer">
                <div className="bg-[#0d5c5f] h-full w-1/2 rounded-full transition-all"></div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                <span>Narrated by native Persian voice artist</span>
                <span className="font-semibold text-[#0d5c5f]">HQ Audio</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-[#faf8f5]">
              <img 
                src={audioStoriesImg} 
                alt="Audio Storytelling" 
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Cultural Heritage & Storytelling Initiative Banner */}
      <section className="py-20 px-6 lg:px-12 bg-gradient-to-r from-[#0F766E] to-[#0d5c5f] text-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 text-[#f6b352] rounded-full text-xs font-bold tracking-wide w-fit">
              <Sparkles className="w-4 h-4" />
              <span>Cultural Heritage & Storytelling Initiative</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              A Cultural Bridge Between Peoples and Generations
            </h2>
            <p className="text-base sm:text-lg text-teal-100 leading-relaxed">
              Explore our new initiative celebrating literary, historical, and oral heritage across Iran, Tajikistan, Afghanistan, Central Asia, the Caucasus, and the Indian Subcontinent.
            </p>
            <div className="pt-2">
              <a 
                href="culture.html"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-slate-900 font-bold rounded-2xl shadow-xl hover:bg-slate-100 transition-all transform hover:-translate-y-0.5"
              >
                <Globe className="w-5 h-5 text-[#0F766E]" />
                <span>Explore Cultural Heritage Initiative →</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20">
              <img 
                src="/src/assets/images/culture_initiative_banner_1796181137201.jpg" 
                alt="Cultural Heritage Initiative" 
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Farsi-Joon Section */}
      <section id="why-us" className="py-20 lg:py-28 px-6 lg:px-12 bg-[#faf8f5]">
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-4 mb-16">
          <div className="text-xs font-bold uppercase tracking-widest text-[#0d5c5f]">The Farsi-Joon Advantage</div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Built for Diaspora Learners & Families
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl">
            We understand the unique journey of heritage learners. Here is why thousands of families trust Farsi-Joon.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 bg-white rounded-3xl border border-amber-900/10 shadow-sm flex flex-col gap-4 text-left hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-2xl bg-[#0d5c5f]/10 text-[#0d5c5f] flex items-center justify-center">
              <WifiOff className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Free & Offline-First Core</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              All 20 lessons, 3 alphabet sections, 4 cultural stories, smart Leitner review, and local pronunciation practice are 100% free and work offline without needing an internet connection.
            </p>
          </div>

          <div className="p-8 bg-white rounded-3xl border border-amber-900/10 shadow-sm flex flex-col gap-4 text-left hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-2xl bg-[#f26b5b]/10 text-[#f26b5b] flex items-center justify-center">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Zero Ads During Learning</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Our strict Ad Placement Policy keeps every lesson, exercise, vocabulary drill, quiz, and cultural story completely distraction-free — with an optional $4.99 one-time lifetime ad-free upgrade.
            </p>
          </div>

          <div className="p-8 bg-white rounded-3xl border border-amber-900/10 shadow-sm flex flex-col gap-4 text-left hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-2xl bg-[#f6b352]/10 text-[#f6b352] flex items-center justify-center">
              <Heart className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Cloud Sync & AI Tutor</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sign in optionally with Google to sync your progress across devices via Firebase, and practice real Persian conversations with our built-in Gemini AI Tutor (up to 10 daily messages).
            </p>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section id="founder" className="py-20 lg:py-28 px-6 lg:px-12 bg-white border-y border-amber-900/10">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-6">
          <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-[#0d5c5f]">
            MEET THE FOUNDER
          </h2>
          
          <div className="relative w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border-4 border-[#faf8f5] bg-white my-2">
            <img 
              src={founderPortraitImg} 
              alt="Farsi-Joon Founder Portrait" 
              className="w-full h-auto object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <p className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight italic pt-2">
            Your Roots. Your Language. Your Story.
          </p>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            "Farsi-Joon was born out of a deep personal love for Persian poetry, culture, and the desire to make learning our mother tongue joyful and accessible for heritage learners everywhere."
          </p>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 lg:py-28 px-6 lg:px-12 bg-[#0d5c5f] text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#f6b352_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center gap-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 text-[#f6b352] rounded-full text-xs font-bold tracking-wide">
            <Sparkles className="w-4 h-4" />
            <span>Begin Your Persian Journey Today</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Download Farsi-Joon Now
          </h2>

          <p className="text-lg text-teal-100 max-w-2xl leading-relaxed">
            Available on Android devices via Google Play. Start learning your first letters and words in minutes.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <a 
              href="https://play.google.com/store/apps/details?id=com.tavana.farsijoon" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-white hover:bg-slate-100 text-slate-900 px-8 py-4 rounded-2xl font-bold shadow-xl transition-all transform hover:-translate-y-0.5"
            >
              <div className="w-7 h-7 bg-[#0d5c5f] text-white rounded-lg flex items-center justify-center">
                <Download className="w-4 h-4 text-[#f6b352]" />
              </div>
              <div className="text-left">
                <div className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">Get it on</div>
                <div className="text-base font-extrabold -mt-0.5">Google Play Store</div>
              </div>
            </a>
          </div>

          <div className="text-xs text-teal-200 opacity-90 pt-2 font-mono">
            Android Package ID: com.tavana.farsijoon
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 lg:py-28 px-6 lg:px-12 bg-white">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-4 mb-16">
          <div className="text-xs font-bold uppercase tracking-widest text-[#0d5c5f]">Got Questions?</div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-base text-slate-600">
            Everything you need to know about learning Persian with Farsi-Joon.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4 text-left">
          {[
            {
              q: 'Are the lessons and alphabet modules really free?',
              a: 'Yes! All 20 offline lessons, 3 alphabet sections, 4 cultural stories (including Nowruz and Yalda), smart Leitner review, and local pronunciation practice are forever free — with zero ads shown during learning.'
            },
            {
              q: 'Do I need an internet connection or an account to use Farsi-Joon?',
              a: 'No! All core lessons, audio stories, and Leitner review work completely offline without signing in. You can optionally sign in with Google to back up and sync your progress across devices, or use the online Gemini AI Persian Tutor.'
            },
            {
              q: 'What does the optional $4.99 lifetime upgrade include?',
              a: 'Farsi-Joon offers a single, optional one-time purchase ($4.99 USD) via Google Play Billing to permanently remove all non-learning promotional slots and support ongoing development, with easy Restore Purchase support.'
            },
            {
              q: 'How can I delete my account and cloud data?',
              a: 'You can permanently delete your account and cloud sync data instantly inside the app under Settings → Delete Account, or by visiting our Account Deletion page and emailing learnfarsijoon@gmail.com.'
            },
            {
              q: 'How do I contact support if I need help?',
              a: 'Our support team is always happy to help! You can reach us via email at learnfarsijoon@gmail.com or through our Support page.'
            }
          ].map((faq, idx) => (
            <div key={idx} className="p-6 bg-[#faf8f5] rounded-2xl border border-amber-900/10 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-2">{faq.q}</h3>
              <p className="text-sm text-slate-700 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16 px-6 lg:px-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12 text-left">
          <div className="flex flex-col gap-4 md:col-span-1">
            <div className="flex items-center gap-2.5 text-white font-bold text-xl">
              <div className="w-8 h-8 rounded-xl bg-[#0d5c5f] text-[#f6b352] flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <span>Farsi-Joon</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Your Roots. Your Language. Your Story. Empowering the global Persian diaspora with joyful, accessible language learning.
            </p>
            <div className="text-xs text-slate-500 font-medium">
              Contact: <a href="mailto:learnfarsijoon@gmail.com" className="text-teal-400 hover:underline">learnfarsijoon@gmail.com</a>
            </div>
          </div>

          <div>
            <div className="text-white font-bold text-sm uppercase tracking-wider mb-4">Navigation</div>
            <ul className="space-y-2.5 text-xs font-medium">
              <li><a href="#about" className="hover:text-white transition-colors">About Farsi-Joon</a></li>
              <li><a href="#experience" className="hover:text-white transition-colors">Learning Experience</a></li>
              <li><a href="#audio" className="hover:text-white transition-colors">Audio Stories</a></li>
              <li><a href="#why-us" className="hover:text-white transition-colors">Why Choose Us</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <div className="text-white font-bold text-sm uppercase tracking-wider mb-4">Legal & Compliance</div>
            <ul className="space-y-2.5 text-xs font-medium">
              <li><a href="privacy.html" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="terms.html" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="delete-account.html" className="hover:text-white transition-colors">Account Deletion</a></li>
              <li><a href="support.html" className="hover:text-white transition-colors">Support & Contact</a></li>
            </ul>
          </div>

          <div>
            <div className="text-white font-bold text-sm uppercase tracking-wider mb-4">Download</div>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Available on Android. Download today and start your Persian learning journey.
            </p>
            <a 
              href="#download"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0d5c5f] text-white rounded-xl text-xs font-bold hover:bg-[#09484b] transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#f6b352]" />
              <span>Google Play Download</span>
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>© 2026 Farsi-Joon. All rights reserved. Built with love for the Persian diaspora.</div>
          <div className="flex items-center gap-6">
            <a href="privacy.html" className="hover:text-slate-400">Privacy</a>
            <a href="terms.html" className="hover:text-slate-400">Terms</a>
            <a href="support.html" className="hover:text-slate-400">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
