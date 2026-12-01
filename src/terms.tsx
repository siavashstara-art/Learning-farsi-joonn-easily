/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { createRoot } from 'react-dom/client';
import { Sparkles, ArrowLeft, FileText } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#faf8f5] text-slate-900 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#faf8f5]/90 backdrop-blur-md border-b border-amber-900/10 px-6 lg:px-12 py-4 flex items-center justify-between">
        <a href="index.html" className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-[#0d5c5f]">
          <div className="w-9 h-9 rounded-xl bg-[#0d5c5f] text-[#faf8f5] flex items-center justify-center shadow-md">
            <Sparkles className="w-5 h-5 text-[#f6b352]" />
          </div>
          <span className="font-extrabold text-2xl">Farsi-Joon</span>
        </a>
        <a href="index.html" className="flex items-center gap-2 text-xs font-bold text-[#0d5c5f] hover:underline">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </a>
      </header>

      {/* Content */}
      <main className="flex-grow max-w-4xl mx-auto px-6 py-12 lg:py-16 text-left">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#0d5c5f]/10 text-[#0d5c5f] rounded-full text-xs font-bold mb-6">
          <FileText className="w-4 h-4 text-[#0d5c5f]" />
          <span>Legal & Service Terms</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Terms of Service
        </h1>
        <p className="text-xs text-slate-500 mb-8 pb-4 border-b border-amber-900/10">
          Effective Date: December 1, 2026 | App ID: com.tavana.farsijoon | Contact: learnfarsijoon@gmail.com
        </p>

        <div className="space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">1. Acceptance of Terms</h2>
            <p>
              By downloading, accessing, or using the Farsi-Joon Android application (<code className="text-xs bg-amber-900/5 px-1.5 py-0.5 rounded font-mono">com.tavana.farsijoon</code>) or official website, you agree to be bound by these Terms of Service. If you do not agree, please do not use the application or website.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">2. Free Core Curriculum & Ad-Free Learning</h2>
            <p>
              Farsi-Joon provides forever-free access to all 20 offline Persian lessons, 3 alphabet learning modules, 4 cultural stories, smart Leitner spaced-repetition review, and local pronunciation practice. We maintain a strict policy prohibiting advertisements during active learning screens (lessons, exercises, vocabulary drills, quizzes, and stories).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">3. Optional One-Time Purchase & Restore Purchase</h2>
            <p>
              Farsi-Joon offers an optional one-time lifetime upgrade (<code className="text-xs bg-amber-900/5 px-1.5 py-0.5 rounded font-mono">farsi_joon_ad_free_lifetime</code>, priced at $4.99 USD or local Google Play equivalent) via Google Play Billing 7.1.1 to permanently disable non-learning promotional placements.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>There are no recurring subscriptions or hidden fees.</li>
              <li>Purchases are tied to your Google Play account and can be restored anytime using the <strong>Restore Purchase</strong> button inside Settings.</li>
              <li>All billing and refund requests are governed by Google Play's standard payment and refund policies.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">4. Optional Cloud Sync & AI Persian Tutor</h2>
            <p>
              You may optionally sign in with Google to synchronize learning progress across devices via Firebase. The built-in AI Persian Tutor (powered by Gemini) is provided for educational language practice subject to fair-use limits (10 daily messages) and Firebase App Check verification.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">5. Intellectual Property</h2>
            <p>
              All curriculum content, cultural stories, illustrations, branding, and software associated with Farsi-Joon are the intellectual property of Farsi-Joon and may not be copied, redistributed, or resold without written permission.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">6. Limitation of Liability & Contact</h2>
            <p>
              Farsi-Joon is provided on an "as is" basis for educational purposes. For support, billing questions, or legal inquiries, please contact:
            </p>
            <div className="p-4 bg-white rounded-xl border border-amber-900/10 font-semibold text-slate-900 space-y-1">
              <div>Email: <a href="mailto:learnfarsijoon@gmail.com" className="text-[#0d5c5f] hover:underline">learnfarsijoon@gmail.com</a></div>
              <div className="text-xs text-slate-500">Application ID: com.tavana.farsijoon</div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6 lg:px-12 text-xs text-center border-t border-slate-800">
        <p>© 2026 Farsi-Joon. All rights reserved. · <a href="index.html" className="text-teal-400 hover:underline">Home</a> · <a href="privacy.html" className="text-teal-400 hover:underline">Privacy Policy</a> · <a href="support.html" className="text-teal-400 hover:underline">Support</a></p>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<TermsPage />);
