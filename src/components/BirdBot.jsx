import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles } from 'lucide-react';

const initialGreeting =
  "I'm **Bird Brain**, XP-Bird's on-device guide. Ask about hardware (manual shelf), Nexus Chat, checkout, or how this shop works.";

function buildReply(userText) {
  const t = userText.toLowerCase().trim();
  if (!t) return null;
  if (/^(hi|hello|hey|yo)\b/.test(t))
    return 'Hey. I run entirely in your browser—no cloud model. What do you want to explore?';
  if (t.includes('hardware') || t.includes('gpu') || t.includes('cpu') || t.includes('ram'))
    return '**Hardware** is a hand-maintained list: no backup API and no auto-fallback. Photos are loaded from public image CDNs, so they need an internet connection.';
  if (t.includes('backup') || t.includes('sync'))
    return 'There is **no hidden backup catalog** for hardware. What you see is the manifest we ship in code; editors update rows and image URLs manually.';
  if (t.includes('image') || t.includes('photo') || t.includes('picture'))
    return 'Imagery is **online-only** (Unsplash-style URLs). If a provider blocks hotlinking, swap the URL in the hardware manifest.';
  if (t.includes('cart') || t.includes('bag'))
    return 'Use the **Cart** button top-right. Guest checkout is available from the gateway.';
  if (t.includes('pay') || t.includes('mpesa') || t.includes('checkout'))
    return 'Checkout lives under **Make payment** flow from your cart. Have your details ready when you commit.';
  if (t.includes('vault') || t.includes('ai'))
    return 'The old **AI Vault** tab is gone—use **Nexus Chat** for relay traffic (plus demo lines) or ask me here.';
  if (t.includes('chat') || t.includes('nexus') || t.includes('comms'))
    return '**Nexus Chat** mixes a built-in demo transcript with live server messages when the API is up. I stay local: keyword answers only.';
  if (t.includes('account') || t.includes('sign'))
    return 'Accounts use **Sign in / Sign up** from the landing page. Guests can still hit `/app`.';
  if (t.includes('thank')) return 'Anytime. Fly safe.';
  if (t.includes('help') || t.includes('what can you'))
    return 'Try: *hardware*, *backup*, *cart*, *nexus chat*, *underground*, or *checkout*.';
  return "I match simple keywords only—rephrase, or say **help** for topics I know.";
}

function BirdBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([{ role: 'bot', text: initialGreeting }]);
  const endRef = useRef(null);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const send = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setMessages((m) => [...m, { role: 'user', text: trimmed }]);
    setInput('');
    const answer = buildReply(trimmed);
    setTimeout(() => {
      setMessages((m) => [...m, { role: 'bot', text: answer || '…' }]);
    }, 280);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`fixed bottom-6 right-6 z-[200] flex items-center gap-2 rounded-full border border-[var(--xp-signal)]/50 bg-zinc-950/95 px-5 py-3 font-bold text-sm uppercase tracking-widest text-[var(--xp-signal)] shadow-[0_0_30px_rgba(255,107,53,0.25)] backdrop-blur-md transition-all hover:scale-[1.03] hover:shadow-[0_0_45px_rgba(255,107,53,0.4)] ${open ? 'pointer-events-none opacity-0' : ''}`}
        aria-label="Open Bird Brain assistant"
      >
        <Bot size={22} />
        Bird Brain
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[199] flex items-end justify-end sm:items-center sm:justify-end p-4 sm:p-8 pointer-events-none"
          aria-hidden
        >
          <div
            className="pointer-events-auto w-full max-w-md h-[min(520px,70vh)] flex flex-col rounded-2xl border border-white/10 bg-zinc-950/95 shadow-2xl backdrop-blur-xl overflow-hidden"
            role="dialog"
            aria-label="Bird Brain chatbot"
          >
            <header className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-gradient-to-r from-[var(--xp-void)] to-zinc-900">
              <div className="flex items-center gap-2 text-left">
                <Sparkles className="text-[var(--xp-signal)]" size={18} />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-500 font-bold">Local</p>
                  <p className="font-display font-bold text-white text-sm">
                    Bird Brain
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto custom-scrollbar px-4 py-3 space-y-3 text-left">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`rounded-xl px-3 py-2 text-sm leading-relaxed max-w-[95%] ${
                    msg.role === 'user'
                      ? 'ml-auto bg-[var(--xp-signal)]/20 border border-[var(--xp-signal)]/30 text-zinc-100'
                      : 'mr-auto bg-white/5 border border-white/10 text-zinc-300'
                  }`}
                >
                  {msg.text.split('**').map((chunk, j) =>
                    j % 2 === 1 ? (
                      <strong key={j} className="text-white">
                        {chunk}
                      </strong>
                    ) : (
                      <span key={j}>{chunk}</span>
                    )
                  )}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            <form onSubmit={send} className="p-3 border-t border-white/10 flex gap-2 bg-black/30">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything…"
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[var(--xp-signal)]/50"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-[var(--xp-signal)] text-black hover:brightness-110 transition-all"
                aria-label="Send"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default BirdBot;
