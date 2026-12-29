'use client';

import { useState } from 'react';

const START = 18; // 6 pm
const LENGTH = 14; // hours, ending at 8 am

// How far through the night a time falls, from 0 to 100.
function position(time) {
  const [hour, minute] = time.split(':').map(Number);
  const sinceStart = (hour - START + 24) % 24;
  return ((sinceStart + minute / 60) / LENGTH) * 100;
}

function clock(time) {
  const [hour, minute] = time.split(':');
  return `${Number(hour) % 12 || 12}:${minute} ${Number(hour) < 12 ? 'am' : 'pm'}`;
}

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;

export default function NightStrip({ title, alerts }) {
  const [mode, setMode] = useState('lowbeam');

  const rings = (alert) => mode === 'all' || alert.wakes;
  const calls = alerts.filter(rings).length;
  const held = alerts.length - calls;

  return (
    <div className="night py-9 lg:py-12">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <h2 className="text-xl tracking-normal">{title}</h2>
            <p aria-live="polite" className="mt-1 text-xl">
              {plural(alerts.length, 'alert')}, {plural(calls, 'phone call')}
              {held > 0 ? `, ${held} held until morning` : ''}
            </p>
          </div>

          <div role="group" aria-label="Compare the night" className="flex rounded-md border-2 border-white p-0.5 text-base">
            <ModeButton active={mode === 'all'} onClick={() => setMode('all')}>
              Every alert rings
            </ModeButton>
            <ModeButton active={mode === 'lowbeam'} onClick={() => setMode('lowbeam')}>
              With Lowbeam
            </ModeButton>
          </div>
        </div>

        <ol className="night-list mt-7 lg:mt-4" data-mode={mode}>
          {alerts.map((alert) => (
            <li
              key={alert._key}
              className="alert"
              data-rings={rings(alert)}
              style={{ '--at': `${position(alert.time)}%` }}
            >
              <span className="alert-light" aria-hidden="true" />
              <span className="alert-text">
                <span className="alert-time">{clock(alert.time)}</span>
                <span className="alert-label">
                  {alert.label}
                  <span className="sr-only">{rings(alert) ? ', rings the phone' : ', held until morning'}</span>
                </span>
              </span>
            </li>
          ))}
        </ol>

        <div aria-hidden="true" className="mt-3 flex justify-between text-base max-lg:hidden">
          <span>6 pm</span>
          <span>8 am</span>
        </div>
      </div>
    </div>
  );
}

function ModeButton({ active, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`min-h-11 rounded-sm px-4 pt-1 font-bold ${active ? 'bg-white text-night' : 'hover:underline'}`}
    >
      {children}
    </button>
  );
}
