"use client";

import clsx from "clsx";
import { ResultStatus } from "../lib/db";
import { useLocaleStore } from "../stores/useLocaleStore";

interface BadgeProps {
  status: ResultStatus;
  className?: string;
}

export function Badge({ status, className }: BadgeProps) {
  const t = useLocaleStore((state) => state.t);
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-3 py-1 text-sm font-medium",
        status === "open"
          ? "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200"
          : "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200",
        className
      )}
      role="status"
      aria-live="polite"
    >
      <span className="sr-only">{t("badge", "status")}:</span>
      {status === "open" ? t("badge", "open") : t("badge", "closed")}
    </span>
  );
}
