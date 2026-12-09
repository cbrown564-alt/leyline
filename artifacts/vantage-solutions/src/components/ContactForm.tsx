import { useState, type FormEvent } from 'react';
import { CONTACT_EMAIL, enquiryMailto, type Enquiry } from '@/lib/mailto';

// Static hosting (GitHub Pages) has no API, so there the form hands off to the visitor's email app.
// Anywhere else it posts to the API (see artifacts/api-server), which stores the enquiry and emails us.
const STATIC_SITE = import.meta.env.VITE_STATIC_SITE === '1';

const EMPTY: Enquiry = { name: '', email: '', message: '' };
const FALLBACK_ERROR = 'Something went wrong sending your message.';

type Status =
  | { is: 'idle' }
  | { is: 'sending' }
  | { is: 'sent' }
  | { is: 'handed-off'; mailto: string }   // the visitor's email app has the message
  | { is: 'error'; message: string };

/** The booking form on the homepage's last sheet. */
export function ContactForm() {
  const [enquiry, setEnquiry] = useState(EMPTY);
  const [status, setStatus] = useState<Status>({ is: 'idle' });
  const field = (name: keyof Enquiry) => ({
    name,
    required: true,
    value: enquiry[name],
    onChange: (e: { currentTarget: { value: string } }) => setEnquiry({ ...enquiry, [name]: e.currentTarget.value }),
  });

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (STATIC_SITE) {
      const mailto = enquiryMailto(enquiry);
      window.location.href = mailto;
      setStatus({ is: 'handed-off', mailto });
      return;
    }
    setStatus({ is: 'sending' });
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(enquiry),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || FALLBACK_ERROR);
      }
      setStatus({ is: 'sent' });
      setEnquiry(EMPTY);
    } catch (err) {
      // The visitor's words stay in the form.
      setStatus({ is: 'error', message: err instanceof Error ? err.message : FALLBACK_ERROR });
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <i className="tape" />
      <h3>Booking form</h3>
      <label htmlFor="f-name">Your name<input id="f-name" autoComplete="name" maxLength={200} {...field('name')} /></label>
      <label htmlFor="f-email">Email<input id="f-email" type="email" autoComplete="email" maxLength={320} {...field('email')} /></label>
      <label htmlFor="f-msg">What's slowing you down?<textarea id="f-msg" maxLength={5000} {...field('message')} /></label>
      <button className="btn" type="submit" disabled={status.is === 'sending'}>{status.is === 'sending' ? 'Sending…' : 'Send →'}</button>
      <p className={status.is === 'error' ? 'sent err' : 'sent'} role="status" hidden={status.is === 'idle' || status.is === 'sending'}>
        {status.is === 'sent' && 'Message sent. Thank you — we will be in touch.'}
        {status.is === 'handed-off' && <>Email ready to send. Your email app should have opened with your message. Press send there. If nothing opened, email <a href={status.mailto}>{CONTACT_EMAIL}</a>.</>}
        {status.is === 'error' && <>{status.message} You can also email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> directly.</>}
      </p>
    </form>
  );
}
