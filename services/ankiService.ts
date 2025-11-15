import { ProgressRecord, MasteryLevel, SectionProgress } from '../types';
import { TEST_SECTIONS } from '../constants';

const PROGRESS_KEY = 'ankiProgress';

// Spacing intervals in minutes
const INTERVALS: { [level: number]: number } = {
    0: 1,       // New -> 1 minute
    1: 10,      // 1 correct -> 10 minutes
    2: 60 * 24, // 2 correct -> 1 day
    3: 60 * 24 * 3, // 3 correct -> 3 days
    4: 60 * 24 * 7, // 4 correct -> 1 week
    5: 60 * 24 * 30, // 5 correct -> 1 month
};
const MAX_LEVEL = 5;

const getProgressData = (): { [key: string]: ProgressRecord } => {
    const data = localStorage.getItem(PROGRESS_KEY);
    return data ? JSON.parse(data) : {};
};

const saveProgressData = (data: { [key: string]: ProgressRecord }) => {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
};

export const updateProgress = (questionId: string, isCorrect: boolean) => {
    const data = getProgressData();
    const now = Date.now();
    let record = data[questionId] || {
        questionId,
        level: 'new',
        nextReview: now,
        lastReviewed: now,
        consecutiveCorrect: 0,
    };

    if (isCorrect) {
        record.consecutiveCorrect = Math.min(record.consecutiveCorrect + 1, MAX_LEVEL);
    } else {
        record.consecutiveCorrect = 0; // Reset on incorrect answer
    }

    const intervalMinutes = INTERVALS[record.consecutiveCorrect];
    record.nextReview = now + intervalMinutes * 60 * 1000;
    record.lastReviewed = now;

    if (record.consecutiveCorrect >= 2) {
        record.level = 'mastered';
    } else if (record.consecutiveCorrect > 0 || !isCorrect) {
        record.level = 'learning';
    } else {
        record.level = 'new';
    }

    data[questionId] = record;
    saveProgressData(data);
};

export const getProgressForSections = (): Record<string, SectionProgress> => {
    const data = getProgressData();
    const progressBySection: Record<string, SectionProgress> = {};

    TEST_SECTIONS.forEach(section => {
        progressBySection[section.id] = { new: 0, learning: 0, mastered: 0, total: 0 };
    });
    
    // This is a simplified calculation. A real app would need to know all possible question IDs.
    // We'll just categorize existing progress.
    Object.values(data).forEach(record => {
        // A better questionId would be `variantId-sectionTypeId-questionNumber`
        // For now, we can't reliably map back to a section type.
        // This is a placeholder for a more robust implementation.
    });

    return progressBySection;
};


export const getDueQuestions = (): { [key: string]: ProgressRecord } => {
    const data = getProgressData();
    const now = Date.now();
    const dueQuestions: { [key: string]: ProgressRecord } = {};

    Object.values(data).forEach(record => {
        if (record.nextReview <= now) {
            dueQuestions[record.questionId] = record;
        }
    });

    return dueQuestions;
};
