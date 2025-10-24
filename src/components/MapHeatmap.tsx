"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { InspectionResult } from "../lib/db";

interface MapHeatmapProps {
  points: InspectionResult[];
}

export function MapHeatmap({ points }: MapHeatmapProps) {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const instanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;
    if (!instanceRef.current) {
      instanceRef.current = L.map(mapRef.current, {
        center: [37.7749, -122.4194],
        zoom: 12,
        zoomControl: true
      });
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(instanceRef.current);
    }
    const map = instanceRef.current;
    const heatLayer = L.layerGroup();
    points.forEach((result) => {
      const intensity = result.status === "open" ? 1 : 0.4;
      L.circleMarker(result.coordinates, {
        radius: 20 * intensity,
        color: intensity > 0.7 ? "#ef4444" : "#22c55e",
        fillColor: intensity > 0.7 ? "#fca5a5" : "#86efac",
        fillOpacity: 0.6,
        stroke: false
      })
        .bindTooltip(result.description, { direction: "top" })
        .addTo(heatLayer);
    });
    heatLayer.addTo(map);
    return () => {
      heatLayer.remove();
    };
  }, [points]);

  return <div ref={mapRef} className="h-96 w-full rounded" aria-label="risk-heatmap" role="region" />;
}
