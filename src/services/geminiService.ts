import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey: apiKey || '' });

export interface GMATQuestion {
  text: string;
  statements?: string[];
  options: { id: string; text: string }[];
  correctAnswer: string;
  explanation: string;
  type: 'Data Sufficiency' | 'Problem Solving' | 'Critical Reasoning' | 'Reading Comprehension';
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export const generateQuestions = async (topic: string, count: number = 1): Promise<GMATQuestion[]> => {
  if (!apiKey) {
    console.warn("GEMINI_API_KEY is missing. Returning mock data.");
    return [
      {
        text: "If x is a positive integer, is x divisible by 6?",
        statements: [
          "(1) x is divisible by 3",
          "(2) x is divisible by 2"
        ],
        options: [
          { id: 'A', text: 'Statement (1) ALONE is sufficient, but statement (2) alone is not sufficient.' },
          { id: 'B', text: 'Statement (2) ALONE is sufficient, but statement (1) alone is not sufficient.' },
          { id: 'C', text: 'BOTH statements TOGETHER are sufficient, but NEITHER statement ALONE is sufficient.' },
          { id: 'D', text: 'EACH statement ALONE is sufficient.' },
          { id: 'E', text: 'Statements (1) and (2) TOGETHER are NOT sufficient.' },
        ],
        correctAnswer: 'C',
        explanation: "To be divisible by 6, a number must be divisible by both 2 and 3. Statement (1) only tells us it's divisible by 3. Statement (2) only tells us it's divisible by 2. Together, we know it's divisible by both, hence divisible by 6.",
        type: 'Data Sufficiency',
        difficulty: 'Hard'
      }
    ];
  }

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate ${count} GMAT Focus practice questions for the topic: ${topic}. 
    Include question text, options (A-E), correct answer, and a detailed explanation.
    For Data Sufficiency, include two statements.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            text: { type: Type.STRING },
            statements: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            options: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  text: { type: Type.STRING }
                },
                required: ["id", "text"]
              }
            },
            correctAnswer: { type: Type.STRING },
            explanation: { type: Type.STRING },
            type: { 
              type: Type.STRING,
              enum: ['Data Sufficiency', 'Problem Solving', 'Critical Reasoning', 'Reading Comprehension']
            },
            difficulty: {
              type: Type.STRING,
              enum: ['Easy', 'Medium', 'Hard']
            }
          },
          required: ["text", "options", "correctAnswer", "explanation", "type", "difficulty"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text || '[]');
  } catch (e) {
    console.error("Failed to parse Gemini response:", e);
    return [];
  }
};
