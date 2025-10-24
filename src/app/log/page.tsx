"use client";

import { useEffect, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { FileDrop } from "../../components/FileDrop";

export default function LogPage() {
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);

  useEffect(() => {
    let scanner: Html5Qrcode | null = null;
    let cancelled = false;

    async function startScanner() {
      try {
        const cameras = await Html5Qrcode.getCameras();
        if (!cameras.length) {
          setCameraError("No camera available");
          return;
        }
        if (cancelled) return;
        scanner = new Html5Qrcode("qr-reader");
        await scanner.start(
          { facingMode: "environment" },
          { fps: 10, qrbox: { width: 250, height: 250 } },
          (decodedText) => {
            setScanResult(decodedText);
          },
          undefined
        );
      } catch (error) {
        setCameraError(error instanceof Error ? error.message : "Unable to start scanner");
      }
    }

    startScanner();

    return () => {
      cancelled = true;
      if (scanner) {
        scanner.stop().catch(() => null);
        scanner.clear();
      }
    };
  }, []);

  return (
    <div className="space-y-6">
      <section className="rounded border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Scan inspection QR code</h2>
        <div id="qr-reader" className="h-64 w-full rounded bg-gray-100" role="img" aria-label="qr-scanner" />
        {scanResult && (
          <p className="mt-3 rounded bg-emerald-100 p-3 text-emerald-800" role="status">
            {scanResult}
          </p>
        )}
        {cameraError && (
          <div className="mt-4 space-y-3">
            <p className="text-sm text-gray-600">
              {cameraError}. Use the upload fallback below.
            </p>
            <FileDrop
              id="qr-upload"
              onFiles={() => setScanResult("Uploaded evidence accepted")}
            />
          </div>
        )}
      </section>
    </div>
  );
}
