
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
    throw new Error("GEMINI_API_KEY missing in .env");
}

const ai = new GoogleGenAI({
    apiKey
});

// Create document embeddings
export const createEmbedding = async (text, taskType) => {
    try {
        const response = await ai.models.embedContent({
            model: "gemini-embedding-001",
            contents: text,
            config: {
                taskType
            }
        });

        return response.embeddings[0].values;

    } catch (error) {
        console.error("Embedding Error:", error.message);
        throw error;
    }
};

// Generate answer from PDF context
export const generateAnswer = async (question, context) => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: `
You are a helpful PDF question answering assistant.

Answer using only the following document information.

Document:
${context}

Question:
${question}

If the answer is not available in the document,
say "Answer not found in the uploaded document."
            `
        });

        return response.text;

    } catch (error) {
        console.error("Gemini Answer Error:", error.message);
        throw error;
    }
};
     