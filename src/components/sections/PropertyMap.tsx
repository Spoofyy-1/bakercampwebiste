"use client";
import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MAP_POINTS } from "@/data/property";

/**
 * A real OpenStreetMap (Leaflet) map of the Mt Sunapee area with branded
 * markers for the property and its demand drivers. Tiles are fetched by the
 * browser and warm-filtered via CSS to fit the Aspelin Reitan palette.
 */
export function PropertyMap() {
  const elRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!elRef.current || mapRef.current) return;

    const map = L.map(elRef.current, {
      scrollWheelZoom: false,
      zoomControl: true,
      attributionControl: true,
    });
    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    const markers: L.Marker[] = [];
    MAP_POINTS.forEach((p) => {
      const icon = L.divIcon({
        className: "",
        html: `<div class="brrrr-pin ${p.primary ? "is-primary" : ""}"><span></span></div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });
      const marker = L.marker([p.lat, p.lng], { icon }).addTo(map);
      marker.bindPopup(
        `<div class="brrrr-pop"><strong>${p.name}</strong><em>${p.label}</em><p>${p.note}</p></div>`,
        { closeButton: true, offset: [0, -4] }
      );
      marker.bindTooltip(p.name, {
        permanent: true,
        direction: p.primary ? "right" : "top",
        className: "brrrr-maplabel" + (p.primary ? " is-primary" : ""),
        offset: p.primary ? [10, 0] : [0, -10],
      });
      markers.push(marker);
    });

    const group = L.featureGroup(markers);
    map.fitBounds(group.getBounds().pad(0.28));

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return <div ref={elRef} className="h-[520px] w-full md:h-[600px]" />;
}
