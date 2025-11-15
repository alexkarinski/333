import React, { useState, useCallback, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Sidebar from './components/Sidebar';
import MobileBottomNav from './components/MobileBottomNav';
import EditorPanel from './components/ContentPanel';
import TrainerPanel from './components/TrainerPanel';
import DrillSelectionModal from './components/DrillSelectionModal';
import TrainingModeModal from './components/TrainingModeModal';
import { TestSection, ViewMode, TestVariant, TestVariantSection, DrillConfig, TrainingMode } from './types';
import { TEST_SECTIONS, MOCK_VARIANTS, getSectionTemplate } from './constants';
import { TrashIcon, PencilIcon, FloppyDiskIcon, PlusIcon, PlayIcon, ShuffleIcon } from './components/icons/Icons';
import ProgressPanel from './components/ProgressPanel';
import { t } from './i18n/ru';
import { getDueQuestions } from './services/ankiService';

type MobileEditorTab = 'section' | 'edit' | 'variant';

const AUTOSAVE_KEY = 'autosave_editingVariant';

const SectionSidebar: React.FC<{ 
    sections: TestSection[], 
    onAddBlankSection: (sectionId: string) => void 
}> = ({ sections, onAddBlankSection }) => (
    <aside className="w-full lg:w-64 bg-white shadow-sm rounded-lg p-4 flex-shrink-0">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">{t('addSection')}</h2>
        <nav>
            <ul>
                {sections.map(section => (
                    <li key={section.id} className="mb-2">
                        <button
                            onClick={() => onAddBlankSection(section.id)}
                            className="w-full text-left p-3 rounded-lg transition-colors duration-200 hover:bg-blue-100 text-gray-600 flex items-center justify-between"
                        >
                            <div>
                                <span className="font-medium">{section.title}</span>
                                <p className="text-sm opacity-80">{section.description}</p>
                            </div>
                            <PlusIcon className="h-5 w-5 text-blue-500 flex-shrink-0 ml-2" />
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    </aside>
);

const CurrentVariantPanel: React.FC<{ 
    variant: TestVariant | null,
    selectedSectionId: string | null,
    autosaveStatus: string,
    onNameChange: (name: string) => void, 
    onSave: () => void, 
    onRemove: (sectionId: string) => void,
    onSelectSection: (section: TestVariantSection) => void,
    onCancel: () => void,
}> = ({ variant, selectedSectionId, autosaveStatus, onNameChange, onSave, onRemove, onSelectSection, onCancel }) => {
    if (!variant) return null;

    return (
        <aside className="w-full lg:w-80 bg-white shadow-sm rounded-lg p-4 flex-shrink-0">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-700">{t('editingVariant')}</h2>
              <span className="text-xs text-gray-400 italic">{autosaveStatus}</span>
            </div>
            <div className="space-y-4">
                <div>
                    <label htmlFor="variantName" className="block text-sm font-medium text-gray-700">{t('variantName')}</label>
                    <input
                        type="text"
                        id="variantName"
                        value={variant.name}
                        onChange={(e) => onNameChange(e.target.value)}
                        placeholder={t('variantNamePlaceholder')}
                        className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>
                <div className="space-y-2">
                    <h3 className="text-sm font-medium text-gray-700">{t('sections')}:</h3>
                    {variant.sections.length > 0 ? (
                        <ul className="space-y-2 max-h-96 overflow-y-auto pr-2">
                            {variant.sections.map((sec, index) => (
                                <li key={sec.id} className={`flex items-center justify-between p-2 rounded-md cursor-pointer ${selectedSectionId === sec.id ? 'bg-blue-100' : 'bg-gray-100 hover:bg-gray-200'}`}>
                                    <span onClick={() => onSelectSection(sec)} className="flex-1">
                                        {index + 1}. {sec.title}
                                    </span>
                                    <button onClick={() => onRemove(sec.id)} className="text-red-500 hover:text-red-700 ml-2"><TrashIcon className="h-5 w-5" /></button>
                                </li>
                            ))}
                        </ul>
                    ) : <p className="text-sm text-gray-500">{t('addSectionsPrompt')}</p>}
                </div>
                <div className="flex space-x-2">
                    <button
                        onClick={onCancel}
                        className="w-full px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-md shadow-sm hover:bg-gray-300 transition-colors"
                    >
                        {t('cancel')}
                    </button>
                    <button
                        onClick={onSave}
                        disabled={!variant.name.trim() || variant.sections.length === 0}
                        className="w-full flex items-center justify-center px-4 py-2 bg-green-600 text-white font-semibold rounded-md shadow-sm hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                    >
                        <FloppyDiskIcon className="h-5 w-5 mr-2" />
                        {t('saveVariant')}
                    </button>
                </div>
            </div>
        </aside>
    );
};

const MobileEditorTabs: React.FC<{ activeTab: MobileEditorTab, onTabChange: (tab: MobileEditorTab) => void }> = ({ activeTab, onTabChange }) => {
    const tabs: { id: MobileEditorTab, label: string }[] = [
        { id: 'section', label: t('addSection') },
        { id: 'edit', label: t('editContent') },
        { id: 'variant', label: t('variantSections') }
    ];
    return (
        <div className="border-b border-gray-200 mb-4">
            <nav className="-mb-px flex space-x-2 sm:space-x-4" aria-label="Tabs">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => onTabChange(tab.id)}
                        className={`${
                            activeTab === tab.id
                                ? 'border-blue-500 text-blue-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        } whitespace-nowrap py-3 px-2 sm:px-1 border-b-2 font-medium text-xs sm:text-sm`}
                    >
                        {tab.label}
                    </button>
                ))}
            </nav>
        </div>
    );
};

const App: React.FC = () => {
    const [view, setView] = useState<ViewMode>('variants');
    const [variants, setVariants] = useState<TestVariant[]>(() => {
        const savedVariants = localStorage.getItem('testVariants');
        return savedVariants ? JSON.parse(savedVariants) : MOCK_VARIANTS;
    });
    const [editingVariant, setEditingVariant] = useState<TestVariant | null>(null);
    const [trainingVariant, setTrainingVariant] = useState<TestVariant | null>(null);
    const [trainingMode, setTrainingMode] = useState<TrainingMode>('step-by-step');
    const [selectedSectionForEditing, setSelectedSectionForEditing] = useState<TestVariantSection | null>(null);
    const [mobileEditorTab, setMobileEditorTab] = useState<MobileEditorTab>('section');
    
    const [isDrillModalOpen, setIsDrillModalOpen] = useState<boolean>(false);
    const [isTrainingModeModalOpen, setIsTrainingModeModalOpen] = useState<boolean>(false);
    const [variantToStart, setVariantToStart] = useState<TestVariant | null>(null);
    const [drillConfig, setDrillConfig] = useState<DrillConfig | null>(null);
    const [selectedVariantIdsForDrill, setSelectedVariantIdsForDrill] = useState<Set<string>>(new Set());

    const [autosaveStatus, setAutosaveStatus] = useState<string>('Saved');
    const autosaveTimeout = React.useRef<number | null>(null);

    // Persist variants to localStorage
    useEffect(() => {
        localStorage.setItem('testVariants', JSON.stringify(variants));
    }, [variants]);
    
    // Autosave logic
    useEffect(() => {
        if (editingVariant) {
            setAutosaveStatus('Saving...');
            if (autosaveTimeout.current) {
                clearTimeout(autosaveTimeout.current);
            }
            autosaveTimeout.current = window.setTimeout(() => {
                localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(editingVariant));
                setAutosaveStatus('Saved');
            }, 2000);
        }
    }, [editingVariant]);

    // Restore session logic
    useEffect(() => {
        const savedSession = localStorage.getItem(AUTOSAVE_KEY);
        if (savedSession) {
            if (window.confirm(t('restoreSessionConfirm'))) {
                setEditingVariant(JSON.parse(savedSession));
                setView('editor');
            } else {
                localStorage.removeItem(AUTOSAVE_KEY);
            }
        }
    }, []);


    const handleCreateNewVariant = () => {
        const newVariant: TestVariant = {
            id: uuidv4(),
            name: t('newVariant'),
            sections: []
        };
        setEditingVariant(newVariant);
        setSelectedSectionForEditing(null);
        setView('editor');
        setMobileEditorTab('section');
    };
    
    const handleEditVariant = (variantId: string) => {
        const variantToEdit = variants.find(v => v.id === variantId);
        if (variantToEdit) {
            setEditingVariant(JSON.parse(JSON.stringify(variantToEdit)));
            setSelectedSectionForEditing(null);
            setView('editor');
            setMobileEditorTab('variant');
        }
    };

    const handleDeleteVariant = (variantId: string) => {
        if(window.confirm(t('deleteVariantConfirm'))) {
            setVariants(prev => prev.filter(v => v.id !== variantId));
        }
    };
    
    const handleStartTrainer = (variantId: string) => {
        const variantToTrain = variants.find(v => v.id === variantId);
        if (variantToTrain) {
            setVariantToStart(variantToTrain);
            setIsTrainingModeModalOpen(true);
        }
    };

    const launchTrainer = (variant: TestVariant, mode: TrainingMode) => {
        setTrainingVariant(variant);
        setTrainingMode(mode);
        setView('trainer');
        setIsTrainingModeModalOpen(false);
        setVariantToStart(null);
    };

    const handleOpenDrillModal = (variantIds: string[], isSmartDrill: boolean = false) => {
        if (isSmartDrill) {
             const dueQuestionsMap = getDueQuestions();
             if(Object.keys(dueQuestionsMap).length === 0) {
                 alert(t('noDueQuestions'));
                 return;
             }
             // We can launch a smart drill here directly in step-by-step mode.
             const drillSections: TestVariantSection[] = [];
             // This logic needs to be fleshed out to actually build the variant
             // For now, let's just alert
             alert(t('smartDrillLaunched'));
             return; // Or build the variant and launch
        }
        
        if (variantIds.length === 0) {
            alert(t('selectVariantsForDrill'));
            return;
        }
        setDrillConfig({ variantIds });
        setIsDrillModalOpen(true);
    };

    const handleStartDrill = (sectionId: string) => {
        if (!drillConfig) return;

        const sourceVariants = variants.filter(v => drillConfig.variantIds.includes(v.id));
        let allMatchingSections: TestVariantSection[] = [];

        sourceVariants.forEach(v => {
            const matchingSections = v.sections.filter(s => s.sectionId === sectionId);
            allMatchingSections.push(...matchingSections);
        });

        if (allMatchingSections.length === 0) {
            alert(t('noExercisesFound', { title: TEST_SECTIONS.find(s=>s.id === sectionId)?.title || '' }));
            return;
        }

        allMatchingSections.sort(() => Math.random() - 0.5);

        const drillVariant: TestVariant = {
            id: `drill-${sectionId}-${Date.now()}`,
            name: `${t('drill')}: ${TEST_SECTIONS.find(s => s.id === sectionId)?.title || t('training')}`,
            sections: allMatchingSections,
        };

        // Drills are always step-by-step
        launchTrainer(drillVariant, 'step-by-step');
        setIsDrillModalOpen(false);
        setDrillConfig(null);
    };

    const handleStartRandomDrill = (variantIds: string[]) => {
        if (variantIds.length === 0) {
            alert(t('noVariantsForDrill'));
            return;
        }
        const sourceVariants = variants.filter(v => variantIds.includes(v.id));
        
        const allSectionTypesInVariants = sourceVariants.flatMap(v => v.sections.map(s => s.sectionId));
        const uniqueSectionTypes = [...new Set(allSectionTypesInVariants)];

        if (uniqueSectionTypes.length === 0) {
            alert(t('noExercisesInSelectedVariants'));
            return;
        }

        const randomSectionId = uniqueSectionTypes[Math.floor(Math.random() * uniqueSectionTypes.length)];
        
        let allMatchingSections: TestVariantSection[] = [];
        sourceVariants.forEach(v => {
            const matchingSections = v.sections.filter(s => s.sectionId === randomSectionId);
            allMatchingSections.push(...matchingSections);
        });

        allMatchingSections.sort(() => Math.random() - 0.5);

        const drillVariant: TestVariant = {
            id: `drill-random-${Date.now()}`,
            name: `${t('randomDrill')}: ${TEST_SECTIONS.find(s => s.id === randomSectionId)?.title || t('training')}`,
            sections: allMatchingSections,
        };

        launchTrainer(drillVariant, 'step-by-step');
        setIsDrillModalOpen(false);
        setDrillConfig(null);
    };
    
    const handleToggleVariantForDrill = (variantId: string) => {
        setSelectedVariantIdsForDrill(prev => {
            const newSet = new Set(prev);
            if (newSet.has(variantId)) {
                newSet.delete(variantId);
            } else {
                newSet.add(variantId);
            }
            return newSet;
        });
    };

    const cleanupAutosave = () => {
        if (autosaveTimeout.current) clearTimeout(autosaveTimeout.current);
        localStorage.removeItem(AUTOSAVE_KEY);
    };

    const handleSaveVariant = () => {
        if (!editingVariant) return;
        setVariants(prev => {
            const exists = prev.some(v => v.id === editingVariant.id);
            if (exists) {
                return prev.map(v => v.id === editingVariant.id ? editingVariant : v);
            }
            return [...prev, editingVariant];
        });
        setEditingVariant(null);
        setSelectedSectionForEditing(null);
        cleanupAutosave();
        alert(t('variantSaved'));
        setView('variants');
    };
    
    const handleCancelEdit = () => {
        if (window.confirm(t('cancelEditConfirm'))) {
            setEditingVariant(null);
            setSelectedSectionForEditing(null);
            cleanupAutosave();
            setView('variants');
        }
    };

    const handleAddBlankSection = (sectionId: string) => {
        if (!editingVariant) return;
        const sectionType = TEST_SECTIONS.find(s => s.id === sectionId);
        if (!sectionType) return;

        const newSection: TestVariantSection = {
            id: uuidv4(),
            sectionId: sectionType.id,
            title: sectionType.title,
            content: getSectionTemplate(sectionId),
        };

        setEditingVariant(prev => prev ? { ...prev, sections: [...prev.sections, newSection] } : null);
        setSelectedSectionForEditing(newSection);
        setMobileEditorTab('edit');
    };

    const handleSelectSectionForEditing = (section: TestVariantSection) => {
        setSelectedSectionForEditing(section);
        setMobileEditorTab('edit');
    };
    
    const handleDeselectSectionForEditing = () => {
        setSelectedSectionForEditing(null);
        setMobileEditorTab('variant');
    };

    const handleUpdateSectionContent = useCallback((updatedSection: TestVariantSection) => {
        if (!editingVariant) return;
        setEditingVariant(prev => {
            if (!prev) return null;
            return {
                ...prev,
                sections: prev.sections.map(s => s.id === updatedSection.id ? updatedSection : s)
            };
        });
    }, [editingVariant]);

    const handleRemoveSectionFromVariant = (sectionId: string) => {
        if (!editingVariant) return;
        setEditingVariant(prev => prev ? {
            ...prev,
            sections: prev.sections.filter(s => s.id !== sectionId)
        } : null);
        if (selectedSectionForEditing?.id === sectionId) {
            setSelectedSectionForEditing(null);
        }
    };
    
    const handleVariantNameChange = (name: string) => {
         if (!editingVariant) return;
         setEditingVariant(prev => prev ? { ...prev, name } : null);
    };
    
    const renderEditor = () => {
        return (
            <>
                {/* Desktop Layout */}
                <div className="hidden lg:grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] gap-8 h-full">
                    <SectionSidebar sections={TEST_SECTIONS} onAddBlankSection={handleAddBlankSection} />
                    <div className="overflow-y-auto pr-4">
                        <EditorPanel
                            editingSection={selectedSectionForEditing}
                            onUpdateSection={handleUpdateSectionContent}
                            onDeselectSection={handleDeselectSectionForEditing}
                        />
                    </div>
                    <CurrentVariantPanel 
                        variant={editingVariant}
                        selectedSectionId={selectedSectionForEditing?.id || null}
                        autosaveStatus={autosaveStatus}
                        onNameChange={handleVariantNameChange}
                        onSave={handleSaveVariant}
                        onRemove={handleRemoveSectionFromVariant}
                        onSelectSection={handleSelectSectionForEditing}
                        onCancel={handleCancelEdit}
                    />
                </div>
                 {/* Mobile Layout */}
                <div className="lg:hidden flex flex-col h-full">
                    <MobileEditorTabs activeTab={mobileEditorTab} onTabChange={setMobileEditorTab} />
                    <div className="overflow-y-auto">
                        {mobileEditorTab === 'section' && <SectionSidebar sections={TEST_SECTIONS} onAddBlankSection={handleAddBlankSection} />}
                        {mobileEditorTab === 'edit' && (
                             <EditorPanel
                                editingSection={selectedSectionForEditing}
                                onUpdateSection={handleUpdateSectionContent}
                                onDeselectSection={handleDeselectSectionForEditing}
                            />
                        )}
                        {mobileEditorTab === 'variant' && (
                            <CurrentVariantPanel 
                                variant={editingVariant}
                                selectedSectionId={selectedSectionForEditing?.id || null}
                                autosaveStatus={autosaveStatus}
                                onNameChange={handleVariantNameChange}
                                onSave={handleSaveVariant}
                                onRemove={handleRemoveSectionFromVariant}
                                onSelectSection={handleSelectSectionForEditing}
                                onCancel={handleCancelEdit}
                            />
                        )}
                    </div>
                </div>
            </>
        );
    };

    const renderVariantList = () => {
        const selectedIds = Array.from(selectedVariantIdsForDrill);
        const allIds = variants.map(v => v.id);

        return (
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-800">{t('testVariants')}</h1>
                    <button onClick={handleCreateNewVariant} className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-md shadow-sm hover:bg-blue-700 flex items-center">
                        <PlusIcon className="h-5 w-5 mr-2" />
                        {t('createNew')}
                    </button>
                </div>
                
                <div className="bg-white p-4 rounded-lg shadow-sm border mb-6 space-y-3">
                    <h2 className="font-semibold text-lg text-gray-700">{t('infiniteDrillMode')}</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        <button onClick={() => handleOpenDrillModal(selectedVariantIdsForDrill.size > 0 ? selectedIds : allIds)} className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-md shadow-sm hover:bg-indigo-700 flex items-center justify-center">
                            <PlayIcon className="h-5 w-5 mr-2" /> {t('startFocusedDrill')}
                        </button>
                        <button 
                            onClick={() => handleStartRandomDrill(selectedVariantIdsForDrill.size > 0 ? selectedIds : allIds)}
                            className="px-4 py-2 bg-purple-600 text-white font-semibold rounded-md shadow-sm hover:bg-purple-700 flex items-center justify-center"
                        >
                            <ShuffleIcon className="h-5 w-5 mr-2" /> {t('startRandomDrill')}
                        </button>
                         <button onClick={() => handleOpenDrillModal(allIds, true)} className="px-4 py-2 bg-teal-600 text-white font-semibold rounded-md shadow-sm hover:bg-teal-700 flex items-center justify-center">
                            <ShuffleIcon className="h-5 w-5 mr-2" /> {t('smartDrill')}
                        </button>
                    </div>
                     <div className="text-center self-center text-sm text-gray-600 pt-2">
                           {t('variantsSelected', { count: selectedVariantIdsForDrill.size })}
                    </div>
                </div>

                <div className="space-y-4">
                    {variants.length === 0 && (
                        <div className="text-center bg-white p-8 rounded-lg shadow-sm border">
                            <h2 className="text-xl font-semibold text-gray-700">{t('noVariantsTitle')}</h2>
                            <p className="text-gray-500 mt-2 mb-4">{t('noVariantsDescription')}</p>
                            <button onClick={handleCreateNewVariant} className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-md shadow-sm hover:bg-blue-700 flex items-center mx-auto">
                                <PlusIcon className="h-5 w-5 mr-2" />
                                {t('createFirstVariant')}
                            </button>
                        </div>
                    )}
                    {variants.map(variant => (
                        <div key={variant.id} className="bg-white p-4 rounded-lg shadow-sm border flex items-start sm:items-center">
                            <input 
                                type="checkbox"
                                checked={selectedVariantIdsForDrill.has(variant.id)}
                                onChange={() => handleToggleVariantForDrill(variant.id)}
                                className="h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 mt-1 sm:mt-0 mr-4"
                            />
                            <div className="flex-1 flex flex-col sm:flex-row justify-between sm:items-center">
                                <div className="mb-4 sm:mb-0">
                                    <h2 className="font-bold text-lg">{variant.name}</h2>
                                    <p className="text-sm text-gray-500">{t('sectionsCount', { count: variant.sections.length })}</p>
                                </div>
                                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 w-full sm:w-auto">
                                    <button onClick={() => handleStartTrainer(variant.id)} className="px-3 py-2 sm:py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 flex items-center justify-center"><PlayIcon className="h-4 w-4 mr-1"/>{t('startTrainer')}</button>
                                    <button onClick={() => handleEditVariant(variant.id)} className="px-3 py-2 sm:py-1 bg-gray-200 text-gray-800 text-sm rounded-md hover:bg-gray-300 flex items-center justify-center"><PencilIcon className="h-4 w-4 mr-1"/>{t('edit')}</button>
                                    <button onClick={() => handleDeleteVariant(variant.id)} className="px-3 py-2 sm:py-1 bg-red-500 text-white text-sm rounded-md hover:bg-red-600 flex items-center justify-center"><TrashIcon className="h-4 w-4 mr-1" />{t('delete')}</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    const renderTrainer = () => (
        <TrainerPanel 
            key={trainingVariant?.id} 
            variant={trainingVariant} 
            mode={trainingMode}
            onExit={() => { setTrainingVariant(null); setView('variants'); }} 
        />
    );
    
    const renderProgress = () => <ProgressPanel />;

    const renderContent = () => {
        if (view === 'editor' && !editingVariant) {
            return (
                <div className="flex items-center justify-center h-full text-center">
                    <div>
                        <h2 className="text-2xl font-semibold text-gray-700">{t('noVariantSelected')}</h2>
                        <p className="mt-2 text-gray-500">{t('goToVariantsToEdit')}</p>
                        <button onClick={() => setView('variants')} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md">
                            {t('goToVariants')}
                        </button>
                    </div>
                </div>
            );
        }
        
         if (view === 'trainer' && !trainingVariant) {
            return (
                <div className="flex items-center justify-center h-full text-center">
                    <div>
                        <h2 className="text-2xl font-semibold text-gray-700">{t('noVariantForTraining')}</h2>
                        <p className="mt-2 text-gray-500">{t('goToVariantsToTrain')}</p>
                        <button onClick={() => setView('variants')} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md">
                            {t('goToVariants')}
                        </button>
                    </div>
                </div>
            );
        }

        switch (view) {
            case 'editor': return renderEditor();
            case 'variants': return renderVariantList();
            case 'trainer': return renderTrainer();
            case 'progress': return renderProgress();
            default: return renderVariantList();
        }
    }

    const onDrillModalStartRandom = () => {
        if(drillConfig?.variantIds) {
            handleStartRandomDrill(drillConfig.variantIds);
        }
    }

    return (
        <div className="flex h-screen bg-gray-100 text-gray-800">
            <Sidebar currentView={view} onSelectView={setView} />
            <main className="flex-1 p-4 md:p-8 overflow-y-auto pb-20 md:pb-8">
               {renderContent()}
               {isDrillModalOpen && <DrillSelectionModal 
                  isOpen={isDrillModalOpen}
                  onClose={() => setIsDrillModalOpen(false)}
                  onStartDrill={handleStartDrill}
                  onStartRandomDrill={onDrillModalStartRandom}
                  sections={TEST_SECTIONS}
               />}
               {isTrainingModeModalOpen && variantToStart && <TrainingModeModal
                    isOpen={isTrainingModeModalOpen}
                    onClose={() => setIsTrainingModeModalOpen(false)}
                    onSelectMode={(mode) => launchTrainer(variantToStart, mode)}
                />}
            </main>
            <MobileBottomNav currentView={view} onSelectView={setView} />
        </div>
    );
};

export default App;