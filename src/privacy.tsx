/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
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
          <span>Legal & Compliance</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-500 mb-8 pb-4 border-b border-amber-900/10">
          Last updated: November 30, 2026 | Contact: learnfarsijoon@gmail.com
        </p>

        <div className="space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-xs text-amber-900 font-medium">
            <strong>Owner Confirmation Note:</strong> This Privacy Policy is a draft template. App owners should review data collection practices, cloud storage providers, analytics tools, and local privacy regulations (such as GDPR or CCPA) to ensure complete alignment with their operational practices before final public launch.
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">1. Introduction</h2>
            <p>
              Welcome to Farsi-Joon ("we," "our," or "us"). We respect your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, and safeguard your information when you use our mobile application and website.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">2. Information We Collect</h2>
            <p>
              Depending on how you interact with Farsi-Joon, we may collect minimal necessary information to provide your learning experience:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Account Information:</strong> If you create an optional profile or sign in, we may collect your email address and display name. [Requires owner confirmation if third-party login or anonymous usage is enabled].</li>
              <li><strong>Learning Progress:</strong> Quiz scores, streak counts, completed lessons, and vocabulary mastery are stored locally on your device and optionally synced to cloud servers if signed in.</li>
              <li><strong>Device & Usage Data:</strong> Basic diagnostic logs and crash reports to improve application stability and performance.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">3. How We Use Your Information</h2>
            <p>We use collected data solely for the following purposes:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>To provide, maintain, and personalize your Farsi learning experience.</li>
              <li>To save your progress, streaks, and offline downloads across sessions.</li>
              <li>To respond to support inquiries sent to learnfarsijoon@gmail.com.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">4. Data Sharing & Third Parties</h2>
            <p>
              We do not sell, trade, or rent your personal information to third parties. Data is only shared with trusted cloud hosting and infrastructure providers strictly necessary for app synchronization, subject to strict confidentiality obligations.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">5. Data Retention & Account Deletion</h2>
            <p>
              You retain full control over your personal data. You can request complete account deletion and data erasure at any time via our <a href="delete-account.html" className="text-[#0d5c5f] font-bold underline">Account Deletion Page</a> or by emailing learnfarsijoon@gmail.com. Upon request, all associated personal records are permanently deleted within 30 days.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">6. Contact Us</h2>
            <p>
              If you have any questions or concerns regarding this Privacy Policy, please contact us at:
            </p>
            <div className="p-4 bg-white rounded-xl border border-amber-900/10 font-semibold text-slate-900">
              Email: <a href="mailto:learnfarsijoon@gmail.com" className="text-[#0d5c5f] hover:underline">learnfarsijoon@gmail.com</a>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6 lg:px-12 text-xs text-center border-t border-slate-800">
        <p>© 2026 Farsi-Joon. All rights reserved. · <a href="index.html" className="text-teal-400 hover:underline">Home</a> · <a href="support.html" className="text-teal-400 hover:underline">Support</a></p>
      </footer>
    </div>
  );
}

import { createRoot } from 'react-dom/client';
createRoot(document.getElementById('root')!).render(<PrivacyPage />);
