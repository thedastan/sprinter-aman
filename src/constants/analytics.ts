// Аналитика и конверсии Google Ads.
// GA4 — поток данных сайта. ADS_ID / метки конверсий заполняются, когда
// в Google Ads будут созданы конверсии «Звонок» и «WhatsApp».
export const SITE_URL = "https://sprinter-azamat.vercel.app";

export const GA_ID = "G-FT4V71V5R5";

// Пример: "AW-1234567890"
export const ADS_ID = "";
// Пример: "AbCdEfGhIjk-12345" (метка из «Конверсии → Тег»)
export const ADS_CALL_LABEL = "";
export const ADS_WHATSAPP_LABEL = "";

export type LeadKind = "call" | "whatsapp" | "whatsapp_form";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export const trackLead = (kind: LeadKind) => {
  if (typeof window === "undefined" || !window.gtag) return;
  const path = window.location.pathname;
  const eventName = kind === "call" ? "click_call" : kind === "whatsapp" ? "click_whatsapp" : "whatsapp_form_submit";
  window.gtag("event", eventName, { page_path: path });
  window.gtag("event", "generate_lead", { method: kind, page_path: path });

  const label = kind === "call" ? ADS_CALL_LABEL : ADS_WHATSAPP_LABEL;
  if (ADS_ID && label) {
    window.gtag("event", "conversion", { send_to: `${ADS_ID}/${label}` });
  }
};
