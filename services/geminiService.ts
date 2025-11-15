

import { GoogleGenAI, Type } from "@google/genai";
import * as T from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const generate = async (prompt: string, schema: any) => {
     const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: schema,
            temperature: 0.7,
        }
    });
    
    const jsonString = response.text.trim();
    
    try {
        return JSON.parse(jsonString);
    } catch (e) {
        console.error("Failed to parse JSON response:", jsonString);
        throw new Error("The AI returned an invalid data format.");
    }
}

// Schemas and Prompts
const getPrompt = (task: string, topic: string, schemaDesc: string) => `
    Generate a '${task}' exercise for a German B2 vocational test ('Deutsch-Test für den Beruf B2').
    The overarching topic is "${topic}".
    For each question or solution, provide a brief 'explanation' field explaining why the solution is correct, citing the source text where applicable.
    Please provide the output as a JSON object adhering to the provided schema.
    Ensure the language is appropriate for B2 level and the context is professional/vocational.
    ${schemaDesc}
`;

const transcriptSourceSchema = {
    type: Type.OBJECT,
    properties: {
        type: { type: Type.STRING, enum: ['text'] }, // AI only generates text
        value: { type: Type.STRING, description: "The text transcript of the audio." }
    },
    required: ['type', 'value']
};

const questionSchema = {
    type: Type.OBJECT,
    properties: {
        id: { type: Type.NUMBER },
        question: { type: Type.STRING },
        type: { type: Type.STRING, enum: ['richtig_falsch', 'multiple_choice'] },
        options: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: {id: {type: Type.STRING}, text: {type: Type.STRING}} } },
        solution: { type: Type.STRING },
        explanation: { type: Type.STRING, description: "Reason why the solution is correct."}
    },
    required: ['id', 'question', 'type', 'solution']
};

const textBlockSchema = {
    type: Type.OBJECT,
    properties: {
        title: { type: Type.STRING },
        content: { type: Type.STRING },
        questions: { type: Type.ARRAY, items: questionSchema }
    },
    required: ['title', 'content', 'questions']
};


// ----- LESEN TEIL 1 -----
const lesen1Schema = {
    type: Type.OBJECT,
    properties: {
        people: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    id: { type: Type.NUMBER },
                    description: { type: Type.STRING }
                },
                required: ['id', 'description']
            }
        },
        articles: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    summary: { type: Type.STRING }
                },
                required: ['id', 'title', 'summary']
            }
        },
        solutions: {
            type: Type.OBJECT,
            description: "Map person ID to article ID."
        },
        explanations: { type: Type.OBJECT, description: "Map person ID to an explanation string." }
    },
    required: ['people', 'articles', 'solutions']
};
const getLesen1Prompt = (topic: string) => getPrompt('Lesen Teil 1', topic, "The task is to match 5 people's needs to 8 short article summaries (a-h). Three articles must not match.");

// ----- LESEN TEIL 2 -----
const lesen2Schema = {
    type: Type.OBJECT,
    properties: {
        mainTitle: { type: Type.STRING },
        text1: textBlockSchema,
        text2: textBlockSchema
    },
    required: ['mainTitle', 'text1', 'text2']
};
const getLesen2Prompt = (topic: string) => getPrompt('Lesen Teil 2', topic, "Create two distinct short texts (e.g., company policies). For each text, create 2 questions about it (one 'richtig/falsch', one multiple-choice).");

// ----- LESEN TEIL 3 -----
const lesen3Schema = {
    type: Type.OBJECT,
    properties: {
        title: { type: Type.STRING },
        questions: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { id: { type: Type.NUMBER }, question: { type: Type.STRING } } } },
        texts: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { id: { type: Type.STRING }, text: { type: Type.STRING } } } },
        solutions: { type: Type.OBJECT, description: "Map question ID to text ID. Use 'x' for no match." },
        explanations: { type: Type.OBJECT, description: "Map question ID to an explanation string." }
    },
    required: ['title', 'questions', 'texts', 'solutions']
};
const getLesen3Prompt = (topic: string) => getPrompt('Lesen Teil 3', topic, "Create 4 questions from people and 6 short texts (a-f) with tips/answers. One question must have no matching text (solution 'x').");

// ----- LESEN TEIL 4 -----
const lesen4Schema = {
    type: Type.OBJECT,
    properties: {
        protocolTitle: { type: Type.STRING },
        protocolContent: { type: Type.STRING },
        questions: { type: Type.ARRAY, items: questionSchema }
    },
    required: ['protocolTitle', 'protocolContent', 'questions']
};
const getLesen4Prompt = (topic: string) => getPrompt('Lesen Teil 4', topic, "Create a meeting protocol and 5 multiple-choice questions about it, each with 3 options (a,b,c).");

// ----- LESEN & SCHREIBEN 1 -----
const lesenSchreiben1Schema = {
    type: Type.OBJECT,
    properties: {
        emailTo: { type: Type.STRING }, emailFrom: { type: Type.STRING }, emailSubject: { type: Type.STRING }, emailBody: { type: Type.STRING }, forwardingMessage: { type: Type.STRING },
        questions: { type: Type.ARRAY, items: questionSchema}
    },
    required: ['emailTo', 'emailFrom', 'emailSubject', 'emailBody', 'forwardingMessage', 'questions']
};
const getLesenSchreiben1Prompt = (topic: string) => getPrompt('Lesen & Schreiben Teil 1', topic, "Create a customer email and a forwarding message from a team lead. Add 2 multiple-choice questions about the customer email.");

// ----- HÖREN 1 -----
const horen1Schema = {
    type: Type.OBJECT,
    properties: {
        conversations: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: {
            id: { type: Type.NUMBER }, title: { type: Type.STRING }, transcriptSource: transcriptSourceSchema,
            questions: { type: Type.ARRAY, items: questionSchema }
        }}}
    },
    required: ['conversations']
};
const getHoren1Prompt = (topic: string) => getPrompt('Hören Teil 1', topic, "Create TRANSCRIPTS for 3 short conversations. For each transcript, create one 'richtig/falsch' question and one multiple-choice question.");

// ----- HÖREN 2 -----
const horen2Schema = {
    type: Type.OBJECT,
    properties: {
        title: { type: Type.STRING },
        transcripts: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { id: { type: Type.NUMBER }, transcriptSource: transcriptSourceSchema } } },
        sentences: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { id: { type: Type.STRING }, text: { type: Type.STRING } } } },
        solutions: { type: Type.OBJECT, description: "Map transcript ID to sentence ID." },
        explanations: { type: Type.OBJECT, description: "Map transcript ID to an explanation string." }
    },
    required: ['title', 'transcripts', 'sentences', 'solutions']
};
const getHoren2Prompt = (topic: string) => getPrompt('Hören Teil 2', topic, "Create TRANSCRIPTS for 4 short conversations and 6 related statements (a-f). Two statements must not match.");

// ----- HÖREN 3 -----
const horen3Schema = { 
    type: Type.OBJECT, 
    properties: { 
        presentationTitle: { type: Type.STRING }, 
        transcriptSource: transcriptSourceSchema, 
        questions: { type: Type.ARRAY, items: questionSchema }
    }, 
    required: ['presentationTitle', 'transcriptSource', 'questions'] 
};
const getHoren3Prompt = (topic: string) => getPrompt('Hören Teil 3', topic, "Create a TRANSCRIPT for a short presentation and 4 multiple-choice questions about it.");

// ----- HÖREN 4 -----
const horen4Schema = {
    type: Type.OBJECT,
    properties: {
        messages: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: {
            id: { type: Type.NUMBER }, transcriptSource: transcriptSourceSchema,
            question: questionSchema
        }}}
    },
    required: ['messages']
};
const getHoren4Prompt = (topic: string) => getPrompt('Hören Teil 4', topic, "Create TRANSCRIPTS for 5 short telephone messages. Each message needs one multiple-choice question.");

// ----- HÖREN & SCHREIBEN 1 -----
const horenSchreiben1Schema = {
    type: Type.OBJECT,
    properties: {
        transcriptSource: transcriptSourceSchema,
        grundFrage: questionSchema,
        notizenLoesung: { type: Type.OBJECT, properties: {
            name: { type: Type.STRING },
            telefon: { type: Type.STRING },
            weitereInfos: { type: Type.STRING },
            zuErledigen: { type: Type.STRING }
        }}
    },
    required: ['transcriptSource', 'grundFrage', 'notizenLoesung']
};
const getHorenSchreiben1Prompt = (topic: string) => getPrompt('Hören & Schreiben Teil 1', topic, "Create a TRANSCRIPT for one telephone message, one MC question about the reason for the call, and fill in the solution notes based on the transcript.");

// ----- SPRACHBAUSTEINE 1 -----
const sprachbausteine1Schema = {
    type: Type.OBJECT,
    properties: {
        emailSubject: { type: Type.STRING },
        emailBodyWithGaps: { type: Type.STRING, description: "Use placeholders like __46__, __47__, etc." },
        words: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { id: { type: Type.STRING }, word: { type: Type.STRING } } } },
        solutions: { type: Type.OBJECT },
        explanations: { type: Type.OBJECT, description: "Map gap number to an explanation string." }
    },
    required: ['emailSubject', 'emailBodyWithGaps', 'words', 'solutions']
};
const getSprachbausteine1Prompt = (topic: string) => getPrompt('Sprachbausteine Teil 1', topic, "Create a formal email with 6 gaps (__46__ to __51__). Provide 10 words (a-j) to choose from, where 4 words are distractors.");

// ----- SPRACHBAUSTEINE 2 -----
const sprachbausteine2Schema = {
    type: Type.OBJECT,
    properties: {
        letterTitle: { type: Type.STRING },
        letterBodyWithGaps: { type: Type.STRING, description: "Use placeholders like __52__, __53__, etc." },
        gapOptions: { type: Type.OBJECT, description: "Keys are gap numbers, values are arrays of 3 MC options." },
        solutions: { type: Type.OBJECT },
        explanations: { type: Type.OBJECT, description: "Map gap number to an explanation string." }
    },
    required: ['letterTitle', 'letterBodyWithGaps', 'gapOptions', 'solutions']
};
const getSprachbausteine2Prompt = (topic: string) => getPrompt('Sprachbausteine Teil 2', topic, "Create a formal letter with 6 gaps (__52__ to __57__). For each gap, provide 3 multiple-choice options (a,b,c).");

// ----- SCHREIBEN -----
const schreibenSchema = {
    type: Type.OBJECT,
    properties: {
        themaA: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING }
            },
            required: ['title', 'description']
        },
        themaB: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING }
            },
            required: ['title', 'description']
        }
    },
    required: ['themaA', 'themaB']
};
const getSchreibenPrompt = (topic: string) => getPrompt('Schreiben', topic, "Create two distinct topics (A and B) for a forum post.");

// Fix: Add and export translateText function required by TrainerPanel.
export const translateText = async (textToTranslate: string): Promise<string> => {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Translate the following German text to Russian: "${textToTranslate}"`,
        config: {
            temperature: 0.2,
        }
    });

    return response.text.trim();
};

export const generateTestContent = async (sectionId: string, topic: string): Promise<any> => {
    switch (sectionId) {
        case 'lesen1': return generate(getLesen1Prompt(topic), lesen1Schema);
        case 'lesen2': return generate(getLesen2Prompt(topic), lesen2Schema);
        case 'lesen3': return generate(getLesen3Prompt(topic), lesen3Schema);
        case 'lesen4': return generate(getLesen4Prompt(topic), lesen4Schema);
        case 'lesen_schreiben1': return generate(getLesenSchreiben1Prompt(topic), lesenSchreiben1Schema);
        case 'horen1': return generate(getHoren1Prompt(topic), horen1Schema);
        case 'horen2': return generate(getHoren2Prompt(topic), horen2Schema);
        case 'horen3': return generate(getHoren3Prompt(topic), horen3Schema);
        case 'horen4': return generate(getHoren4Prompt(topic), horen4Schema);
        case 'horen_schreiben1': return generate(getHorenSchreiben1Prompt(topic), horenSchreiben1Schema);
        case 'sprachbausteine1': return generate(getSprachbausteine1Prompt(topic), sprachbausteine1Schema);
        case 'sprachbausteine2': return generate(getSprachbausteine2Prompt(topic), sprachbausteine2Schema);
        case 'schreiben': return generate(getSchreibenPrompt(topic), schreibenSchema);
        default: throw new Error(`Unsupported section ID: ${sectionId}`);
    }
};
