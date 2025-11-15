

export type ViewMode = 'editor' | 'variants' | 'trainer' | 'progress';
export type TrainingMode = 'step-by-step' | 'full-test';

export interface TestSection {
    id: string;
    title: string;
    description: string;
    promptPlaceholder: string;
}

export interface TestVariantSection {
    id:string;
    sectionId: string;
    title: string;
    content: any;
}

export interface TestVariant {
    id: string;
    name: string;
    sections: TestVariantSection[];
}

export interface DrillConfig {
    variantIds: string[];
}


// Common Question Types
export interface Question {
    id: number;
    question: string;
    explanation?: string;
}

export interface RichtigFalschQuestion extends Question {
    type: 'richtig_falsch';
    solution: 'richtig' | 'falsch';
}

export interface MultipleChoiceOption {
    id: string; // 'a', 'b', 'c'
    text: string;
    translation?: string;
}

export interface MultipleChoiceQuestion extends Question {
    type: 'multiple_choice';
    options: MultipleChoiceOption[];
    solution: string; // 'a', 'b', or 'c'
}

// --- New Transcript Type ---
export interface TranscriptText {
    type: 'text';
    value: string;
}
export interface TranscriptAudio {
    type: 'audio';
    dataUrl: string; // Base64 encoded audio
    fileName: string;
}
export type TranscriptSource = TranscriptText | TranscriptAudio;


// Specific Section Types

export interface GeneratedLesen1 {
    people: { id: number; description: string, translation?: string }[];
    articles: { id: string; title: string; summary: string, translation?: string }[];
    solutions: Record<string, string>;
    explanations?: Record<string, string>;
}

export interface TextBlock {
    title: string;
    content: string;
    translation?: string;
    questions: (RichtigFalschQuestion | MultipleChoiceQuestion)[];
}

export interface GeneratedLesen2 {
    mainTitle: string;
    text1: TextBlock;
    text2: TextBlock;
}


export interface ZuordnungsFrage {
    id: number;
    question: string;
    translation?: string;
    explanation?: string;
}

export interface ZuordnungsText {
    id: string; // 'a', 'b', 'c', ...
    text: string;
    translation?: string;
}

export interface GeneratedLesen3 {
    title: string;
    questions: ZuordnungsFrage[];
    texts: ZuordnungsText[];
    solutions: Record<string, string>; // e.g., { "10": "f", "11": "b", "12": "c", "13": "x" }
    explanations?: Record<string, string>;
}

export interface GeneratedLesen4 {
    protocolTitle: string;
    protocolContent: string;
    translation?: string;
    questions: MultipleChoiceQuestion[];
}

export interface GeneratedLesenSchreiben1 {
    emailTo: string;
    emailFrom: string;
    emailSubject: string;
    emailBody: string;
    translation?: string;
    forwardingMessage: string;
    questions: MultipleChoiceQuestion[];
}

export interface GeneratedHoren1 {
    conversations: {
        id: number;
        title: string;
        transcriptSource: TranscriptSource;
        questions: (RichtigFalschQuestion | MultipleChoiceQuestion)[];
    }[];
}

export interface GeneratedHoren2 {
    title: string;
    transcripts: { id: number; transcriptSource: TranscriptSource }[];
    sentences: { id: string; text: string, translation?: string }[];
    solutions: Record<string, string>; // e.g., { "28": "f", "29": "c", ... }
    explanations?: Record<string, string>;
}

export interface GeneratedHoren3 {
    presentationTitle: string;
    transcriptSource: TranscriptSource;
    questions: MultipleChoiceQuestion[];
}

export interface GeneratedHoren4 {
    messages: {
        id: number;
        transcriptSource: TranscriptSource;
        question: MultipleChoiceQuestion;
    }[];
}

export interface HorenSchreibenNotizen {
    name: string;
    telefon: string;
    weitereInfos: string;
    zuErledigen: string;
}

export interface GeneratedHorenSchreiben1 {
    transcriptSource: TranscriptSource;
    grundFrage: MultipleChoiceQuestion;
    notizenLoesung: HorenSchreibenNotizen;
}

export interface GeneratedSprachbausteine1 {
    emailSubject: string;
    emailBodyWithGaps: string; // e.g., "text... __46__ ...text"
    translation?: string;
    words: { id: string; word: string }[]; // a-j
    solutions: Record<string, string>; // e.g., { "46": "h", "47": "f", ... }
    explanations?: Record<string, string>;
}

export interface GeneratedSprachbausteine2 {
    letterTitle: string;
    letterBodyWithGaps: string; // e.g., "text... __52__ ...text"
    translation?: string;
    gapOptions: Record<string, MultipleChoiceOption[]>; // e.g., { "52": [{id:'a', text:'...'}, ...], ...}
    solutions: Record<string, string>; // e.g., { "52": "b", "53": "c", ... }
    explanations?: Record<string, string>;
}

export interface GeneratedSchreiben {
    themaA: { title: string; description: string };
    themaB: { title: string; description: string };
}


// --- ANKI / PROGRESS TRACKING ---
export type MasteryLevel = 'new' | 'learning' | 'mastered';

export interface ProgressRecord {
    questionId: string; // Composite key: `${variantId}-${sectionId}-${questionId}`
    level: MasteryLevel;
    nextReview: number; // timestamp
    lastReviewed: number; // timestamp
    consecutiveCorrect: number;
}

export interface SectionProgress {
    new: number;
    learning: number;
    mastered: number;
    total: number;
}