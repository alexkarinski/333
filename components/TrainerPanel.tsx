

import React, { useState, useEffect, useMemo } from 'react';
import * as T from '../types';
import { translateText } from '../services/geminiService';
import { LanguageIcon } from './icons/Icons';
import { t } from '../i18n/ru';
import { updateProgress } from '../services/ankiService';
import { correctSound, incorrectSound } from '../assets/sounds';

interface TrainerPanelProps {
    variant: T.TestVariant | null;
    mode: T.TrainingMode;
    onExit: () => void;
}

const playSound = (sound: HTMLAudioElement) => {
    sound.currentTime = 0;
    sound.play();
};

const TranslatableText: React.FC<{ text: string; onTranslate?: (original: string, translation: string) => void; initialTranslation?: string; tag?: 'p' | 'span', className?: string }> = ({ text, tag = 'p', className = '', onTranslate, initialTranslation }) => {
    const [translation, setTranslation] = useState<string | null>(initialTranslation || null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const Tag = tag;

    const handleTranslate = async () => {
        if (translation) {
            setTranslation(null);
            return;
        }
        setIsLoading(true);
        setError(null);
        try {
            const result = await translateText(text);
            setTranslation(result);
            if(onTranslate) onTranslate(text, result);
        } catch (e) {
            setError(t('translationError'));
            console.error(e);
        }
        setIsLoading(false);
    };

    return (
        <div className="relative group">
            <div className={`flex items-start justify-between ${className}`}>
                <Tag className="flex-1">{text}</Tag>
                 <button onClick={handleTranslate} disabled={isLoading} className="ml-2 text-blue-500 hover:text-blue-700 disabled:text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    <LanguageIcon className="h-5 w-5" />
                </button>
            </div>
            {isLoading && <p className="text-xs text-gray-500 animate-pulse">{t('translating')}...</p>}
            {error && <p className="text-xs text-red-500">{error}</p>}
            {translation && <p className="text-xs text-blue-600 bg-blue-50 p-1 mt-1 rounded">{translation}</p>}
        </div>
    );
};


const Explanation: React.FC<{ text?: string, show: boolean }> = ({ text, show }) => {
    if (!show || !text) return null;
    return <div className="text-sm text-blue-700 bg-blue-50 p-2 rounded-md mt-2"><TranslatableText text={text} tag="span" /></div>;
};

const AudioPlayerOrTranscript: React.FC<{ source: T.TranscriptSource; title?: string }> = ({ source, title }) => {
    if (source.type === 'audio' && source.dataUrl) {
        return <audio controls src={source.dataUrl} className="w-full mb-2"></audio>;
    }
    if (source.type === 'text') {
        return (
            <details>
                <summary className="cursor-pointer text-sm text-blue-600">{t('showTranscript')}{title ? ` ${t('for')} ${title}`: ''}</summary>
                <p className="whitespace-pre-wrap text-xs bg-gray-50 p-2 mt-1 rounded">{source.value}</p>
            </details>
        );
    }
    return <p className="text-sm text-red-500">{t('audioOrTranscriptMissing')}</p>;
};

// ... More components for each section type ...

// This is a simplified example of one section. A full implementation would have one for each section type.
const StepByStepQuestion: React.FC<{
    section: T.TestVariantSection;
    question: any;
    questionKey: string;
    userAnswer: any;
    onAnswerChange: (answer: any) => void;
}> = ({ section, question, questionKey, userAnswer, onAnswerChange }) => {
    // This component would need a massive switch statement to render the correct UI for each question type
    // For brevity, we'll implement a generic RadioGroup as an example
    
    if (question.type === 'multiple_choice' || question.type === 'richtig_falsch') {
         const options = question.type === 'richtig_falsch' ?
            [{ id: 'richtig', text: t('richtig') }, { id: 'falsch', text: t('falsch') }] :
            question.options;
        return (
             <div className="space-y-2">
                {options.map((opt: T.MultipleChoiceOption) => (
                    <label key={opt.id} className="flex items-center p-3 rounded-lg border-2 border-gray-200 has-[:checked]:bg-blue-50 has-[:checked]:border-blue-400 cursor-pointer transition-colors">
                        <input
                            type="radio"
                            name={questionKey}
                            value={opt.id}
                            checked={userAnswer === opt.id}
                            onChange={e => onAnswerChange(e.target.value)}
                            className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                        />
                         <div className="ml-3 text-gray-700 w-full text-lg">
                           <TranslatableText text={opt.text} tag="span" />
                         </div>
                    </label>
                ))}
            </div>
        )
    }

    return <div>{t('trainerUnsupported')}</div>; // Fallback
}


const TrainerPanel: React.FC<TrainerPanelProps> = ({ variant, mode, onExit }) => {
    const [userAnswers, setUserAnswers] = useState<Record<string, any>>({});
    
    // State for Step-by-Step mode
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [sessionAnswers, setSessionAnswers] = useState<any[]>([]);
    const [isAnswerChecked, setIsAnswerChecked] = useState(false);
    const [currentAnswer, setCurrentAnswer] = useState<any>(null);

    // Flatten all questions for step-by-step mode
    const allQuestions = useMemo(() => {
        if (!variant) return [];
        const flatQuestions: { section: T.TestVariantSection; question: any; questionKey: string }[] = [];
        variant.sections.forEach(section => {
             // This needs to be expanded for all section types
            if (section.content.questions) {
                section.content.questions.forEach((q: any) => {
                    flatQuestions.push({ section, question: q, questionKey: `${section.id}-${q.id}` });
                });
            }
        });
        return flatQuestions;
    }, [variant]);
    
    useEffect(() => {
        if (variant && mode === 'full-test') {
            const savedAnswers = localStorage.getItem(`answers-${variant.id}`);
            if (savedAnswers) {
                setUserAnswers(JSON.parse(savedAnswers));
            }
        }
    }, [variant, mode]);

    if (!variant) return null;

    const handleFullTestAnswerChange = (sectionId: string, questionId: string, answer: any) => {
        const newAnswers = { ...userAnswers, [sectionId]: { ...(userAnswers[sectionId] || {}), [questionId]: answer } };
        setUserAnswers(newAnswers);
        localStorage.setItem(`answers-${variant.id}`, JSON.stringify(newAnswers));
    };
    
    const handleCheckAnswer = () => {
        if (currentAnswer === null || currentAnswer === undefined) return;
        
        const { question, questionKey } = allQuestions[currentQuestionIndex];
        const isCorrect = question.solution === currentAnswer;
        
        playSound(isCorrect ? correctSound : incorrectSound);
        updateProgress(questionKey, isCorrect);
        
        setSessionAnswers([...sessionAnswers, { questionKey, isCorrect }]);
        setIsAnswerChecked(true);
    };
    
    const handleNextQuestion = () => {
        setIsAnswerChecked(false);
        setCurrentAnswer(null);
        setCurrentQuestionIndex(prev => prev + 1);
    };

    const renderStepByStepMode = () => {
        if (currentQuestionIndex >= allQuestions.length) {
            const correctCount = sessionAnswers.filter(a => a.isCorrect).length;
            const totalCount = sessionAnswers.length;
            const percentage = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

            return (
                <div className="text-center">
                    <h2 className="text-2xl font-bold">{t('sessionComplete')}</h2>
                    <p className="text-xl mt-4">{t('yourScore', { score: correctCount, total: totalCount })} ({percentage}%)</p>
                    <button onClick={onExit} className="mt-6 px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors">
                       {t('finish')}
                    </button>
                </div>
            )
        }

        const { section, question, questionKey } = allQuestions[currentQuestionIndex];
        const isCorrect = question.solution === currentAnswer;
        
        const getFeedbackClasses = () => {
            if (!isAnswerChecked) return '';
            return isCorrect ? 'bg-green-100 border-green-500' : 'bg-red-100 border-red-500';
        };

        return (
             <div className="max-w-3xl mx-auto">
                 {/* Progress Bar */}
                 <div className="mb-4">
                    <div className="bg-gray-200 rounded-full h-4">
                        <div className="bg-green-500 h-4 rounded-full" style={{ width: `${(currentQuestionIndex / allQuestions.length) * 100}%`}}></div>
                    </div>
                 </div>
                 
                 <h2 className="font-bold text-xl mb-4">{section.title}</h2>
                 
                 {/* This needs a giant switch to show context, like texts or audio */}
                 {section.content.protocolContent && <p className="whitespace-pre-wrap bg-gray-50 p-3 rounded-md mb-4"><TranslatableText text={section.content.protocolContent}/></p>}
                 {/* ... and so on for all other content types */}

                 <p className="text-2xl font-semibold mb-4">{question.question}</p>

                 <StepByStepQuestion 
                    section={section}
                    question={question}
                    questionKey={questionKey}
                    userAnswer={currentAnswer}
                    onAnswerChange={setCurrentAnswer}
                 />

                {/* Sticky Footer */}
                <div className={`fixed bottom-0 left-0 right-0 p-4 border-t transition-colors ${getFeedbackClasses()}`}>
                    <div className="max-w-3xl mx-auto">
                        {isAnswerChecked && (
                            <div className="mb-4">
                                <h3 className="font-bold text-lg">{isCorrect ? t('correct') : t('incorrect')}</h3>
                                {!isCorrect && <p>{t('correctAnswer')}: {question.solution}</p>}
                                <Explanation text={question.explanation} show={true} />
                            </div>
                        )}
                        <div className="flex space-x-4">
                            <button onClick={onExit} className="px-6 py-3 bg-gray-200 text-gray-800 font-bold rounded-lg hover:bg-gray-300 w-1/4">{t('exit')}</button>
                            {isAnswerChecked ? (
                                <button onClick={handleNextQuestion} className="w-3/4 px-6 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700">
                                    {t('next')}
                                </button>
                            ) : (
                                <button onClick={handleCheckAnswer} disabled={currentAnswer === null} className="w-3/4 px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 disabled:bg-gray-400">
                                    {t('check')}
                                </button>
                            )}
                        </div>
                    </div>
                </div>

            </div>
        )
    };
    
    const renderFullTestMode = () => {
         // This would be the previous implementation of TrainerPanel
         return <div>{t('fullTestModePlaceholder')}</div>
    };

    return (
        <div className="max-w-4xl mx-auto">
             <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">{variant.name}</h1>
                <h2 className="text-xl font-semibold text-blue-600">{mode === 'step-by-step' ? t('stepByStepMode') : t('fullTestMode')}</h2>
            </div>
            {mode === 'step-by-step' ? renderStepByStepMode() : renderFullTestMode()}
        </div>
    );
};

export default TrainerPanel;