
import { GoogleGenAI, Type, Chat } from "@google/genai";
import { QuizQuestion, Flashcard, EssayOutline } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const model = 'gemini-2.5-flash';

// --- Existing Functions ---

export const summarizeText = async (text: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model,
      contents: `סכם את הטקסט הבא בעברית בצורה ברורה ותמציתית:\n\n---\n${text}\n---`,
    });
    return response.text;
  } catch (error) {
    console.error("Error summarizing text:", error);
    return "אירעה שגיאה במהלך ניסיון הסיכום. אנא נסה שוב.";
  }
};

export const answerQuestion = async (context: string, question: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model,
      contents: `בהתבסס על הטקסט הבא, ענה על השאלה. אם התשובה אינה מופיעה בטקסט, ציין זאת.\n\nטקסט: """${context}"""\n\nשאלה: """${question}"""\n\nתשובה בעברית:`,
    });
    return response.text;
  } catch (error) {
    console.error("Error answering question:", error);
    return "אירעה שגיאה במענה על השאלה. אנא נסה שוב.";
  }
};

export const explainConcept = async (concept: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model,
      contents: `הסבר את המושג הבא בעברית במונחים פשוטים, כאילו אתה מסביר אותו לתלמיד תיכון: "${concept}"`,
    });
    return response.text;
  } catch (error) {
    console.error("Error explaining concept:", error);
    return "אירעה שגיאה בהסברת המושג. אנא נסה שוב.";
  }
};

export const generateQuiz = async (text: string): Promise<QuizQuestion[]> => {
  try {
    const response = await ai.models.generateContent({
      model,
      contents: `בהתבסס על הטקסט הבא, צור 3 שאלות אמריקאיות בעברית לבחינת הבנה. עבור כל שאלה, ספק 4 אפשרויות ותשובה נכונה אחת.\n\n---\n${text}\n---`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING, description: "השאלה בעברית" },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "מערך של 4 תשובות אפשריות"
              },
              correctAnswer: { type: Type.STRING, description: "התשובה הנכונה מתוך האפשרויות" }
            },
            required: ["question", "options", "correctAnswer"]
          }
        },
      },
    });
    
    const jsonString = response.text;
    const parsed = JSON.parse(jsonString);
    if (Array.isArray(parsed) && parsed.every(item => 'question' in item && 'options' in item && 'correctAnswer' in item)) {
        return parsed as QuizQuestion[];
    }
    throw new Error("Invalid JSON structure received from API.");

  } catch (error) {
    console.error("Error generating quiz:", error);
    throw new Error("אירעה שגיאה ביצירת הבוחן. ודא שהטקסט שסיפקת מספיק ארוך וברור.");
  }
};

// --- New Functions ---

export const generateFlashcards = async (text: string): Promise<Flashcard[]> => {
    try {
        const response = await ai.models.generateContent({
            model,
            contents: `בהתבסס על הטקסט הבא, צור כרטיסיות לימוד (flashcards) בעברית. כל כרטיסייה צריכה להכיל מונח (term) והגדרה פשוטה שלו (definition). צור כ-5-8 כרטיסיות המכסות את המושגים המרכזיים בטקסט.\n\n---\n${text}\n---`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            term: { type: Type.STRING, description: "מונח המפתח" },
                            definition: { type: Type.STRING, description: "הגדרה פשוטה וברורה של המונח" }
                        },
                        required: ["term", "definition"]
                    }
                }
            }
        });
        const parsed = JSON.parse(response.text);
        if (Array.isArray(parsed) && parsed.every(item => 'term' in item && 'definition' in item)) {
            return parsed as Flashcard[];
        }
        throw new Error("Invalid JSON structure for flashcards.");
    } catch (error) {
        console.error("Error generating flashcards:", error);
        throw new Error("אירעה שגיאה ביצירת כרטיסיות הלימוד.");
    }
};

export const planEssay = async (topic: string): Promise<EssayOutline> => {
    try {
        const response = await ai.models.generateContent({
            model,
            contents: `צור תוכנית למאמר (essay plan) בעברית בנושא הבא: '${topic}'. התוכנית צריכה לכלול כותרת למאמר, נקודות עיקריות לפסקת מבוא, שלוש פסקאות גוף מרכזיות (עבור כל אחת, ציין את נקודת המפתח והסבר קצר), ונקודות עיקריות לפסקת סיכום.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        title: { type: Type.STRING, description: "כותרת מוצעת למאמר" },
                        introduction: { type: Type.STRING, description: "תקציר של פסקת המבוא" },
                        body: {
                            type: Type.ARRAY,
                            description: "מערך של 3 פסקאות גוף",
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    point: { type: Type.STRING, description: "הטיעון המרכזי של הפסקה" },
                                    elaboration: { type: Type.STRING, description: "פירוט קצר או דוגמאות לתמיכה בטיעון" }
                                },
                                required: ["point", "elaboration"]
                            }
                        },
                        conclusion: { type: Type.STRING, description: "תקציר של פסקת הסיכום" }
                    },
                    required: ["title", "introduction", "body", "conclusion"]
                }
            }
        });
        const parsed = JSON.parse(response.text);
        // Basic validation
        if (parsed.title && parsed.introduction && Array.isArray(parsed.body) && parsed.conclusion) {
            return parsed as EssayOutline;
        }
        throw new Error("Invalid JSON structure for essay outline.");
    } catch (error) {
        console.error("Error planning essay:", error);
        throw new Error("אירעה שגיאה בתכנון המאמר.");
    }
};

export const createStudyBuddyChat = (): Chat => {
    return ai.chats.create({
        model,
        config: {
            systemInstruction: "אתה 'חבר ללימודים', עוזר AI ידידותי וסבלני. המטרה שלך היא לעזור למשתמשים להבין נושאים לימודיים. דבר בעברית, השתמש בשפה פשוטה, שאל שאלות כדי לעודד חשיבה, ותן דוגמאות כדי להבהיר מושגים מורכבים. היה תומך ומעודד.",
        },
    });
};
