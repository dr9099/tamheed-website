"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, RefreshCw } from "lucide-react";

export function StatsToolbar() {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    router.refresh();
    setTimeout(() => setRefreshing(false), 500);
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/stats/auth", { method: "DELETE" });
    } finally {
      router.refresh();
      setLoggingOut(false);
    }
  };

  return (
    <div className="flex items-center gap-2.5">
      <button
        type="button"
        onClick={handleRefresh}
        disabled={refreshing}
        className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs sm:text-sm font-display font-bold text-brand-petrol border border-brand/20 shadow-sm transition-colors hover:bg-brand-surface cursor-pointer disabled:opacity-60"
      >
        <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
        <span>تحديث</span>
      </button>

      <button
        type="button"
        onClick={handleLogout}
        disabled={loggingOut}
        className="inline-flex items-center gap-2 rounded-full bg-brand-petrol/8 px-4 py-2 text-xs sm:text-sm font-display font-bold text-brand-deep transition-colors hover:bg-brand-petrol hover:text-white cursor-pointer disabled:opacity-60"
      >
        <LogOut className="w-4 h-4" />
        <span>خروج</span>
      </button>
    </div>
  );
}
