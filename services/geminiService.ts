
import { GoogleGenAI, Type } from "@google/genai";
import { Location } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * 利用 Gemini Google Search 工具獲取指定地點的極時天氣細節
 */
export const getRealtimeWeather = async (locationName: string, destination: string) => {
  const prompt = `請查詢並提供 ${destination} 的 ${locationName} 目前的即時天氣資訊。
  必須包含：
  1. 氣溫 (temp)
  2. 體感溫度 (feelsLike)
  3. 天氣狀況 (condition，如：大雪、小雨、晴朗)
  4. 降雨機率 (rainChance)
  5. 濕度 (humidity)
  6. 紫外線指數 (uvIndex，數字 1-11+)
  7. 降雪量 (snowfall，若無則回傳 "0mm")
  
  請以 JSON 格式回傳，例如：{"temp": 2, "condition": "大雪", "icon": "fa-snowflake", "uvIndex": 1, "snowfall": "15mm", "humidity": "85%"}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }]
      }
    });

    const text = response.text;
    if (!text) return null;

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[0]);
      } catch (e) {
        console.error("JSON 解析錯誤:", e);
      }
    }
    return null;
  } catch (error) {
    console.error("獲取天氣失敗:", error);
    return null;
  }
};

/**
 * 優化路線並考慮地理效率
 */
export const optimizeRoute = async (locations: Location[], destination: string) => {
  const prompt = `
    我有一組在 ${destination} 的旅遊景點。目前的順序是：${locations.map(l => l.name).join(', ')}。
    請重新排列這些景點，以創造地理上最有效率的路線。
    請以 JSON 格式回傳結果，結構如下：
    {
      "optimizedOrder": [
        { "locationName": "景點名稱", "suggestedTime": "10:00", "weatherAdvice": "建議內容" }
      ]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }]
      }
    });

    const text = response.text;
    if (!text) return null;

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        const data = JSON.parse(jsonMatch[0]);
        return data.optimizedOrder;
      } catch (e) {
        console.error("JSON 解析錯誤:", e);
      }
    }
    return null;
  } catch (error) {
    console.error("AI 路線優化失敗:", error);
    return null;
  }
};
