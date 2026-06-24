import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "부산 축제 지도 | 실시간 부산 축제 정보 및 교통 안내",
  description: "부산광역시에서 개최되는 다양한 여름/사계절 축제들의 일정, 상세 내용, 교통 정보, 요금 등을 한눈에 확인하고 위치를 지도로 확인하세요.",
  keywords: "부산 축제, 부산 여행, 부산바다축제, 센텀맥주축제, 수국축제, 부산 축제 지도, 공공데이터",
  authors: [{ name: "Busan Festival Guide Team" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-app-bg text-app-fg selection:bg-blue-600/30 selection:text-blue-200 transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
