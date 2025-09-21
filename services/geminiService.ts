import { GoogleGenAI, Modality } from "@google/genai";
import { SCENE_1_PROMPT, SCENE_3_PROMPT, VIDEO_PROMPT, LETTER_PROMPT } from '../constants';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
};

const generateImageScene = async (backgroundPart: any, petPart: any, prompt: string): Promise<string> => {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image-preview',
        contents: { parts: [backgroundPart, petPart, { text: prompt }] },
        config: { responseModalities: [Modality.IMAGE, Modality.TEXT] }
    });

    const imagePart = response.candidates?.[0]?.content?.parts.find(part => part.inlineData);
    if (!imagePart?.inlineData) {
        const candidate = response.candidates?.[0];
        const reason = candidate?.finishReason;
        console.error("Image generation failed. Full candidate:", JSON.stringify(candidate, null, 2));
        if (reason === 'SAFETY') {
            throw new Error('Image generation failed: The provided content was flagged for safety. Please try different photos.');
        }
        throw new Error(`Image generation failed. Reason: ${reason || 'Unknown'}.`);
    }
    return `data:${imagePart.inlineData.mimeType};base64,${imagePart.inlineData.data}`;
};

export const generateImages = async (backgroundPhoto: File, petPhoto: File): Promise<string[]> => {
    const backgroundPart = await fileToGenerativePart(backgroundPhoto);
    const petPart = await fileToGenerativePart(petPhoto);

    // Generate 2 images in parallel
    const imagePrompts = [SCENE_1_PROMPT, SCENE_3_PROMPT];
    const imagePromises = imagePrompts.map(prompt => generateImageScene(backgroundPart, petPart, prompt));
    const images = await Promise.all(imagePromises);
    return images;
};

export const generateVideo = async (base64ImageDataUrl: string): Promise<string> => {
    const [header, base64Data] = base64ImageDataUrl.split(',');
    if (!header || !base64Data) {
        throw new Error("Invalid base64 image data URL format.");
    }
    const mimeTypeMatch = header.match(/:(.*?);/);
    if (!mimeTypeMatch || !mimeTypeMatch[1]) {
        throw new Error("Could not extract mime type from data URL.");
    }
    const mimeType = mimeTypeMatch[1];

    let operation = await ai.models.generateVideos({
        model: 'veo-2.0-generate-001',
        prompt: VIDEO_PROMPT,
        image: {
            imageBytes: base64Data,
            mimeType: mimeType,
        },
        config: { numberOfVideos: 1 }
    });

    while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000)); // Poll every 10 seconds
        try {
            operation = await ai.operations.getVideosOperation({ operation: operation });
        } catch (e) {
            console.error("Polling for video operation failed", e);
            throw new Error("Failed to get video generation status.");
        }
    }

    if (operation.error) {
        console.error("Video generation operation finished with an error:", JSON.stringify(operation.error, null, 2));
        throw new Error(`Video generation failed: ${operation.error.message || 'An unknown error occurred during processing.'}`);
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) {
        console.error("Video generation finished but no download link was found. Full response:", JSON.stringify(operation.response, null, 2));
        throw new Error('Video generation failed. This might be due to content policies. Please try a different image.');
    }
    
    // The downloadable link requires the API key
    const signedUrl = `${downloadLink}&key=${API_KEY}`;
    
    // Fetch the video data and create a blob URL for local playback
    try {
        const response = await fetch(signedUrl);
        if (!response.ok) {
            const errorBody = await response.text();
            console.error(`Failed to fetch video from signed URL. Status: ${response.status}. Body: ${errorBody}`);
            throw new Error(`Failed to fetch video: ${response.status} ${response.statusText}`);
        }
        const videoBlob = await response.blob();
        const blobUrl = URL.createObjectURL(videoBlob);
        return blobUrl;
    } catch (error) {
        console.error("Error fetching video from signed URL:", error);
        throw new Error("Could not load video for playback.");
    }
};

export const generateLetter = async (): Promise<string> => {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: LETTER_PROMPT,
      config: {
        systemInstruction: 'You are a beloved dog who has crossed the rainbow bridge. You are writing a warm, comforting letter to your owner who is grieving.'
      }
    });
    return response.text;
};