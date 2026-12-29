'use client';

// Every tracked event goes through this one function, into the dataLayer that
// Google Tag Manager reads.
//
// If the visitor is in an A/B test, the test and version are added to the event.
// That is how a form sent on /start/demo can be traced back to the headline
// the visitor saw on the home page.

const KEY = 'lowbeam_experiment';

export function rememberExperiment(experiment) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(experiment));
  } catch {
    // Storage can be blocked. The event still sends, just without the test details.
  }
}

function currentExperiment() {
  try {
    return JSON.parse(sessionStorage.getItem(KEY)) ?? {};
  } catch {
    return {};
  }
}

export function track(event, details = {}) {
  const payload = {
    event,
    page_path: window.location.pathname,
    ...currentExperiment(),
    ...details,
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  if (process.env.NODE_ENV === 'development') console.log('Tracked:', payload);
}
