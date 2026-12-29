export const site = {
  name: 'Lowbeam',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  author: 'Corey Vasser',
  repo: 'https://github.com/spamdalfz/lowbeam',
};

// The two things a visitor can ask for. Buttons in Sanity pick one of these,
// so every button on the site goes to the right place and is tracked the same way.
export const intents = {
  trial: { path: '/start/trial', heading: 'Start your free trial', button: 'Start free trial' },
  demo: { path: '/start/demo', heading: 'Book a demo', button: 'Book a demo' },
};
