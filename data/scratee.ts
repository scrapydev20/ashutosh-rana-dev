// SCRATEE landing page settings.

/** Public address. The subdomain shows app/scratee via a rewrite in vercel.json. */
export const SCRATEE_URL = 'https://scratee.scrapydev20.com'

/**
 * Formspree form ID, e.g. "xyzabcde" from https://formspree.io/f/xyzabcde.
 * While empty, the waitlist can't accept signups: in production the form says
 * so; in `npm run dev` it walks through the steps without sending anything.
 */
export const FORMSPREE_FORM_ID = 'xoedoqab'
