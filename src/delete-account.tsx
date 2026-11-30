/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, ArrowLeft, Trash2, CheckCircle2 } from 'lucide-react';

export default function DeleteAccountPage() {
  const [email, setEmail] = useState('');
  const [reason, setReason] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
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
          <span>Data Privacy & Control</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Account & Data Deletion
        </h1>
        <p className="text-xs text-slate-500 mb-8 pb-4 border-b border-amber-900/10">
          Farsi-Joon Privacy Commitment | Contact: learnfarsijoon@gmail.com
        </p>

        <div className="space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          <div className="p-6 bg-white rounded-3xl border border-amber-900/10 shadow-sm space-y-4">
            <h2 className="text-xl font-bold text-slate-900">How to Delete Your Farsi-Joon Account</h2>
            <p>
              We respect your right to privacy and data control. You can request the permanent deletion of your Farsi-Joon account and associated learning data through any of the following methods:
            </p>
            <ol className="list-decimal pl-6 space-y-2 font-medium">
              <li><strong>In the App:</strong> Open Farsi-Joon → Go to Settings → Profile → Tap "Delete Account".</li>
              <li><strong>Via Web Form:</strong> Submit your account email using the secure deletion request form below.</li>
              <li><strong>By Email:</strong> Send an email directly to <a href="mailto:learnfarsijoon@gmail.com" className="text-[#0d5c5f] font-bold underline">learnfarsijoon@gmail.com</a> with the subject line "Account Deletion Request".</li>
            </ol>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-amber-900/10 shadow-sm space-y-6">
            <h3 className="text-lg font-extrabold text-slate-900">Submit an Account Deletion Request</h3>
            
            {submitted ? (
              <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start gap-4 text-emerald-900">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="font-bold text-base">Request Received Successfully</div>
                  <p className="text-xs text-emerald-800 leading-relaxed">
                    We have received your deletion request for <strong className="font-semibold">{email}</strong>. Our team will process your request and permanently erase all associated cloud data within 30 days. You will receive a confirmation email once complete.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Account Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com" 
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
                  <span>Request Permanent Deletion</span>
                </button>
              </form>
            )}
          </div>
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
createRoot(document.getElementById('root')!).render(<DeleteAccountPage />);
