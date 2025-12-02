
import { GoogleGenAI, Type, Chat } from "@google/genai";
import type { WebsiteContent } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const websiteContentPrompt = `
    **GOAL:** Generate a concise, high-impact website structure and persuasive copy for **HumlansAI** (Bumblebee AI). The brand is now pivoted to be a specialist in **AI Social Media Marketing**. The ultimate deliverable is a blueprint that convinces users to **schedule a free consultation** to grow their social presence.

    **COMPANY & BRAND IDENTITY:** HumlansAI (Bumblebee AI). Brand archetypes: The Influencer, The Innovator. Tone: Energetic, Precise, Trend-Savvy, and Results-Oriented.

    **CORE FOCUS:**
    We are NOT a general consulting firm. We are **Social Media Growth Specialists** using AI.
    1. **AI Consulting** (Specifically for Marketing/Creative teams).
    2. **AI Social Media Marketing** (Instagram/LinkedIn/TikTok growth, automated content, viral trends).

    **REQUIRED OUTPUT:**
    1.  **HOMEPAGE STRUCTURE & COPY DRAFT:** 
        - **Headline:** Must scream **Social Media Growth**, **Viral Reach**, or **Content Automation**. Do not use generic business terms.
        - **Subheadline:** Explain how we use AI to help them dominate platforms like Instagram, TikTok, and LinkedIn.
        - **CTA Text:** Action-oriented (e.g., "Start Your Viral Campaign").
        - **Key Value Propositions:** Three points focusing on **Speed of Content**, **Trend Prediction**, and **Audience Engagement**.
    2.  **SERVICES PAGE BREAKDOWN:** 
        - **AI Consulting:** Focus on setting up AI workflows for their internal marketing teams.
        - **AI Social Media Marketing:** Focus on execution—generating posts, managing growth, analyzing data.
    3.  **PRICING PAGE THEME & TIERING:** 
        - Theme: "Scaling your social reach."
        - Tiers: Names should be bee-themed or growth-themed. Features must include "Content Posts", "Trend Reports", "Strategy Sessions".
    4.  **UNIQUE SELLING PROPOSITION (USP):** 
        - Explain that while others guess, HumlansAI uses data to *guarantee* social relevance, moving with the agility of a bumblebee.

    **JSON FORMAT ONLY.**
`;

const schema = {
  type: Type.OBJECT,
  properties: {
    homepage: {
      type: Type.OBJECT,
      properties: {
        headline: { type: Type.STRING },
        subheadline: { type: Type.STRING },
        ctaText: { type: Type.STRING },
        valuePropositions: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
            },
          },
        },
      },
    },
    services: {
      type: Type.OBJECT,
      properties: {
        consulting: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, default: "AI Strategy Consulting" },
            points: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
        },
        marketing: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, default: "AI Social Media Marketing" },
            points: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
        },
      },
    },
    pricing: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        theme: { type: Type.STRING },
        tiers: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              price: { type: Type.STRING },
              features: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
          },
        },
        highestTierJustification: { type: Type.STRING },
      },
    },
    usp: { type: Type.STRING },
  },
};

export const generateWebsiteContent = async (): Promise<WebsiteContent> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: websiteContentPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText);
  } catch (error) {
    console.error("Error generating website content:", error);
    throw new Error("Could not fetch and parse website content from Gemini.");
  }
};


export const createChat = (): Chat => {
    return ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: "You are the lead strategist for HumlansAI, a specialist agency focused exclusively on AI-driven Social Media Marketing. You help clients understand how to use AI to grow on Instagram, LinkedIn, and TikTok. You are professional but energetic and trend-aware. Always steer conversations towards how social media growth drives business revenue.",
      }
    });
};
