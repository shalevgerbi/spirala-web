export const WHATSAPP_URL = "https://wa.me/+972522215609";
export const INSTAGRAM_URL = "https://www.instagram.com/spirala_bysapir/";
export const EMAIL = "contact@sapirgerbi.com";
export const EMAIL_URL = `mailto:${EMAIL}`;

export function whatsappLink(message: string): string {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
