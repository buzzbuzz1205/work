import fs from "fs";
import path from "path";
import { FestivalItem, FestivalResponse } from "@/types/festival";
import FestivalApp from "@/components/FestivalApp";

// Next.js page is dynamic by default, but we'll set revalidation for ISR
export const revalidate = 3600; // Revalidate every hour

async function getFestivals(): Promise<FestivalItem[]> {
  const serviceKey = "90a6399dc3655da03f0f2f2e04d6fba9d2685148ac9a938a2a9cfb29ddd8c4d7";
  const url = `https://apis.data.go.kr/6260000/FestivalService/getFestivalKr?serviceKey=${serviceKey}&pageNo=1&numOfRows=100&resultType=json`;

  try {
    // We add a timeout to the fetch to avoid hanging builds if the government API is down
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000); // 8 seconds timeout

    const res = await fetch(url, {
      signal: controller.signal,
      next: { revalidate: 3600 },
    });
    
    clearTimeout(timeoutId);

    if (!res.ok) {
      throw new Error(`Busan Festival API status error: ${res.status}`);
    }
    
    const data = (await res.json()) as FestivalResponse;
    if (data?.getFestivalKr?.item && Array.isArray(data.getFestivalKr.item)) {
      // Normalize coordinate data to numbers and strip trailing spaces/nulls
      return data.getFestivalKr.item.map((item) => ({
        ...item,
        LAT: typeof item.LAT === "string" ? parseFloat(item.LAT) : item.LAT,
        LNG: typeof item.LNG === "string" ? parseFloat(item.LNG) : item.LNG,
      }));
    }
  } catch (error) {
    console.error("Failed to fetch from Busan Festival API. Using fallback data. Error:", error);
  }

  // Fallback: load local JSON sample if API fails/timeouts
  try {
    const filePath = path.join(process.cwd(), "festival_sample.json");
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, "utf-8");
      const data = JSON.parse(fileContent) as FestivalResponse;
      if (data?.getFestivalKr?.item) {
        return data.getFestivalKr.item.map((item) => ({
          ...item,
          LAT: typeof item.LAT === "string" ? parseFloat(item.LAT) : item.LAT,
          LNG: typeof item.LNG === "string" ? parseFloat(item.LNG) : item.LNG,
        }));
      }
    }
  } catch (fallbackError) {
    console.error("Failed to read fallback data:", fallbackError);
  }

  return [];
}

export default async function Home() {
  const festivals = await getFestivals();

  return <FestivalApp initialFestivals={festivals} />;
}
