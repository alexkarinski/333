import React, { useState, useEffect, useCallback } from 'react';
import { TestVariantSection } from '../types';
import { TEST_SECTIONS } from '../constants';
import GeneratorForm from './GeneratorForm';
import SectionEditor from './GeneratedContentDisplay';
import Spinner from './Spinner';
import { generateTestContent } from '../services/geminiService';
import { ArrowUturnLeftIcon } from './icons/Icons';
import { t } from '../i18n/ru';

interface EditorPanelProps {
    editingSection: TestVariantSection | null;
    onUpdateSection: (updatedSection: TestVariantSection) => void;
    onDeselectSection: () => void;
}

const EditorPanel: React.FC<EditorPanelProps> = ({ editingSection, onUpdateSection, onDeselectSection }) => {
    const [generatedContent, setGeneratedContent] = useState<any>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const sectionType = editingSection ? TEST_SECTIONS.find(s => s.id === editingSection.sectionId) : null;

    useEffect(() => {
        // Clear generated preview when the user selects a new section to edit
        // This prevents passing stale data of the wrong type to the SectionEditor
        setGeneratedContent(null);
    }, [editingSection?.id]);

    const handleGenerate = async (topic: string) => {
        if (!sectionType) return;
        setIsLoading(true);
        setError(null);
        setGeneratedContent(null);
        try {
            const content = await generateTestContent(sectionType.id, topic);
            setGeneratedContent(content); 
        } catch (err) {
            console.error(err);
            setError(t('errorGeneratingContent'));
        } finally {
            setIsLoading(false);
        }
    };
    
    const contentForEditor = generatedContent || editingSection?.content;

    if (!editingSection || !sectionType) {
        return (
            <div className="flex items-center justify-center h-full bg-white rounded-lg shadow-sm p-8 text-center">
                <div>
                    <h2 className="text-xl font-semibold text-gray-700">{t('variantWorkshop')}</h2>
                     <p className="mt-2 text-gray-500">
                        <span className="hidden lg:inline">{t('workshopPromptDesktop')}</span>
                        <span className="lg:hidden">{t('workshopPromptMobile')}</span>
                    </p>
                </div>
            </div>
        );
    }
    
    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
                 <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-xl font-bold mb-1">{sectionType.title}</h3>
                        <p className="text-gray-600">{sectionType.description}</p>
                    </div>
                    {editingSection && (
                        <button
                            onClick={onDeselectSection}
                            className="flex-shrink-0 ml-4 flex items-center px-3 py-2 bg-gray-200 text-gray-800 text-sm font-semibold rounded-md shadow-sm hover:bg-gray-300 transition-colors"
                        >
                            <ArrowUturnLeftIcon className="h-4 w-4 mr-2" />
                            {t('backToSections')}
                        </button>
                    )}
                </div>
                <div className="border-t pt-4">
                    <p className="text-sm text-gray-500 mb-4">{t('aiHelperPrompt')}</p>
                    <GeneratorForm
                        isLoading={isLoading}
                        onGenerate={handleGenerate}
                        promptPlaceholder={sectionType.promptPlaceholder}
                    />
                </div>
            </div>

            {isLoading && <Spinner />}
            {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg" role="alert">{error}</div>}

            <SectionEditor
                key={editingSection.id} // Re-mounts the editor when section changes, resetting its internal state
                sectionType={sectionType}
                initialContent={contentForEditor}
                editingSection={editingSection}
                onUpdateSection={onUpdateSection}
            />
        </div>
    );
};

export default EditorPanel;