"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { measurePage, privacySignal, stopAnalytics, trackWhatsApp } from "@/lib/analytics";

const key = "enerza.analytics.v1";
type Choice = "accepted" | "declined" | "pending" | "blocked";

function readChoice(): Choice {
  if (privacySignal()) return "blocked";
  try {
    const stored = localStorage.getItem(key);
    if (stored === "accepted" || stored === "declined") return stored;
  } catch {
    // Keep the choice in memory if browser storage is blocked.
  }
  return "pending";
}

export function SiteAnalytics() {
  const pathname = usePathname();
  const [choice, setChoice] = useState<Choice>();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    function sync() {
      const next = readChoice();
      if (next !== "accepted") stopAnalytics();
      setChoice(next);
      setOpen(next === "pending");
    }
    function onStorage(event: StorageEvent) {
      if (event.key === key || event.key === null) sync();
    }
    function onShow(event: PageTransitionEvent) {
      if (event.persisted) sync();
    }
    sync();
    window.addEventListener("storage", onStorage);
    window.addEventListener("pageshow", onShow);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pageshow", onShow);
    };
  }, []);

  useEffect(() => {
    if (choice !== "accepted" || !pathname) return;
    measurePage(pathname);
    document.addEventListener("click", trackWhatsApp, true);
    return () => document.removeEventListener("click", trackWhatsApp, true);
  }, [choice, pathname]);

  function choose(next: "accepted" | "declined") {
    if (next === "declined" || privacySignal()) stopAnalytics();
    try {
      localStorage.setItem(key, next);
    } catch {
      // In this case the preference lasts until the next full page load.
    }
    setChoice(privacySignal() ? "blocked" : next);
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  if (choice === "blocked") return <span>Analítica bloqueada por tu navegador</span>;

  return (
    <>
      <button
        type="button"
        ref={trigger}
        aria-expanded={open}
        aria-controls={open ? "cookie-options" : undefined}
        className="transition hover:text-white"
        onClick={() => {
          setOpen(true);
          requestAnimationFrame(() => panel.current?.focus({ preventScroll: true }));
        }}
      >
        Configurar cookies
      </button>
      {open && (
        <section
          id="cookie-options"
          aria-labelledby="cookie-title"
          tabIndex={-1}
          ref={panel}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setOpen(false);
              trigger.current?.focus({ preventScroll: true });
            }
          }}
          className="fixed inset-x-3 bottom-20 z-30 max-h-[calc(100dvh-6rem)] overflow-auto rounded-2xl border border-border bg-card p-4 text-left text-foreground shadow-xl md:bottom-5 md:left-5 md:right-auto md:w-96"
        >
          <h2 id="cookie-title" className="flex items-center gap-2 font-heading text-base font-semibold">
            <ShieldCheck aria-hidden className="h-5 w-5 text-emerald-700" />
            Cookies de análisis
          </h2>
          <p className="mt-2 text-sm leading-5 text-slate-600">
            Si aceptas, usamos Google Analytics para medir visitas, clics en WhatsApp
            y solicitudes de cotización. Sin publicidad personalizada.{" "}
            <Link href="/privacidad#cookies" className="font-medium text-emerald-800 underline underline-offset-2">
              Privacidad
            </Link>
          </p>
          {choice !== "pending" && (
            <p className="mt-2 text-xs font-medium">
              {choice === "accepted" ? "Análisis activado" : "Análisis desactivado"}
            </p>
          )}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Button type="button" variant="outline" aria-pressed={choice === "declined"} onClick={() => choose("declined")}>
              Rechazar
            </Button>
            <Button type="button" className="text-secondary" aria-pressed={choice === "accepted"} onClick={() => choose("accepted")}>
              Aceptar
            </Button>
          </div>
        </section>
      )}
    </>
  );
}
