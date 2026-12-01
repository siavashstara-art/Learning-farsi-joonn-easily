/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Sparkles, ArrowLeft, Mail, MessageCircle, Send, CheckCircle2, HelpCircle } from 'lucide-react';

export default function SupportPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) return;

    const subject = encodeURIComponent(`Farsi-Joon Support Request${name.trim() ? ` from ${name.trim()}` : ''}`);
    const body = encodeURIComponent(
      `Name: ${name.trim() || 'Not provided'}\nReply-To Email: ${email.trim()}\nApp: Farsi-Joon (com.tavana.farsijoon)\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:learnfarsijoon@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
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
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#0d5c5f]/10 text-[#0d5c5f] rounded-full text-xs font-bold mb-6">
          <HelpCircle className="w-4 h-4 text-[#0d5c5f]" />
          <span>Help & Assistance</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Support & Contact
        </h1>
        <p className="text-xs text-slate-500 mb-8 pb-4 border-b border-amber-900/10">
          Farsi-Joon (com.tavana.farsijoon) | Email: learnfarsijoon@gmail.com
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="p-6 bg-white rounded-3xl border border-amber-900/10 shadow-sm flex flex-col gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#0d5c5f]/10 text-[#0d5c5f] flex items-center justify-center font-bold">
              <Mail className="w-6 h-6" />
            </div>
            <div className="text-base font-bold text-slate-900">Direct Email</div>
            <p className="text-xs text-slate-600">Reach our support team anytime for lessons, sync, or Restore Purchase help:</p>
            <a href="mailto:learnfarsijoon@gmail.com" className="text-xs font-bold text-[#0d5c5f] hover:underline">
              learnfarsijoon@gmail.com
            </a>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-amber-900/10 shadow-sm flex flex-col gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#f6b352]/10 text-[#f6b352] flex items-center justify-center font-bold">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div className="text-base font-bold text-slate-900">Response Time</div>
            <p className="text-xs text-slate-600">We typically reply within</p>
            <div className="text-sm font-extrabold text-slate-900">24 Business Hours</div>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-amber-900/10 shadow-sm flex flex-col gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#f26b5b]/10 text-[#f26b5b] flex items-center justify-center font-bold">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="text-base font-bold text-slate-900">Community & FAQ</div>
            <p className="text-xs text-slate-600">Check our FAQ section on the homepage for quick answers.</p>
            <a href="index.html#faq" className="text-xs font-bold text-[#0d5c5f] hover:underline">
              View FAQ →
            </a>
          </div>
        </div>

        <div className="p-8 bg-white rounded-3xl border border-amber-900/10 shadow-sm space-y-6">
          <h2 className="text-xl font-extrabold text-slate-900">Send Us a Message</h2>

          {sent ? (
            <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start gap-4 text-emerald-900">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              <div className="space-y-2">
                <div className="font-bold text-base">Email Draft Opened</div>
                <p className="text-xs text-emerald-800 leading-relaxed">
                  Thank you, {name || 'learner'}. Your email client should open with a message addressed to <strong className="font-semibold">learnfarsijoon@gmail.com</strong>. Please press Send in your email app to deliver it.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0d5c5f] hover:underline pt-1"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Write another message</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Your Name</label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Siavash" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0d5c5f] bg-[#faf8f5] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0d5c5f] bg-[#faf8f5] text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">How can we help you?</label>
                <textarea 
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask about lessons, Google Sign-In cloud sync, Restore Purchase, or feedback..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0d5c5f] bg-[#faf8f5] text-sm"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="px-6 py-3.5 bg-[#0d5c5f] hover:bg-[#09484b] text-white font-bold text-sm rounded-xl shadow transition-colors flex items-center gap-2"
              >
                <Send className="w-4 h-4 text-[#f6b352]" />
                <span>Open Support Email</span>
              </button>
            </form>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6 lg:px-12 text-xs text-center border-t border-slate-800">
        <p>© 2026 Farsi-Joon. All rights reserved. · <a href="index.html" className="text-teal-400 hover:underline">Home</a> · <a href="privacy.html" className="text-teal-400 hover:underline">Privacy Policy</a></p>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<SupportPage />);
