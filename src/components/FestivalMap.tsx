"use client";

import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { FestivalItem } from "@/types/festival";
import { cleanTitle } from "./FestivalCard";

// Import leaflet styles
import "leaflet/dist/leaflet.css";

// Setup default marker icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

interface FestivalMapProps {
  festivals: FestivalItem[];
  onSelectFestival: (festival: FestivalItem) => void;
  zoomLevel?: number;
  centerOverride?: [number, number];
}

export default function FestivalMap({
  festivals,
  onSelectFestival,
  zoomLevel = 11,
  centerOverride,
}: FestivalMapProps) {
  // Center of Busan: [35.179554, 129.075641]
  const defaultCenter: [number, number] = [35.179554, 129.075641];
  const center = centerOverride || defaultCenter;

  // Filter out any festivals that don't have valid coordinates
  const validFestivals = festivals.filter(
    (f) => f.LAT && f.LNG && typeof f.LAT === "number" && typeof f.LNG === "number"
  );

  return (
    <MapContainer
      center={center}
      zoom={zoomLevel}
      scrollWheelZoom={true}
      className="h-full w-full z-10"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {validFestivals.map((festival) => {
        const cleanedTitle = cleanTitle(festival.MAIN_TITLE || festival.TITLE);
        return (
          <Marker
            key={festival.UC_SEQ}
            position={[festival.LAT, festival.LNG]}
          >
            <Popup className="custom-popup">
              <div className="p-1 space-y-1.5 text-slate-900 min-w-[150px]">
                <div className="font-bold text-sm leading-tight text-blue-900">
                  {cleanedTitle}
                </div>
                {festival.GUGUN_NM && (
                  <span className="inline-block px-1.5 py-0.5 rounded text-[10px] bg-blue-105 text-blue-800 font-semibold border border-blue-200">
                    {festival.GUGUN_NM}
                  </span>
                )}
                <div className="text-[11px] text-slate-700 font-medium">
                  📍 {festival.MAIN_PLACE || festival.PLACE}
                </div>
                <div className="text-[10px] text-slate-500">
                  📅 {festival.USAGE_DAY_WEEK_AND_TIME || "기간 정보 없음"}
                </div>
                <div className="pt-1.5 border-t border-slate-100">
                  <button
                    onClick={() => onSelectFestival(festival)}
                    className="w-full text-center py-1 text-xs font-bold text-white bg-blue-600 rounded hover:bg-blue-500 transition cursor-pointer"
                  >
                    상세 정보 보기
                  </button>
                </div>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
