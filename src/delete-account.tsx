/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Sparkles, ArrowLeft, Trash2, CheckCircle2, Mail } from 'lucide-react';

export default function DeleteAccountPage() {
  const [email, setEmail] = useState('');
  const [reason, setReason] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    const subject = encodeURIComponent('Farsi-Joon Account & Data Deletion Request');
    const body = encodeURIComponent(
      `Hello Farsi-Joon Support,\n\nPlease permanently delete my Farsi-Joon (com.tavana.farsijoon) account and associated Firebase cloud sync data.\n\nGoogle Account Email: ${email.trim()}\nReason (optional): ${reason.trim() || 'Not specified'}\n\nThank you.`
    );
    window.location.href = `mailto:learnfarsijoon@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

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
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#f26b5b]/10 text-[#f26b5b] rounded-full text-xs font-bold mb-6">
          <Trash2 className="w-4 h-4 text-[#f26b5b]" />
          <span>Data Privacy & Google Play Compliance</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Account & Data Deletion
        </h1>
        <p className="text-xs text-slate-500 mb-8 pb-4 border-b border-amber-900/10">
          Farsi-Joon (com.tavana.farsijoon) | Contact: learnfarsijoon@gmail.com
        </p>

        <div className="space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          <div className="p-6 bg-white rounded-3xl border border-amber-900/10 shadow-sm space-y-4">
            <h2 className="text-xl font-bold text-slate-900">How to Delete Your Farsi-Joon Account & Data</h2>
            <p>
              If you signed in with Google to enable cloud progress sync in Farsi-Joon, you can permanently delete your account and all associated cloud data (Firebase Auth profile and Firestore progress records) in two ways:
            </p>
            <ol className="list-decimal pl-6 space-y-2 font-medium">
              <li><strong>Instant In-App Deletion:</strong> Open the Farsi-Joon app → Tap <strong>Settings</strong> → Tap <strong>Delete Account</strong>. Your account and cloud data are erased immediately.</li>
              <li><strong>Via Email Request:</strong> Use the form below to prepare a pre-filled deletion email, or send an email directly to <a href="mailto:learnfarsijoon@gmail.com" className="text-[#0d5c5f] font-bold underline">learnfarsijoon@gmail.com</a> from your registered Google email address.</li>
            </ol>
            <p className="text-xs text-slate-500 pt-1">
              Note: If you used Farsi-Joon strictly offline without signing in, no personal account or cloud data was collected; uninstalling the app removes all local device progress.
            </p>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-amber-900/10 shadow-sm space-y-6">
            <h3 className="text-lg font-extrabold text-slate-900">Prepare an Account Deletion Email</h3>
            
            {submitted ? (
              <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start gap-4 text-emerald-900">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-2">
                  <div className="font-bold text-base">Email Draft Opened</div>
                  <p className="text-xs text-emerald-800 leading-relaxed">
                    Your email client should open with a pre-filled deletion request for <strong className="font-semibold">{email}</strong> addressed to <strong className="font-semibold">learnfarsijoon@gmail.com</strong>. Please press Send in your email app to complete your request.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0d5c5f] hover:underline pt-1"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Prepare another request</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Registered Google Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@gmail.com" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0d5c5f] bg-[#faf8f5] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Reason for leaving (Optional)</label>
                  <textarea 
                    rows={3}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Help us improve Farsi-Joon..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0d5c5f] bg-[#faf8f5] text-sm"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="px-6 py-3 bg-[#f26b5b] hover:bg-[#d95544] text-white font-bold text-sm rounded-xl shadow transition-colors flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Open Deletion Request Email</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6 lg:px-12 text-xs text-center border-t border-slate-800">
        <p>© 2026 Farsi-Joon. All rights reserved. · <a href="index.html" className="text-teal-400 hover:underline">Home</a> · <a href="privacy.html" className="text-teal-400 hover:underline">Privacy Policy</a> · <a href="support.html" className="text-teal-400 hover:underline">Support</a></p>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<DeleteAccountPage />);
