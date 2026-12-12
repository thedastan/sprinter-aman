"use client";
import { useEffect } from "react";
import { trackLead } from "@/constants/analytics";

// Ловит все клики по ссылкам tel: и WhatsApp на любой странице
// и отправляет события в GA4 и конверсии в Google Ads.
const ClickTracker = () => {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href.startsWith("tel:")) trackLead("call");
      else if (/wa\.me|whatsapp\.com/.test(href)) trackLead("whatsapp");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
};

export default ClickTracker;
