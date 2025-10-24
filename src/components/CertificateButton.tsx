"use client";

import { useCallback } from "react";
import jsPDF from "jspdf";
import { useLocaleStore } from "../stores/useLocaleStore";

interface CertificateButtonProps {
  description: string;
  location: string;
}

export function CertificateButton({ description, location }: CertificateButtonProps) {
  const t = useLocaleStore((state) => state.t);

  const handleClick = useCallback(() => {
    const pdf = new jsPDF();
    pdf.setFontSize(18);
    pdf.text(t("certificate", "title"), 20, 30);
    pdf.setFontSize(12);
    pdf.text(`${t("certificate", "body")}`, 20, 50, { maxWidth: 170 });
    pdf.text(`• ${description}`, 20, 80);
    pdf.text(`• ${location}`, 20, 90);
    pdf.text(`${t("certificate", "footer")} ${new Date().toLocaleDateString()}`, 20, 120);
    pdf.save("adonready-certificate.pdf");
  }, [description, location, t]);

  return (
    <button
      type="button"
      onClick={handleClick}
      className="rounded border border-primary px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/10"
    >
      {t("certificate", "download")}
    </button>
  );
}
