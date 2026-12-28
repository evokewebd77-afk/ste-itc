export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function trackEvent(
  event: string,
  params: Record<string, unknown> = {},
): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...params });
}

export function eventForLink(href: string): string | null {
  if (/^tel:/i.test(href)) return "phone_click";
  if (/^mailto:/i.test(href)) return "email_click";
  if (/^https?:\/\/(?:wa\.me|api\.whatsapp\.com)/i.test(href)) return "whatsapp_click";
  if (/\.pdf(?:\?|#|$)/i.test(href)) return "datasheet_click";
  return null;
}
