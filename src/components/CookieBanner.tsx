'use client';

import { useEffect, useState, useCallback } from 'react';

interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  functional: boolean;
  timestamp: number;
}

const STORAGE_KEY = 'cookie-preferences';
const RE_PROMPT_DAYS = 180;
const PRIVACY_URL = 'https://synthi-ai.org/privacy/';

function getStoredPreferences(): CookiePreferences | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    const prefs: CookiePreferences = JSON.parse(stored);
    const daysSince = (Date.now() - prefs.timestamp) / (1000 * 60 * 60 * 24);
    if (daysSince > RE_PROMPT_DAYS) return null;
    return prefs;
  } catch {
    return null;
  }
}

function savePreferences(prefs: Omit<CookiePreferences, 'timestamp'>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...prefs, timestamp: Date.now() }));
}

function Toggle({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      aria-label={label}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300 ${on ? 'bg-sa-blue' : 'bg-sa-line'}`}
    >
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-all duration-300 ${on ? 'right-0.5' : 'left-0.5'}`} />
    </button>
  );
}

export function CookieBanner() {
  const [show, setShow] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [functional, setFunctional] = useState(false);

  const closeBanner = useCallback(() => {
    setShow(false);
    setShowCustomize(false);
  }, []);

  useEffect(() => {
    const existing = getStoredPreferences();
    if (!existing) {
      const timer = setTimeout(() => setShow(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const handler = () => {
      const existing = getStoredPreferences();
      if (existing) {
        setAnalytics(existing.analytics);
        setMarketing(existing.marketing);
        setFunctional(existing.functional);
      }
      setShowCustomize(true);
      setShow(true);
    };
    window.addEventListener('open-cookie-settings', handler);
    return () => window.removeEventListener('open-cookie-settings', handler);
  }, []);

  const acceptAll = () => {
    savePreferences({ essential: true, analytics: true, marketing: true, functional: true });
    closeBanner();
  };

  const rejectAll = () => {
    savePreferences({ essential: true, analytics: false, marketing: false, functional: false });
    closeBanner();
  };

  const saveCustom = () => {
    savePreferences({ essential: true, analytics, marketing, functional });
    closeBanner();
  };

  const primaryBtn = 'rounded-full bg-sa-blue px-6 py-2.5 text-sm font-semibold text-white transition-opacity duration-300 hover:opacity-90';
  const secondaryBtn = 'rounded-full border border-sa-line px-6 py-2.5 text-sm font-semibold text-sa-ink transition-colors duration-300 hover:border-sa-blue';

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 font-sa transition-transform duration-500 ${show ? 'translate-y-0' : 'translate-y-full'}`}
    >
      <div className="border-t border-sa-line bg-white/95 shadow-2xl backdrop-blur-xl">
        <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
          {!showCustomize && (
            <div className="flex flex-col gap-5">
              <div>
                <h3 className="mb-1 text-base font-semibold text-sa-ink">We value your privacy</h3>
                <p className="text-sm leading-relaxed text-sa-muted">
                  We use cookies to improve your experience, serve relevant content and analyse our traffic. Choose which categories you allow.{' '}
                  <a href={PRIVACY_URL} target="_blank" rel="noopener" className="text-sa-blue hover:underline">Learn more</a>
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button onClick={acceptAll} className={primaryBtn}>Accept all</button>
                <button onClick={rejectAll} className={secondaryBtn}>Reject all</button>
                <button onClick={() => setShowCustomize(true)} className="rounded-full px-6 py-2.5 text-sm font-semibold text-sa-blue transition-colors duration-300 hover:bg-sa-blue/10">Customise</button>
              </div>
            </div>
          )}

          {showCustomize && (
            <div className="flex flex-col gap-5">
              <div>
                <h3 className="mb-1 text-base font-semibold text-sa-ink">Cookie preferences</h3>
                <p className="text-sm text-sa-muted">
                  Manage your settings. Essential cookies stay on — they are required for the site to work.
                </p>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center justify-between gap-6 border-b border-sa-line py-3">
                  <div>
                    <p className="text-sm font-medium text-sa-ink">Essential</p>
                    <p className="text-xs text-sa-steel">Required for the site to function. Always on.</p>
                  </div>
                  <div className="relative h-6 w-11 shrink-0 cursor-not-allowed rounded-full bg-sa-blue opacity-60">
                    <span className="absolute right-0.5 top-0.5 h-5 w-5 rounded-full bg-white" />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-6 border-b border-sa-line py-3">
                  <div>
                    <p className="text-sm font-medium text-sa-ink">Analytics</p>
                    <p className="text-xs text-sa-steel">Help us understand how visitors interact with the site.</p>
                  </div>
                  <Toggle on={analytics} onClick={() => setAnalytics(!analytics)} label="Analytics cookies" />
                </div>

                <div className="flex items-center justify-between gap-6 border-b border-sa-line py-3">
                  <div>
                    <p className="text-sm font-medium text-sa-ink">Marketing</p>
                    <p className="text-xs text-sa-steel">Used to deliver relevant content and measure campaigns.</p>
                  </div>
                  <Toggle on={marketing} onClick={() => setMarketing(!marketing)} label="Marketing cookies" />
                </div>

                <div className="flex items-center justify-between gap-6 py-3">
                  <div>
                    <p className="text-sm font-medium text-sa-ink">Functional</p>
                    <p className="text-xs text-sa-steel">Enable enhanced functionality and personalisation.</p>
                  </div>
                  <Toggle on={functional} onClick={() => setFunctional(!functional)} label="Functional cookies" />
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button onClick={saveCustom} className={primaryBtn}>Save preferences</button>
                <button onClick={acceptAll} className={secondaryBtn}>Accept all</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
