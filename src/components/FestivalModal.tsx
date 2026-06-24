"use client";

import React, { useEffect } from "react";
import { FestivalItem } from "@/types/festival";
import { cleanTitle } from "./FestivalCard";
import { 
  X, Calendar, MapPin, Phone, Globe, Car, Info, CreditCard, ExternalLink, ShieldCheck 
} from "lucide-react";
import dynamic from "next/dynamic";

// Dynamic import for the leaflet map inside the modal
const FestivalMap = dynamic(() => import("./FestivalMap"), {
  ssr: false,
});

interface FestivalModalProps {
  festival: FestivalItem;
  onClose: () => void;
}

export default function FestivalModal({ festival, onClose }: FestivalModalProps) {
  // Prevent background scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const cleanedTitle = cleanTitle(festival.MAIN_TITLE || festival.TITLE);
  const fallbackImage = `https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80`;
  const imageUrl = festival.MAIN_IMG_NORMAL || festival.MAIN_IMG_THUMB || fallbackImage;

  // Check if we have valid coordinates
  const hasCoordinates = festival.LAT && festival.LNG && festival.LAT > 0 && festival.LNG > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-modal-overlay/80 backdrop-blur-md transition-opacity">
      <div 
        className="relative bg-modal-bg border border-modal-border rounded-3xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200 transition-colors duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-input-bg border border-header-border hover:border-text-subtitle text-text-subtitle hover:text-text-title transition cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Content Wrapper (Scrollable) */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 md:p-8 space-y-8">
          
          {/* Header Section */}
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="relative w-full md:w-[320px] aspect-video md:aspect-[4/3] rounded-2xl overflow-hidden bg-input-bg flex-shrink-0 border border-header-border transition-colors duration-300">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageUrl}
                alt={cleanedTitle}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = fallbackImage;
                }}
              />
            </div>
            
            <div className="space-y-4 flex-1">
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                    📍 {festival.GUGUN_NM || "부산"}
                  </span>
                  {festival.USAGE_AMOUNT && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                      💰 {festival.USAGE_AMOUNT.includes("무료") ? "무료 입장" : "유료 축제"}
                    </span>
                  )}
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-text-title leading-tight transition-colors duration-300">
                  {cleanedTitle}
                </h2>
                {festival.SUBTITLE && (
                  <p className="text-text-subtitle font-medium text-sm md:text-base transition-colors duration-300">
                    {festival.SUBTITLE}
                  </p>
                )}
              </div>

              {/* Quick Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs md:text-sm">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-input-bg border border-input-border transition-colors duration-300">
                  <Calendar className="w-4 h-4 text-blue-500 flex-shrink-0" />
                  <div>
                    <div className="text-[10px] text-text-muted font-semibold uppercase">행사 기간</div>
                    <div className="font-semibold text-text-title mt-0.5 transition-colors duration-300">{festival.USAGE_DAY_WEEK_AND_TIME || "기간 정보 없음"}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-input-bg border border-input-border transition-colors duration-300">
                  <MapPin className="w-4 h-4 text-blue-500 flex-shrink-0" />
                  <div>
                    <div className="text-[10px] text-text-muted font-semibold uppercase">행사 장소</div>
                    <div className="font-semibold text-text-title mt-0.5 transition-colors duration-300">{festival.MAIN_PLACE || festival.PLACE}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Description Section */}
          {festival.ITEMCNTNTS && (
            <div className="space-y-3 border-t border-header-border pt-6 transition-colors duration-300">
              <h4 className="text-sm font-bold text-text-subtitle uppercase tracking-wider flex items-center gap-2 transition-colors duration-300">
                <Info className="w-4 h-4 text-blue-500" />
                축제 상세 설명
              </h4>
              <div className="text-text-title leading-relaxed text-sm whitespace-pre-line bg-panel-bg/30 p-5 rounded-2xl border border-panel-border transition-all duration-300">
                {festival.ITEMCNTNTS.trim()}
              </div>
            </div>
          )}

          {/* Additional Info Tab / Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-header-border pt-6 transition-colors duration-300">
            
            {/* Left: General Info Details */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-text-subtitle uppercase tracking-wider transition-colors duration-300">상세 안내</h4>
              
              <div className="space-y-3.5 text-sm">
                {festival.ADDR1 && (
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4.5 h-4.5 text-text-muted mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-text-muted text-xs block">주소</span>
                      <span className="text-text-title font-medium transition-colors duration-300">{festival.ADDR1} {festival.ADDR2}</span>
                    </div>
                  </div>
                )}

                {festival.CNTCT_TEL && (
                  <div className="flex items-start gap-3">
                    <Phone className="w-4.5 h-4.5 text-text-muted mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-text-muted text-xs block">문의 전화</span>
                      <span className="text-text-title font-medium transition-colors duration-300">{festival.CNTCT_TEL}</span>
                    </div>
                  </div>
                )}

                {festival.USAGE_AMOUNT && (
                  <div className="flex items-start gap-3">
                    <CreditCard className="w-4.5 h-4.5 text-text-muted mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-text-muted text-xs block">이용 요금</span>
                      <span className="text-text-title font-medium whitespace-pre-line transition-colors duration-300">{festival.USAGE_AMOUNT}</span>
                    </div>
                  </div>
                )}

                {festival.TRFC_INFO && (
                  <div className="flex items-start gap-3">
                    <Car className="w-4.5 h-4.5 text-text-muted mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-text-muted text-xs block">교통 정보</span>
                      <span className="text-text-title font-medium text-xs md:text-sm whitespace-pre-line transition-colors duration-300">{festival.TRFC_INFO}</span>
                    </div>
                  </div>
                )}

                {festival.MIDDLE_SIZE_RM1 && (
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-4.5 h-4.5 text-text-muted mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-text-muted text-xs block">편의 및 특이사항</span>
                      <span className="text-text-subtitle text-xs font-medium transition-colors duration-300">{festival.MIDDLE_SIZE_RM1}</span>
                    </div>
                  </div>
                )}

                {festival.HOMEPAGE_URL && (
                  <div className="pt-2">
                    <a
                      href={festival.HOMEPAGE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs md:text-sm transition shadow-lg shadow-blue-600/10 cursor-pointer"
                    >
                      <Globe className="w-4 h-4" />
                      공식 홈페이지 바로가기
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Map Location */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-text-subtitle uppercase tracking-wider transition-colors duration-300">위치 지도</h4>
              {hasCoordinates ? (
                <div className="h-[250px] w-full rounded-2xl overflow-hidden border border-header-border shadow-inner">
                  <FestivalMap 
                    festivals={[festival]} 
                    onSelectFestival={() => {}} 
                    zoomLevel={14} 
                    centerOverride={[festival.LAT, festival.LNG]}
                  />
                </div>
              ) : (
                <div className="h-[250px] w-full rounded-2xl border border-dashed border-header-border bg-panel-bg flex flex-col items-center justify-center text-center p-4 transition-colors duration-300">
                  <MapPin className="w-8 h-8 text-text-muted mb-2" />
                  <p className="text-text-muted text-xs font-medium">위치 좌표 정보가 제공되지 않는 축제입니다.</p>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
