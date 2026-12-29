'use server';

// Runs on the server when the form is sent, so the checks can't be skipped.
export async function submitLead(intent, previous, formData) {
  const email = String(formData.get('email') ?? '').trim();
  const teamSize = String(formData.get('teamSize') ?? '');
  const values = { email, teamSize };

  const errors = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter an email address, like sam@company.com.';
  if (!['1-5', '6-20', '21+'].includes(teamSize)) errors.teamSize = 'Choose the size of your team.';
  if (Object.keys(errors).length) return { status: 'error', errors, values };

  // On a real site, this is where the lead would go to HubSpot, with the intent
  // saved on the contact so sales can tell trials from demos.
  return { status: 'done', intent };
}
