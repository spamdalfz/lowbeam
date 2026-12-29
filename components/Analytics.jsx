'use client';

import { GoogleTagManager } from '@next/third-parties/google';
import { useSyncExternalStore } from 'react';

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const KEY = 'lowbeam_analytics';

function subscribe(callback) {
  window.addEventListener('storage', callback);
  return () => window.removeEventListener('storage', callback);
}

function readChoice() {
  try {
    return localStorage.getItem(KEY) ?? 'unasked';
  } catch {
    return 'no';
  }
}

function saveChoice(choice) {
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    return;
  }
  window.dispatchEvent(new StorageEvent('storage'));
}

// Google Tag Manager doesn't load until the visitor says yes. Events from before
// that wait in the dataLayer, and are dropped if the answer is no.
export default function Analytics() {
  const choice = useSyncExternalStore(subscribe, readChoice, () => 'loading');

  if (!GTM_ID) return null;
  if (choice === 'yes') return <GoogleTagManager gtmId={GTM_ID} />;
  if (choice !== 'unasked') return null;

  return (
    <section
      aria-label="Analytics choice"
      className="fixed inset-x-0 bottom-0 z-10 border-t border-mist bg-white py-4 text-base"
    >
      <div className="wrap flex flex-wrap items-center justify-between gap-4">
        <p>Can this site use Google Analytics to count visits and button clicks?</p>
        <div className="flex gap-3">
          <button type="button" className="button button-plain" onClick={() => saveChoice('no')}>
            No thanks
          </button>
          <button type="button" className="button button-plain" onClick={() => saveChoice('yes')}>
            Allow analytics
          </button>
        </div>
      </div>
    </section>
  );
}
