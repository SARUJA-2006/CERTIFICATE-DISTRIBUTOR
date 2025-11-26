import { GoogleGenAI, Type } from "@google/genai";
import { CertificateTheme } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Default fallback theme if AI fails
const DEFAULT_THEME: CertificateTheme = {
  name: "Classic Blue",
  containerClass: "bg-white border-8 border-double border-slate-200",
  titleClass: "text-slate-800 font-serif font-bold tracking-widest uppercase",
  recipientClass: "text-blue-600 font-serif italic",
  textClass: "text-slate-600 font-light",
  accentColor: "#2563eb",
  borderPattern: "double"
};

export const generateCertificateTheme = async (prompt: string): Promise<CertificateTheme> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a visual style theme for a certificate based on this description: "${prompt}". 
      Return Tailwind CSS classes for styling. 
      Ensure high contrast and professional aesthetics.
      The 'containerClass' should include background color and outer border styles.
      The 'borderPattern' helps render SVG decorations.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            containerClass: { type: Type.STRING, description: "Tailwind classes for the certificate container background and border" },
            titleClass: { type: Type.STRING, description: "Tailwind classes for the 'Certificate of Completion' title" },
            recipientClass: { type: Type.STRING, description: "Tailwind classes for the recipient's name" },
            textClass: { type: Type.STRING, description: "Tailwind classes for the body text and details" },
            accentColor: { type: Type.STRING, description: "A Hex color code matching the theme for SVGs" },
            borderPattern: { type: Type.STRING, enum: ["solid", "double", "dashed", "ornate"] }
          },
          required: ["name", "containerClass", "titleClass", "recipientClass", "textClass", "accentColor", "borderPattern"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as CertificateTheme;
    }
    return DEFAULT_THEME;
  } catch (error) {
    console.error("Gemini Theme Generation Error:", error);
    return DEFAULT_THEME;
  }
};

export const generateCongratulation = async (recipient: string, course: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Write a short, professional, yet warm single-sentence congratulatory message for ${recipient} completing the course "${course}". No more than 20 words.`,
    });
    return response.text || `Congratulations on successfully completing ${course}!`;
  } catch (error) {
    console.error("Gemini Message Generation Error:", error);
    return `Congratulations on successfully completing ${course}!`;
  }
};