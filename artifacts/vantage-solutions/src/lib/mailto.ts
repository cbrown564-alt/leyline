export const CONTACT_EMAIL = 'hello@leylinedigital.co.uk';

export type Enquiry = { name: string; email: string; message: string };

/** The email a visitor's own mail app opens with, where the site has no API to post to. */
export function enquiryMailto({ name, email, message }: Enquiry): string {
  const subject = `Enquiry from ${name}`;
  const body = `${message}\r\n\r\n${name}\r\n${email}`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
