'use client';

import Link from 'next/link';
import { intents } from '@/lib/site';
import { track } from '@/lib/track';

// Every trial and demo link on the site uses this, so they're all tracked the same way.
// "location" says which section the click came from.
export default function CtaLink({ intent, location, className, children }) {
  return (
    <Link
      href={intents[intent].path}
      className={className}
      onClick={() => track('cta_click', { cta_intent: intent, cta_location: location })}
    >
      {children}
    </Link>
  );
}
