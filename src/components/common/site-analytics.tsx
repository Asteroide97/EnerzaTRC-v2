"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const measurementId = "G-334JHQX196";

function referrerOrigin() {
  try {
    return new URL(document.referrer).origin;
  } catch {
    return "";
  }
}

export function SiteAnalytics() {
  const pathname = usePathname();
  const lastPage = useRef("");

  useEffect(() => {
    if (location.hostname !== "www.enerzatrc.com.mx" || navigator.doNotTrack === "1") return;
    if (("globalPrivacyControl" in navigator && navigator.globalPrivacyControl) || !pathname) return;

    if (!window.gtag) {
      const queue = (window.dataLayer ??= []);
      window.gtag = function () {
        // The Google tag consumes the arguments object, not an array.
        // eslint-disable-next-line prefer-rest-params
        queue.push(arguments);
      };
      window.gtag("consent", "default", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
      window.gtag("js", new Date());
      window.gtag("config", measurementId, {
        send_page_view: true,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        page_location: location.origin + pathname,
        page_referrer: referrerOrigin(),
      });
      // The initial config already records this view. Only track route changes manually.
      lastPage.current = location.origin + pathname;
      const tag = document.createElement("script");
      tag.async = true;
      tag.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
      tag.referrerPolicy = "origin";
      document.head.appendChild(tag);
    }

    const page = location.origin + pathname;
    if (lastPage.current !== page) {
      const context = { page_location: page, page_referrer: lastPage.current || referrerOrigin() };
      window.gtag("config", measurementId, { ...context, send_page_view: false, update: true });
      window.gtag("event", "page_view", context);
      lastPage.current = page;
    }

    function trackWhatsApp(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (link?.hostname === "wa.me" && link.protocol === "https:") {
        window.gtag?.("event", "whatsapp_click", { page_location: page });
      }
    }
    document.addEventListener("click", trackWhatsApp, true);
    return () => document.removeEventListener("click", trackWhatsApp, true);
  }, [pathname]);

  return null;
}
