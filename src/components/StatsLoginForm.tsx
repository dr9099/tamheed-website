"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, Lock } from "lucide-react";

export function StatsLoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!password.trim()) {
      setError("يرجى إدخال كلمة المرور.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/stats/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as {
          error?: string;
        };
        setError(data.error || "تعذّر تسجيل الدخول. تحقق من كلمة المرور.");
        setSubmitting(false);
        return;
      }

      setPassword("");
      router.refresh();
    } catch {
      setError("حدث خطأ في الاتصال. حاول مرة أخرى.");
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md rounded-3xl bg-white p-7 sm:p-8 border border-brand/15 shadow-xl shadow-brand-petrol/8">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/12 text-brand mx-auto">
        <Lock className="w-6 h-6" />
      </div>

      <h1 className="mt-5 text-center font-display font-extrabold text-2xl text-brand-petrol">
        لوحة الإحصائيات
      </h1>
      <p className="mt-2 text-center text-sm text-ink-muted leading-relaxed">
        أدخل كلمة مرور الإحصائيات لعرض عدد الزوار وتحميلات الأندرويد والديسكتوب.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="stats-password"
            className="block text-sm font-medium text-brand-deep mb-2"
          >
            كلمة المرور
          </label>
          <div className="relative">
            <input
              id="stats-password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-2xl border border-brand/25 bg-brand-ice px-4 py-3 text-sm text-brand-petrol placeholder:text-ink-muted/60 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
            <KeyRound className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-red-700"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full inline-flex items-center justify-center rounded-2xl bg-brand-petrol px-5 py-3 text-sm font-display font-bold text-white shadow-lg shadow-brand-petrol/15 transition-all hover:bg-brand-deep disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          {submitting ? "جارٍ التحقق..." : "دخول إلى الإحصائيات"}
        </button>
      </form>
    </div>
  );
}
