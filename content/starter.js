// Starter content. The site shows this until a Sanity project is connected,
// and `npm run seed` copies it into Sanity so there is something to edit.
// The shape matches the Sanity schema in /sanity exactly.

const trialAndDemo = [
  { _key: 'trial', _type: 'cta', label: 'Start free trial', intent: 'trial' },
  { _key: 'demo', _type: 'cta', label: 'Book a demo', intent: 'demo' },
];

export const pages = [
  {
    _id: 'landingPage-home',
    _type: 'landingPage',
    title: 'Home',
    slug: { _type: 'slug', current: 'home' },
    seo: {
      title: 'Lowbeam: on-call alerts for small IT teams',
      description:
        'Lowbeam calls your on-call tech when something is really down and holds every other alert until morning.',
    },
    experiment: {
      enabled: true,
      id: 'home-headline-01',
      hypothesis:
        'IT buyers are skeptical of general claims. A headline with a concrete night of alerts should earn more trial and demo clicks than a benefit statement.',
      headlineB: '14 alerts last night. Two were worth waking up for.',
    },
    sections: [
      {
        _key: 'hero',
        _type: 'hero',
        headline: 'Only get woken up for the alerts that matter',
        intro:
          'Lowbeam sits between your monitoring tools and your on-call phone. It calls someone when a client is down, and holds the rest until morning.',
        buttons: trialAndDemo,
        nightTitle: 'An example night for a small IT team',
        alerts: [
          { _key: 'a01', _type: 'alert', time: '18:25', label: 'Toner low, front office printer', wakes: false },
          { _key: 'a02', _type: 'alert', time: '19:10', label: 'Backup finished with warnings', wakes: false },
          { _key: 'a03', _type: 'alert', time: '20:05', label: 'Laptop offline, sales desk', wakes: false },
          { _key: 'a04', _type: 'alert', time: '21:30', label: 'Updates waiting on 6 PCs', wakes: false },
          { _key: 'a05', _type: 'alert', time: '22:15', label: 'Backup started late', wakes: false },
          { _key: 'a06', _type: 'alert', time: '23:05', label: 'File server disk 80% full', wakes: false },
          { _key: 'a07', _type: 'alert', time: '00:10', label: 'Guest Wi-Fi slow', wakes: false },
          { _key: 'a08', _type: 'alert', time: '01:12', label: 'Email server offline', wakes: true },
          { _key: 'a09', _type: 'alert', time: '02:00', label: 'Certificate expires in 30 days', wakes: false },
          { _key: 'a10', _type: 'alert', time: '02:45', label: 'CPU high during backup', wakes: false },
          { _key: 'a11', _type: 'alert', time: '03:40', label: 'Laptop offline, warehouse', wakes: false },
          { _key: 'a12', _type: 'alert', time: '04:40', label: 'Internet down, main office', wakes: true },
          { _key: 'a13', _type: 'alert', time: '05:50', label: 'Backup finished with warnings', wakes: false },
          { _key: 'a14', _type: 'alert', time: '06:35', label: 'Toner low, shipping printer', wakes: false },
        ],
      },
      {
        _key: 'steps',
        _type: 'steps',
        heading: 'How Lowbeam decides',
        items: [
          {
            _key: 's1',
            _type: 'step',
            title: 'An alert comes in',
            body: 'Connect the monitoring and ticketing tools you already use. Lowbeam reads each alert as it arrives.',
          },
          {
            _key: 's2',
            _type: 'step',
            title: 'Your rules are checked',
            body: 'You decide what counts as urgent: a server offline, an office without internet, a run of failed logins.',
          },
          {
            _key: 's3',
            _type: 'step',
            title: 'It calls, or it holds',
            body: 'Urgent alerts ring the person on call, then the backup if nobody answers. The rest wait in a morning list.',
          },
        ],
      },
      {
        _key: 'features',
        _type: 'features',
        heading: 'What your team gets',
        items: [
          {
            _key: 'f1',
            _type: 'feature',
            title: 'A morning list',
            body: 'Everything held overnight, grouped by client and ready at the time you choose.',
          },
          {
            _key: 'f2',
            _type: 'feature',
            title: 'An on-call schedule',
            body: 'Set who covers which nights. When two people swap, everyone sees the change.',
          },
          {
            _key: 'f3',
            _type: 'feature',
            title: 'Rules for each client',
            body: 'A client with a 24/7 contract can ring at 3 am while one that opens weekdays waits until 8.',
          },
          {
            _key: 'f4',
            _type: 'feature',
            title: 'A record of every night',
            body: 'See what was held, what rang, who answered and how long it took.',
          },
        ],
      },
      {
        _key: 'comparison',
        _type: 'comparison',
        heading: 'Compared with sending every alert to a phone',
        columnA: 'Every alert rings',
        columnB: 'With Lowbeam',
        rows: [
          {
            _key: 'r1',
            _type: 'row',
            label: 'Toner runs low at 6:25 pm',
            a: 'The phone rings',
            b: 'It waits until morning',
          },
          {
            _key: 'r2',
            _type: 'row',
            label: 'The email server goes offline at 1:12 am',
            a: 'The phone rings for the eighth time that night',
            b: 'The phone rings for the first time',
          },
          {
            _key: 'r3',
            _type: 'row',
            label: 'The on-call tech doesn’t answer',
            a: 'Nobody else finds out',
            b: 'The backup gets the call',
          },
          {
            _key: 'r4',
            _type: 'row',
            label: 'A client asks what happened overnight',
            a: 'Scroll back through texts',
            b: 'Open that night’s record',
          },
        ],
      },
      {
        _key: 'faq',
        _type: 'faq',
        heading: 'Questions IT teams ask',
        items: [
          {
            _key: 'q1',
            _type: 'question',
            question: 'What if Lowbeam holds something urgent?',
            answer:
              'You set the rules, and any alert Lowbeam doesn’t recognize rings by default. The morning list shows everything that was held, so you can tighten a rule the next day.',
          },
          {
            _key: 'q2',
            _type: 'question',
            question: 'Does it replace our monitoring tool?',
            answer:
              'No. Keep the one you have. Lowbeam only decides which of its alerts should ring a phone at night.',
          },
          {
            _key: 'q3',
            _type: 'question',
            question: 'Can we try it without changing anything?',
            answer:
              'Yes. During the trial, Lowbeam can run next to your current setup and show what it would have held, without holding anything.',
          },
        ],
      },
      {
        _key: 'cta',
        _type: 'ctaBand',
        heading: 'See what tonight would look like',
        body: 'Run Lowbeam next to your current setup for 14 days. No credit card needed.',
        buttons: trialAndDemo,
      },
    ],
  },
  {
    _id: 'landingPage-for-msps',
    _type: 'landingPage',
    title: 'For MSPs',
    slug: { _type: 'slug', current: 'for-msps' },
    seo: {
      title: 'After-hours alerts for MSPs | Lowbeam',
      description:
        'Give each client the after-hours coverage they pay for. Lowbeam checks the contract before it rings your on-call tech.',
    },
    experiment: { enabled: false },
    sections: [
      {
        _key: 'hero',
        _type: 'hero',
        headline: 'Give each client the coverage they pay for',
        intro:
          'Lowbeam checks a client’s contract before it rings your on-call tech, so nobody gets out of bed for a client on weekday support.',
        buttons: [trialAndDemo[1], trialAndDemo[0]],
        nightTitle: 'An example night across five clients',
        alerts: [
          { _key: 'a01', _type: 'alert', time: '18:50', label: 'Dental office: PC offline', wakes: false },
          { _key: 'a02', _type: 'alert', time: '20:20', label: 'Law firm: backup warning', wakes: false },
          { _key: 'a03', _type: 'alert', time: '21:45', label: 'Bakery: internet down', wakes: false },
          { _key: 'a04', _type: 'alert', time: '23:30', label: 'Urgent care: server offline', wakes: true },
          { _key: 'a05', _type: 'alert', time: '01:35', label: 'Law firm: disk 85% full', wakes: false },
          { _key: 'a06', _type: 'alert', time: '03:15', label: 'Warehouse: scanner offline', wakes: false },
          { _key: 'a07', _type: 'alert', time: '05:05', label: 'Dental office: updates waiting', wakes: false },
          { _key: 'a08', _type: 'alert', time: '06:20', label: 'Bakery: card reader offline', wakes: false },
        ],
      },
      {
        _key: 'features',
        _type: 'features',
        heading: 'Built around client contracts',
        items: [
          {
            _key: 'f1',
            _type: 'feature',
            title: 'Coverage hours by client',
            body: 'Enter the hours in each contract once. Lowbeam checks them before every call.',
          },
          {
            _key: 'f2',
            _type: 'feature',
            title: 'After-hours time you can bill',
            body: 'Each call records who answered and for how long, ready to add to the ticket.',
          },
          {
            _key: 'f3',
            _type: 'feature',
            title: 'A nightly summary for clients',
            body: 'Send a client the list of what happened on their network and what you did about it.',
          },
        ],
      },
      {
        _key: 'cta',
        _type: 'ctaBand',
        heading: 'Set it up for one client first',
        body: 'Bring one contract to a 30-minute demo and we’ll build its rules with you.',
        buttons: [trialAndDemo[1], trialAndDemo[0]],
      },
    ],
  },
];

export const redirects = [
  {
    _id: 'redirect-msp',
    _type: 'redirect',
    source: '/msp',
    destination: '/for-msps?utm_source=flyer&utm_medium=print&utm_campaign=spring-event',
    note: 'Printed on the spring event flyer',
  },
  {
    _id: 'redirect-managed-service-providers',
    _type: 'redirect',
    source: '/managed-service-providers',
    destination: '/for-msps',
    note: 'Old page address',
  },
];
