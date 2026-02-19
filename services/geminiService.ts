
import { GoogleGenAI, Type } from "@google/genai";

/**
 * Creates a fresh instance of the GoogleGenAI client using the current environment's API key.
 * This ensures the most up-to-date key (from user selection if applicable) is always used.
 */
const getAIClient = () => {
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

// 1. Creative Strategist Chat (Gemini 3 Pro + Search Grounding)
export const sendStrategicChat = async (message: string) => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: message,
    config: {
        systemInstruction: "You are the Lead Creative Strategist at FYNX, a high-end graphic design agency. Your goal is to provide deep, insightful brand strategy advice. Use Google Search to find current design trends, competitor moves, and market data. Be professional, visionary, and persuasive.",
        tools: [{ googleSearch: {} }],
        // Pro models allow thinking budget for enhanced reasoning
        thinkingConfig: { thinkingBudget: 4000 },
        maxOutputTokens: 2000
    }
  });
  
  return {
    text: response.text,
    sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
  };
};

// 2. High-End Image Generation (Gemini 3 Pro Image)
export const generatePremiumAsset = async (prompt: string, aspectRatio: string = "16:9") => {
    // Check for API key selection for premium models as required by guidelines
    const aistudio = (window as any).aistudio;
    if (aistudio && !await aistudio.hasSelectedApiKey()) {
        await aistudio.openSelectKey();
        // Proceeding after triggering select key as per guidelines to avoid race condition delays
    }

    const ai = getAIClient(); 
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-pro-image-preview',
            contents: {
                parts: [{ text: `High-end professional graphic design asset, commercial quality, detailed textures, luxury aesthetic: ${prompt}` }]
            },
            config: {
                imageConfig: {
                    aspectRatio: aspectRatio as any,
                    imageSize: "2K"
                }
            }
        });

        for (const part of response.candidates?.[0]?.content?.parts || []) {
            if (part.inlineData) {
                return `data:image/png;base64,${part.inlineData.data}`;
            }
        }
        throw new Error("No image generated");
    } catch (error: any) {
        // Handle "Requested entity was not found." by prompting for key again as per guidelines
        if (error.message?.includes("Requested entity was not found.") && aistudio) {
            await aistudio.openSelectKey();
        }
        throw error;
    }
};

// 3. Brand Audit / Image Analysis (Gemini 3 Pro)
export const performBrandAudit = async (base64Image: string, mimeType: string) => {
    const ai = getAIClient();
    const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: {
            parts: [
                {
                    inlineData: {
                        data: base64Image,
                        mimeType: mimeType
                    }
                },
                { text: "Perform a professional brand audit on this visual. Evaluate: 1. Color Harmony, 2. Typography Effectiveness, 3. Market Positioning, 4. Scalability. Provide constructive, high-level improvements." }
            ]
        },
        config: {
            thinkingConfig: { thinkingBudget: 2048 }
        }
    });
    return response.text;
};

// 4. Veo Motion Studio
export const generateMotionClip = async (prompt: string, aspectRatio: '16:9' | '9:16') => {
    const aistudio = (window as any).aistudio;
    if (aistudio && !await aistudio.hasSelectedApiKey()) {
        await aistudio.openSelectKey();
        // Proceeding after triggering select key as per guidelines
    }

    const ai = getAIClient(); 
    try {
        let operation = await ai.models.generateVideos({
            model: 'veo-3.1-fast-generate-preview',
            prompt: `High-end motion graphics for a luxury brand: ${prompt}`,
            config: {
                numberOfVideos: 1,
                aspectRatio: aspectRatio,
                resolution: '1080p'
            }
        });

        while (!operation.done) {
            await new Promise(resolve => setTimeout(resolve, 10000)); // 10s polling as recommended
            operation = await ai.operations.getVideosOperation({ operation: operation });
        }

        const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
        if (!videoUri) throw new Error("Video generation failed to return a URI.");

        // Append API key when fetching from the download link as per guidelines
        const videoRes = await fetch(`${videoUri}&key=${process.env.API_KEY}`);
        const blob = await videoRes.blob();
        return URL.createObjectURL(blob);
    } catch (error: any) {
        // Handle "Requested entity was not found." by prompting for key again
        if (error.message?.includes("Requested entity was not found.") && aistudio) {
            await aistudio.openSelectKey();
        }
        throw error;
    }
};

export const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            const result = reader.result as string;
            resolve(result.split(',')[1]);
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
};
