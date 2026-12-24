import { useState, type FormEvent } from 'react';

/** This site is a static export: the address goes to the mail service hosted with the Kiliwa site. */
const ENDPOINT = process.env.NEXT_PUBLIC_NEWSLETTER_URL || 'https://kiliwa.synthi-ai.com/api/newsletter';

export type NewsletterStatus = 'idle' | 'sending' | 'sent' | 'failed';

/** Reads the `email` and `website` (robot trap) fields of the form. "sent" only when the message really left. */
export function useNewsletter(locale: 'en' | 'fr') {
  const [status, setStatus] = useState<NewsletterStatus>('idle');
  const subscribe = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus('sending');
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.get('email'), website: form.get('website'), locale }),
        signal: AbortSignal.timeout(15000),
      });
      setStatus(response.ok ? 'sent' : 'failed');
    } catch {
      setStatus('failed');
    }
  };
  return { status, subscribe };
}
