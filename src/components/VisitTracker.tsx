"use client";

import { useEffect } from "react";

const SESSION_KEY = "tmheed_visit_logged";

export function VisitTracker() {
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") {
        return;
      }
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // sessionStorage may be unavailable in strict privacy modes
    }

    fetch("/api/visit", {
      method: "POST",
      keepalive: true,
      credentials: "same-origin",
    }).catch(() => {
      // Never disturb visitors if analytics fails
    });
  }, []);

  return null;
}
