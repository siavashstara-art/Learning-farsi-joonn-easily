/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { createRoot } from 'react-dom/client';
import { Sparkles, ArrowLeft, Shield } from 'lucide-react';

export default function PrivacyPage() {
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
          <Shield className="w-4 h-4 text-[#0d5c5f]" />
          <span>Legal & Google Play Data Safety</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-500 mb-8 pb-4 border-b border-amber-900/10">
          Effective Date: December 1, 2026 | App ID: com.tavana.farsijoon | Contact: learnfarsijoon@gmail.com
        </p>

        <div className="space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">1. Overview</h2>
            <p>
              Farsi-Joon (package ID <code className="text-xs bg-amber-900/5 px-1.5 py-0.5 rounded font-mono">com.tavana.farsijoon</code>) is an educational Persian language learning application built for the global Persian diaspora. We respect your privacy and collect only the minimum data required for optional cloud features. All 20 core lessons, 3 alphabet modules, 4 cultural stories, Leitner spaced-repetition review, and local pronunciation practice operate offline without requiring sign-in.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">2. Information We Collect</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Optional Google Sign-In (Credential Manager):</strong> If you choose to sign in to enable cloud sync, we receive your Google account user ID, display name, and email address via Firebase Authentication.
              </li>
              <li>
                <strong>Learning Progress & Preferences (Cloud Sync):</strong> When signed in, your lesson completion, Leitner review states, preferences, and verified ad-free entitlement status (<code className="text-xs bg-amber-900/5 px-1.5 py-0.5 rounded font-mono">adFreeVerified</code>) are synced securely with Google Firebase Firestore. If you do not sign in, this data stays strictly local on your device.
              </li>
              <li>
                <strong>AI Persian Tutor (Gemini API & App Check):</strong> When you voluntarily send practice prompts to the online AI Persian Tutor (up to 10 daily messages), your text prompts are transmitted securely over HTTPS and protected with Firebase App Check to generate educational language responses.
              </li>
              <li>
                <strong>In-App Purchases (Google Play Billing):</strong> If you purchase the optional one-time lifetime ad-free upgrade (<code className="text-xs bg-amber-900/5 px-1.5 py-0.5 rounded font-mono">farsi_joon_ad_free_lifetime</code>), payment processing is handled exclusively by Google Play. Farsi-Joon never sees or stores your credit card or payment details.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">3. Advertising Policy</h2>
            <p>
              Farsi-Joon enforces a strict <strong>Zero Ads During Learning</strong> policy: no advertisements are displayed inside lessons, exercises, vocabulary drills, quizzes, or cultural stories. Furthermore, no third-party advertising SDK (such as AdMob) is included in the current release.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">4. Data Sharing & Third-Party Services</h2>
            <p>
              We never sell, rent, or trade your personal data. Data is processed solely through trusted Google infrastructure providers strictly necessary to deliver optional features you enable:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Google Firebase Authentication, Cloud Firestore & App Check (optional account sign-in, progress sync, and security verification)</li>
              <li>Google Gemini API (optional AI Persian Tutor message processing)</li>
              <li>Google Play Billing (optional one-time purchase verification and Restore Purchase)</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">5. Data Retention & Account Deletion</h2>
            <p>
              You retain full control over your data at all times:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Instant In-App Deletion:</strong> Open Farsi-Joon → Settings → Delete Account to immediately delete your account and associated cloud sync data.</li>
              <li><strong>Web or Email Request:</strong> Visit our <a href="delete-account.html" className="text-[#0d5c5f] font-bold underline">Account Deletion Page</a> or email <a href="mailto:learnfarsijoon@gmail.com" className="text-[#0d5c5f] font-bold underline">learnfarsijoon@gmail.com</a>. Verified requests are permanently fulfilled within 30 days.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">6. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy or Google Play Data Safety practices, please contact us:
            </p>
            <div className="p-4 bg-white rounded-xl border border-amber-900/10 font-semibold text-slate-900 space-y-1">
              <div>Support Email: <a href="mailto:learnfarsijoon@gmail.com" className="text-[#0d5c5f] hover:underline">learnfarsijoon@gmail.com</a></div>
              <div className="text-xs text-slate-500">Application ID: com.tavana.farsijoon</div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6 lg:px-12 text-xs text-center border-t border-slate-800">
        <p>© 2026 Farsi-Joon. All rights reserved. · <a href="index.html" className="text-teal-400 hover:underline">Home</a> · <a href="terms.html" className="text-teal-400 hover:underline">Terms</a> · <a href="delete-account.html" className="text-teal-400 hover:underline">Account Deletion</a> · <a href="support.html" className="text-teal-400 hover:underline">Support</a></p>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<PrivacyPage />);
