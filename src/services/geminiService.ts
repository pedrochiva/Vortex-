import { GoogleGenAI, Type, ThinkingLevel } from "@google/genai";
import { VideoMetadata } from "../types.ts";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

// Simple in-memory cache for search results
const searchCache = new Map<string, VideoMetadata[]>();

export async function searchVideos(query: string): Promise<VideoMetadata[]> {
  if (!query) return [];
  
  const normalizedQuery = query.trim().toLowerCase();
  if (searchCache.has(normalizedQuery)) {
    return searchCache.get(normalizedQuery)!;
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Search real YouTube videos for: "${query}". 
      Return 6 objects. 
      CRITICAL: You must find the REAL 11-character YouTube video ID (e.g. dQw4w9WgXcQ) from the search results.
      The 'videoId' field MUST be this 11-character ID.
      The 'thumbnail' should be 'https://img.youtube.com/vi/[videoId]/maxresdefault.jpg'.
      The 'url' should be 'https://www.youtube.com/watch?v=[videoId]'.`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              thumbnail: { type: Type.STRING },
              duration: { type: Type.STRING },
              views: { type: Type.STRING },
              author: { type: Type.STRING },
              source: { type: Type.STRING, enum: ["youtube"] },
              url: { type: Type.STRING },
              videoId: { type: Type.STRING },
              category: { type: Type.STRING }
            },
            required: ["id", "title", "thumbnail", "duration", "views", "author", "source", "url", "videoId"]
          }
        }
      }
    });

    const results = JSON.parse(response.text || "[]") as any[];
    searchCache.set(normalizedQuery, results);
    return results;
  } catch (error) {
    console.error("Search failed:", error);
    return [];
  }
}
