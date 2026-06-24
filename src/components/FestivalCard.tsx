"use client";

import React from "react";
import { FestivalItem } from "@/types/festival";
import { Calendar, MapPin, ArrowRight } from "lucide-react";

interface FestivalCardProps {
  festival: FestivalItem;
  onOpenDetail: (festival: FestivalItem) => void;
}

export function cleanTitle(title: string): string {
  if (!title) return "";
  // Strip patterns like (한,영, 중간,중번,일), (한,영,일,중), etc.
  return title.replace(/\([^)]*\)/g, "").trim();
}

export default function FestivalCard({ festival, onOpenDetail }: FestivalCardProps) {
  const cleanedTitle = cleanTitle(festival.MAIN_TITLE || festival.TITLE);

  // Determine a default cover color or pattern based on UC_SEQ for cards without images
  const fallbackImage = `https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80`;

  const imageUrl = festival.MAIN_IMG_THUMB || festival.MAIN_IMG_NORMAL || fallbackImage;

  return (
    <div 
      onClick={() => onOpenDetail(festival)}
      className="group bg-card-bg border border-card-border hover:border-blue-500/50 rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-blue-500/5 transition-all duration-300 flex flex-col h-full hover:-translate-y-1"
    >
      {/* Image container */}
      <div className="relative aspect-video w-full overflow-hidden bg-input-bg transition-colors duration-300">
        {/* District tag */}
        <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md text-xs font-semibold bg-tag-bg-inactive/90 backdrop-blur-sm text-blue-600 dark:text-blue-400 border border-tag-border-inactive transition-all duration-300">
          📍 {festival.GUGUN_NM || "부산"}
        </span>
        
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={cleanedTitle}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src = fallbackImage;
          }}
        />
      </div>

      {/* Card Content */}
      <div className="p-5 flex flex-col flex-grow justify-between">
        <div className="space-y-2.5">
          <div className="space-y-1">
            <h3 className="font-bold text-lg text-text-title group-hover:text-blue-500 dark:group-hover:text-blue-400 line-clamp-1 transition-colors duration-300">
              {cleanedTitle}
            </h3>
            {festival.SUBTITLE && (
              <p className="text-xs text-text-subtitle line-clamp-1 font-medium transition-colors duration-300">
                {festival.SUBTITLE}
              </p>
            )}
          </div>
          
          <div className="space-y-1.5 pt-2 text-xs text-text-subtitle font-medium transition-colors duration-300">
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-blue-500/80 flex-shrink-0" />
              <span className="line-clamp-1">{festival.USAGE_DAY_WEEK_AND_TIME || "기간 정보 없음"}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-blue-500/80 flex-shrink-0" />
              <span className="line-clamp-1">{festival.MAIN_PLACE || festival.PLACE}</span>
            </div>
          </div>
        </div>

        <div className="pt-5 border-t border-header-border mt-4 flex items-center justify-between transition-colors duration-300">
          <span className="text-xs text-text-muted font-medium transition-colors duration-300">
            {festival.USAGE_AMOUNT ? (
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{festival.USAGE_AMOUNT}</span>
            ) : (
              "요금 정보 없음"
            )}
          </span>
          <span className="flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 group-hover:text-blue-500 dark:group-hover:text-blue-300 transition-colors">
            자세히 보기
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </div>
    </div>
  );
}
