/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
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
          <span>Legal & Compliance</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Terms of Service
        </h1>
        <p className="text-xs text-slate-500 mb-8 pb-4 border-b border-amber-900/10">
          Last updated: November 30, 2026 | Contact: learnfarsijoon@gmail.com
        </p>

        <div className="space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-xs text-amber-900 font-medium">
            <strong>Owner Confirmation Note:</strong> These Terms of Service are a draft template. App owners should review subscription tiers, refund policies, intellectual property rights, and governing jurisdictions with legal counsel prior to official commercial release.
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">1. Acceptance of Terms</h2>
            <p>
              By downloading, accessing, or using the Farsi-Joon mobile application or website, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">2. Description of Service</h2>
            <p>
              Farsi-Joon is an educational application providing Persian language lessons, vocabulary drills, audio stories, and cultural content for heritage learners and diaspora communities.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">3. User Conduct & Accounts</h2>
            <p>
              You agree to use Farsi-Joon for lawful educational purposes only. You are responsible for maintaining the security of your account credentials and for all activities that occur under your account.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">4. Intellectual Property</h2>
            <p>
              All application content, curriculum design, audio recordings, artwork, graphics, and trademarks associated with Farsi-Joon are the exclusive property of Farsi-Joon and protected by international intellectual property laws.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">5. Limitation of Liability</h2>
            <p>
              Farsi-Joon is provided on an "as is" and "as available" basis without warranties of any kind, whether express or implied. We do not guarantee uninterrupted or error-free operation.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">6. Contact Information</h2>
            <p>
              For inquiries regarding these Terms of Service, please contact us at:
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
createRoot(document.getElementById('root')!).render(<TermsPage />);
