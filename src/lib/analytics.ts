const measurementId = "G-334JHQX196";
const disableKey = "ga-disable-G-334JHQX196";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    [disableKey]?: boolean;
  }
}

let active = false;
let lastPage = "";

function referrerOrigin() {
  try {
    return new URL(document.referrer).origin;
  } catch {
    return "";
  }
}

export function privacySignal() {
  return navigator.doNotTrack === "1" ||
    ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl === true);
}

export function stopAnalytics() {
  if (location.hostname !== "www.enerzatrc.com.mx") return;
  window[disableKey] = true;
  if (active) {
    active = false;
    lastPage = "";
    window.gtag?.("consent", "update", { analytics_storage: "denied" });
  }
  try {
    for (const name of ["_ga", "_ga_" + measurementId.slice(2)]) {
      for (const scope of ["", "; Domain=www.enerzatrc.com.mx", "; Domain=enerzatrc.com.mx"]) {
        document.cookie = name + "=; Path=/; Max-Age=0; Secure" + scope;
      }
    }
  } catch {
    // Storage may be unavailable in private browsing.
  }
}

export function measurePage(pathname: string) {
  if (location.hostname !== "www.enerzatrc.com.mx" || privacySignal()) return;
  const page = location.origin + pathname;
  const context = { page_location: page, page_referrer: lastPage || referrerOrigin() };
  window[disableKey] = false;
  if (!window.gtag) {
    const queue = (window.dataLayer ??= []);
    window.gtag = function () {
      // The Google tag consumes the arguments object.
      // eslint-disable-next-line prefer-rest-params
      queue.push(arguments);
    };
    window.gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    window.gtag("js", new Date());
    window.gtag("config", measurementId, {
      ...context,
      send_page_view: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    lastPage = page;
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
    tag.referrerPolicy = "origin";
    document.head.appendChild(tag);
  } else if (!active) {
    window.gtag("consent", "update", { analytics_storage: "granted" });
  }
  active = true;
  if (lastPage !== page) {
    window.gtag("config", measurementId, { ...context, send_page_view: false, update: true });
    window.gtag("event", "page_view", context);
    lastPage = page;
  }
}

export function trackWhatsApp(event: MouseEvent) {
  if (!active || privacySignal()) return;
  const link = event.target instanceof Element ? event.target.closest("a") : null;
  if (link?.hostname === "wa.me" && link.protocol === "https:") {
    window.gtag?.("event", "whatsapp_click", { page_location: lastPage });
  }
}

export function trackQuote(service: string) {
  if (!active || privacySignal()) return;
  window.gtag?.("event", "generate_lead", {
    event_category: "contact",
    event_label: service,
  });
}
