import { cta } from './button';
import { landingPage } from './landingPage';
import { redirect } from './redirect';
import { hero } from './sections/hero';
import { steps } from './sections/steps';
import { features } from './sections/features';
import { comparison } from './sections/comparison';
import { faq } from './sections/faq';
import { ctaBand } from './sections/ctaBand';
import { integrations } from './sections/integrations';
import { pricing } from './sections/pricing';
export const schemaTypes = [
  // Documents
  landingPage,
  redirect,
  // Sections, in the order they appear in the "Add section" menu
  hero,
  steps,
  features,
  comparison,
  faq,
  ctaBand,
  integrations,
  pricing,
  // Smaller parts
  cta,
];
