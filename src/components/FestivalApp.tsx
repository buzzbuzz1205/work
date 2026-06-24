"use client";

import React, { useState, useEffect } from "react";
import { FestivalItem } from "@/types/festival";
import FestivalDashboard from "./FestivalDashboard";
import { Sun, Moon } from "lucide-react";

interface FestivalAppProps {
  initialFestivals: FestivalItem[];
}

export default function FestivalApp({ initialFestivals }: FestivalAppProps) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);

  // Sync theme with localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "dark" | "light" | null;
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      const systemPreference = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      setTheme(systemPreference);
    }
    setMounted(true);
  }, []);

  // Update document body class list when theme changes
  useEffect(() => {
    if (!mounted) return;
    
    if (theme === "dark") {
      document.body.classList.add("dark");
      document.body.classList.remove("light");
    } else {
      document.body.classList.add("light");
      document.body.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme, mounted]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="min-h-screen bg-app-bg text-app-fg flex flex-col antialiased transition-colors duration-300">
      {/* Header */}
      <header className="border-b border-header-border bg-header-bg backdrop-blur-md sticky top-0 z-50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              🌊 BUSAN FESTIVAL
            </span>
            <span className="hidden sm:inline px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-500 border border-blue-500/20">
              부산 축제 지도
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden md:inline text-xs text-text-subtitle font-medium">
              부산광역시 축제 안내 서비스
            </span>

            {/* Dark/Light Mode Toggle Switch */}
            <button
              onClick={toggleTheme}
              className="relative p-2 rounded-xl border border-header-border bg-card-bg hover:bg-panel-bg text-text-subtitle hover:text-text-title transition shadow-sm flex items-center gap-2 cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="w-4 h-4 text-amber-500 animate-pulse" />
                  <span className="text-xs font-semibold">Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-indigo-500" />
                  <span className="text-xs font-semibold">Dark Mode</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Welcoming Banner (Hero Section) */}
        <div className="bg-gradient-to-r from-blue-600/10 via-indigo-600/5 to-purple-600/10 border border-header-border rounded-3xl p-6 md:p-8 space-y-3 relative overflow-hidden backdrop-blur-sm transition-colors duration-300">
          {/* Ambient light glow behind text */}
          <div className="absolute -right-16 -top-16 w-48 h-48 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-16 -bottom-16 w-48 h-48 bg-purple-500/15 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-2 relative z-10">
            <h1 className="text-xl md:text-3xl font-extrabold text-text-title tracking-tight flex items-center gap-2.5">
              🌊 부산에 오신 것을 환영합니다!
            </h1>
            <p className="text-sm md:text-base text-text-subtitle max-w-4xl leading-relaxed">
              사계절 내내 바다와 빛, 그리고 열정이 가득한 도시 부산에서 개최되는 다채로운 축제 소식을 실시간으로 제공합니다. 
              지도 상에서 위치를 직관적으로 탐색하고, 구/군 행정구역별 필터와 편리한 검색으로 원하시는 축제 정보를 쉽게 찾아보세요!
            </p>
          </div>
        </div>

        {/* Dashboard Component */}
        <FestivalDashboard initialFestivals={initialFestivals} />
      </main>

      {/* Footer */}
      <footer className="border-t border-header-border bg-card-bg/40 py-6 text-center text-sm text-text-muted transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4">
          <p>© {new Date().getFullYear()} Busan Festival Guide. Powered by 공공데이터포털 & Next.js.</p>
        </div>
      </footer>
    </div>
  );
}
