import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, CheckCircle, ChevronDown, Copy, Link as LinkIcon, MessageSquare, XCircle } from 'lucide-react';
import { PREFIXES, buildGuestLink, getDisplayName, getGreeting, getInvitationMessage } from './guest';

const LABEL = 'block text-sm font-medium text-stone-600 mb-2';
const FIELD =
  'w-full bg-white px-4 py-3.5 rounded-xl border border-stone-300 text-base text-stone-800 placeholder:text-stone-400 outline-none focus:border-brand-primary-deep focus:ring-2 focus:ring-brand-primary/30';
const COPY_BUTTON =
  'flex-1 flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed';

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // The clipboard API is missing on plain http and in some in-app browsers
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const copied = document.execCommand('copy');
    area.remove();
    return copied;
  }
}

export const AdminPage: React.FC = () => {
  const [prefix, setPrefix] = useState<string>(PREFIXES[0]);
  const [guestName, setGuestName] = useState('');
  const [link, setLink] = useState('');
  const [toast, setToast] = useState<{ text: string; ok: boolean } | null>(null);

  const displayName = getDisplayName(prefix, guestName);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (displayName) setLink(buildGuestLink(window.location.origin, displayName));
  };

  const copy = async (text: string, success: string) => {
    const ok = await copyText(text);
    setToast({ ok, text: ok ? success : 'Could not copy. Please select the text and copy it.' });
  };

  return (
    <div className="min-h-screen bg-brand-champagne flex justify-center px-4 py-8 sm:py-16">
      <main className="w-full max-w-xl h-fit bg-white border border-stone-200 rounded-2xl shadow-sm p-6 sm:p-10">
        <h1 className="text-3xl sm:text-4xl font-display text-stone-800 flex items-center gap-3">
          <LinkIcon className="w-6 h-6 text-brand-primary shrink-0" /> Invitation Links
        </h1>
        <p className="text-stone-500 mt-2 mb-8">Create a personal invitation link and WhatsApp message for each guest.</p>

        <form onSubmit={handleGenerate} className="space-y-5">
          <div>
            <label htmlFor="prefix" className={LABEL}>Select Prefix</label>
            <div className="relative">
              {/* Changing a field clears the old link, so a mismatched name and link can't be copied */}
              <select
                id="prefix"
                value={prefix}
                onChange={(e) => { setPrefix(e.target.value); setLink(''); }}
                className={`${FIELD} appearance-none pr-10 cursor-pointer`}
              >
                {PREFIXES.map((p) => <option key={p}>{p}</option>)}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500 pointer-events-none" />
            </div>
          </div>

          <div>
            <label htmlFor="guest" className={LABEL}>Guest Name</label>
            <input
              id="guest"
              type="text"
              autoComplete="off"
              placeholder="e.g. Sanjaya"
              value={guestName}
              onChange={(e) => { setGuestName(e.target.value); setLink(''); }}
              className={FIELD}
            />
          </div>

          {displayName && (
            <p className="text-stone-600 break-words">
              Greeting: <span data-testid="greeting" className="font-semibold text-stone-800">{getGreeting(displayName)}</span>
            </p>
          )}

          <button
            type="submit"
            disabled={!displayName}
            className="w-full flex items-center justify-center gap-2 bg-stone-800 hover:bg-stone-900 text-white py-3.5 rounded-xl font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Generate Link <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {link && (
          <div className="mt-8 pt-8 border-t border-stone-200 space-y-5">
            <div>
              <h2 className={LABEL}>Generated Link</h2>
              <a data-testid="link" href={link} target="_blank" rel="noreferrer" className="block bg-brand-champagne border border-brand-primary-light rounded-xl px-4 py-3.5 font-mono text-sm text-stone-800 break-all hover:underline">
                {link}
              </a>
            </div>
            <div>
              <h2 className={LABEL}>Message Preview</h2>
              <p data-testid="message" className="bg-stone-50 border border-stone-200 rounded-xl px-4 py-3.5 text-sm text-stone-700 leading-relaxed whitespace-pre-wrap break-words">
                {getInvitationMessage(displayName, link)}
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 mt-5">
          <button
            type="button"
            disabled={!link}
            onClick={() => copy(link, 'Link copied!')}
            className={`${COPY_BUTTON} border border-brand-primary-deep text-brand-primary-deep enabled:hover:bg-brand-champagne`}
          >
            <Copy className="w-4 h-4" /> Copy Link Only
          </button>
          <button
            type="button"
            disabled={!link}
            onClick={() => copy(getInvitationMessage(displayName, link), 'Message copied!')}
            className={`${COPY_BUTTON} bg-brand-primary-deep text-white enabled:hover:bg-brand-dark`}
          >
            <MessageSquare className="w-4 h-4" /> Copy Full Message
          </button>
        </div>
      </main>

      <div role="status" className="fixed bottom-6 inset-x-4 flex justify-center pointer-events-none">
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="flex items-center gap-2 bg-stone-900 text-white text-sm font-medium px-5 py-3 rounded-full shadow-lg"
            >
              {toast.ok ? <CheckCircle className="w-4 h-4 text-green-400" /> : <XCircle className="w-4 h-4 text-red-400" />}
              {toast.text}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
