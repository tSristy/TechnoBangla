import { COMPANY, FORMS, WHATSAPP } from '../content/site';

/** wa.me link with an optional pre-filled message. */
export function whatsappUrl(message = '') {
  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${WHATSAPP.number}${text}`;
}

export function phoneHref() {
  return `tel:${COMPANY.phoneInternational}`;
}

/**
 * There is no backend: forms hand the message to WhatsApp or the visitor's
 * email app (set in content/site.js → FORMS.sendVia). Returns the channel used.
 */
export function sendMessage({ subject, body }) {
  if (FORMS.sendVia === 'email') {
    const url = `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = url;
    return 'email';
  }
  window.open(whatsappUrl(body), '_blank', 'noopener,noreferrer');
  return 'whatsapp';
}

/** Basic form validation shared by the contact page and the quote drawer. */
export function validateContact({ name, email, phone }, t) {
  if (!name.trim()) return t('form.errName');
  // Email is optional (most clients reply on WhatsApp), but must be valid if given
  if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return t('form.errEmail');
  const cleaned = phone.replace(/[\s-]/g, '');
  if (cleaned.length < 8 || !/^[+\d]+$/.test(cleaned)) return t('form.errPhone');
  return '';
}
