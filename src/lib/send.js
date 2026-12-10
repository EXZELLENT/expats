// Sends a form to the team's inbox through Web3Forms (same account as Sprach Café).
// The access key is public by design: it only lets this form deliver mail to that inbox.
import { WEB3FORMS_KEY } from '../data/content.js';

/**
 * @param {{ subject: string, name: string, email: string, fields: Record<string, string>, botcheck?: boolean }} msg
 * @returns {Promise<boolean>} true when Web3Forms accepted it
 */
export async function sendForm({ subject, name, email, fields, botcheck = false }) {
  const data = {
    access_key: WEB3FORMS_KEY,
    subject,
    from_name: 'Exzellent Expats',
    name,
    email,
    replyto: email,
    botcheck,
    page: typeof location !== 'undefined' ? location.href.split('#')[0] : '',
    ...fields,
  };
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json().catch(() => ({}));
    return res.ok && json.success === true;
  } catch {
    return false;
  }
}

/** Counts a goal in Plausible when the script is present (cookieless; nothing personal is sent). */
export function track(event, props) {
  try { window.plausible?.(event, props ? { props } : undefined); } catch { /* analytics never breaks the page */ }
}
