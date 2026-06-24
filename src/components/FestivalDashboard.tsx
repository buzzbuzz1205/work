"use client";

import React, { useState, useMemo } from "react";
import { FestivalItem } from "@/types/festival";
import FestivalCard from "./FestivalCard";
import FestivalModal from "./FestivalModal";
import dynamic from "next/dynamic";
import { Search, Grid, Map as MapIcon, SlidersHorizontal, Info, RefreshCw } from "lucide-react";

// Dynamically import the Map component because it relies on leaflet (browser window object)
const FestivalMap = dynamic(() => import("./FestivalMap"), {
  ssr: false,
  loading: () => (
    <div className="h-[600px] w-full rounded-2xl bg-slate-900 border border-slate-800 flex flex-col items-center justify-center gap-3">
      <RefreshCw className="w-8 h-8 text-blue-500 animate-spin" />
      <span className="text-slate-400 text-sm">지도를 불러오는 중입니다...</span>
    </div>
  ),
});

interface FestivalDashboardProps {
  initialFestivals: FestivalItem[];
}

export default function FestivalDashboard({ initialFestivals }: FestivalDashboardProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGugun, setSelectedGugun] = useState<string>("전체");
  const [viewMode, setViewMode] = useState<"grid" | "map">("grid");
  const [selectedFestival, setSelectedFestival] = useState<FestivalItem | null>(null);

  // Extract unique Gugun names
  const guguns = useMemo(() => {
    const list = new Set<string>();
    initialFestivals.forEach((item) => {
      if (item.GUGUN_NM && item.GUGUN_NM.trim()) {
        list.add(item.GUGUN_NM.trim());
      }
    });
    return ["전체", ...Array.from(list).sort()];
  }, [initialFestivals]);

  // Filter festivals based on search query and gugun
  const filteredFestivals = useMemo(() => {
    return initialFestivals.filter((festival) => {
      const matchGugun = selectedGugun === "전체" || festival.GUGUN_NM === selectedGugun;

      const title = festival.MAIN_TITLE || "";
      const subtitle = festival.SUBTITLE || "";
      const description = festival.ITEMCNTNTS || "";
      const place = festival.PLACE || "";
      const mainPlace = festival.MAIN_PLACE || "";

      const query = searchQuery.toLowerCase().trim();
      const matchSearch =
        query === "" ||
        title.toLowerCase().includes(query) ||
        subtitle.toLowerCase().includes(query) ||
        description.toLowerCase().includes(query) ||
        place.toLowerCase().includes(query) ||
        mainPlace.toLowerCase().includes(query);

      return matchGugun && matchSearch;
    });
  }, [initialFestivals, searchQuery, selectedGugun]);

  const handleOpenDetail = (festival: FestivalItem) => {
    setSelectedFestival(festival);
  };

  const handleCloseDetail = () => {
    setSelectedFestival(null);
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters Section */}
      <div className="bg-panel-bg border border-panel-border rounded-2xl p-6 backdrop-blur-sm space-y-4 transition-colors duration-300">
        {/* Row 1: Search & View Toggle */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-md">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-subtitle">
              <Search className="w-5 h-5" />
            </span>
            <input
              type="text"
              placeholder="축제 이름, 장소, 내용 등으로 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-input-bg border border-input-border focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 text-text-title placeholder-text-muted transition-all outline-none text-sm duration-300"
            />
          </div>

          <div className="flex bg-toggle-container-bg p-1.5 rounded-xl border border-header-border self-stretch md:self-auto justify-center transition-colors duration-300">
            <button
              onClick={() => setViewMode("grid")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition cursor-pointer ${
                viewMode === "grid"
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                  : "text-text-subtitle hover:text-text-title"
              }`}
            >
              <Grid className="w-4 h-4" />
              카드 보기
            </button>
            <button
              onClick={() => setViewMode("map")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition cursor-pointer ${
                viewMode === "map"
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                  : "text-text-subtitle hover:text-text-title"
              }`}
            >
              <MapIcon className="w-4 h-4" />
              지도 보기
            </button>
          </div>
        </div>

        {/* Row 2: Gugun District Scrollable Buttons */}
        <div className="border-t border-header-border pt-4 transition-colors duration-300">
          <div className="flex items-center gap-2 mb-2.5 text-xs font-semibold text-text-subtitle">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            구/군 지역 선택
          </div>
          <div className="flex flex-wrap gap-2 max-h-36 overflow-y-auto pr-2 custom-scrollbar">
            {guguns.map((gugun) => (
              <button
                key={gugun}
                onClick={() => setSelectedGugun(gugun)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
                  selectedGugun === gugun
                    ? "bg-blue-500/20 text-blue-600 dark:text-blue-400 border-blue-500/40 shadow-sm shadow-blue-500/5"
                    : "bg-tag-bg-inactive text-tag-text-inactive border-tag-border-inactive hover:border-text-muted hover:text-text-title"
                }`}
              >
                {gugun}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Counter */}
        <div className="flex items-center justify-between text-xs text-text-muted pt-2 font-medium">
          <div className="flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-text-muted" />
            <span>총 {initialFestivals.length}개 축제 중 {filteredFestivals.length}개 표시됨</span>
          </div>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 transition font-semibold cursor-pointer"
            >
              검색 초기화
            </button>
          )}
        </div>
      </div>

      {/* Grid or Map View Rendering */}
      {viewMode === "grid" ? (
        filteredFestivals.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFestivals.map((festival) => (
              <FestivalCard
                key={festival.UC_SEQ}
                festival={festival}
                onOpenDetail={handleOpenDetail}
              />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center border border-dashed border-header-border rounded-2xl bg-panel-bg/30">
            <p className="text-text-subtitle font-medium">일치하는 축제 정보가 없습니다.</p>
            <p className="text-text-muted text-sm mt-1">검색어나 선택 지역을 확인해 주세요.</p>
          </div>
        )
      ) : (
        <div className="h-[600px] w-full rounded-2xl overflow-hidden border border-header-border shadow-2xl relative">
          <FestivalMap
            festivals={filteredFestivals}
            onSelectFestival={handleOpenDetail}
          />
        </div>
      )}

      {/* Detailed Slide-over Modal */}
      {selectedFestival && (
        <FestivalModal
          festival={selectedFestival}
          onClose={handleCloseDetail}
        />
      )}
    </div>
  );
}
