"use client";

import { useEffect, useState } from "react";
import { googleAnalyticsId, whatsAppConversion } from "@/lib/google-tags";
import {
  getOpeningStatus,
  type OpeningStatus as Status,
} from "@/lib/opening-hours";

export function OpeningStatus() {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    try {
      setStatus(getOpeningStatus(new Date()));
    } catch {
      // Keep the source's static opening-hours label if Intl is unavailable.
    }
  }, []);

  return (
    <span
      className={`selo${status ? (status.isOpen ? " aberto" : " fechado") : ""}`}
      id="status"
      role="status"
    >
      <i className="dot" aria-hidden="true" />
      <b id="st">{status?.text ?? "Aberto de seg a sex até 23h"}</b>
    </span>
  );
}

export function CurrentYear() {
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span id="ano">{year}</span>;
}

export function RevealAnimations() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("ok"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("ok");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}

export function WhatsAppClickTracking() {
  useEffect(() => {
    const track = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;

      const isStoreLink =
        (link.origin === "https://wa.me" &&
          /^\/5521972101919\/?$/.test(link.pathname)) ||
        (link.origin === "https://api.whatsapp.com" &&
          /^\/send\/?$/.test(link.pathname) &&
          new URLSearchParams(link.search).get("phone") === "5521972101919");
      if (!isStoreLink) return;

      const analytics = window as Window & {
        dataLayer?: unknown[];
        gtag?: (...args: unknown[]) => void;
      };
      analytics.gtag?.("event", "conversion", whatsAppConversion);
      analytics.dataLayer?.push({ event: "whatsapp_click" });
      analytics.gtag?.("event", "whatsapp_click", { send_to: googleAnalyticsId });
    };
    document.addEventListener("click", track);
    return () => document.removeEventListener("click", track);
  }, []);

  return null;
}
