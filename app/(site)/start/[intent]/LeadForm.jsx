'use client';

import { useActionState, useEffect, useRef } from 'react';
import { track } from '@/lib/track';
import { submitLead } from './actions';

const field = 'mt-2 block w-full rounded-md border-2 border-slate bg-white px-4 pt-3 pb-2.5 aria-invalid:border-[#b3261e]';

export default function LeadForm({ intent, button }) {
  const [state, action, pending] = useActionState(submitLead.bind(null, intent), { status: 'new' });
  const done = useRef(null);

  useEffect(() => {
    // generate_lead is GA4's own name for this, so it can be marked as a key event.
    if (state.status === 'done') {
      track('generate_lead', { lead_type: intent });
      done.current?.focus();
    }
    if (state.status === 'error') {
      track('form_error', { lead_type: intent, fields: Object.keys(state.errors).join(',') });
      document.getElementById(Object.keys(state.errors)[0])?.focus();
    }
  }, [state, intent]);

  if (state.status === 'done') {
    return (
      <div ref={done} tabIndex={-1} className="self-start rounded-md bg-dawn p-8 outline-none">
        <h2 className="text-2xl">Form sent</h2>
        <p className="mt-3">
          On a real site, {intent === 'trial' ? 'your trial would open now' : 'you would pick a demo time now'}.
          Your email wasn’t saved.
        </p>
      </div>
    );
  }

  const errors = state.errors ?? {};
  const values = state.values ?? {};

  return (
    <form action={action} noValidate className="max-w-lg space-y-7">
      <div>
        <label htmlFor="email" className="font-bold">
          Work email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={values.email}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className={field}
        />
        <FieldError id="email-error">{errors.email}</FieldError>
      </div>

      <div>
        <label htmlFor="teamSize" className="font-bold">
          People on your IT team
        </label>
        <select
          key={values.teamSize}
          id="teamSize"
          name="teamSize"
          defaultValue={values.teamSize ?? ''}
          aria-invalid={Boolean(errors.teamSize)}
          aria-describedby={errors.teamSize ? 'teamSize-error' : undefined}
          className={field}
        >
          <option value="" disabled>
            Choose one
          </option>
          <option value="1-5">1 to 5</option>
          <option value="6-20">6 to 20</option>
          <option value="21+">21 or more</option>
        </select>
        <FieldError id="teamSize-error">{errors.teamSize}</FieldError>
      </div>

      <button type="submit" disabled={pending} className="button button-main disabled:opacity-60">
        {pending ? 'Sending' : button}
      </button>
    </form>
  );
}

function FieldError({ id, children }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-2 font-semibold text-[#b3261e]">
      {children}
    </p>
  );
}
