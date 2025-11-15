

import React from 'react';
import { TestSection } from '../types';
import { ListIcon, ShuffleIcon } from './icons/Icons';
import { t } from '../i18n/ru';

interface DrillSelectionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onStartDrill: (sectionId: string) => void;
    onStartRandomDrill: () => void;
    sections: TestSection[];
}

const DrillSelectionModal: React.FC<DrillSelectionModalProps> = ({ isOpen, onClose, onStartDrill, onStartRandomDrill, sections }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col">
                <div className="p-4 border-b flex justify-between items-center">
                    <div>
                        <h2 className="text-xl font-bold text-gray-800">{t('selectSkillToDrill')}</h2>
                        <p className="text-sm text-gray-500">{t('selectSkillDescription')}</p>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-3xl leading-none">&times;</button>
                </div>
                 <div className="p-4 sm:p-6 border-b">
                    <button 
                        onClick={onStartRandomDrill}
                        className="w-full px-4 py-3 bg-purple-600 text-white font-semibold rounded-md shadow-sm hover:bg-purple-700 flex items-center justify-center text-lg"
                    >
                        <ShuffleIcon className="h-6 w-6 mr-3" /> {t('startRandomDrill')}
                    </button>
                </div>
                <div className="p-4 sm:p-6 overflow-y-auto">
                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {sections.map(section => (
                            <li key={section.id}>
                                <button
                                    onClick={() => onStartDrill(section.id)}
                                    className="w-full h-full text-left p-4 rounded-lg transition-all duration-200 hover:bg-blue-100 hover:shadow-md border bg-gray-50 flex flex-col justify-between"
                                >
                                    <div>
                                        <div className="flex items-center mb-2">
                                            <ListIcon className="h-5 w-5 mr-2 text-blue-500 flex-shrink-0" />
                                            <span className="font-semibold text-gray-700">{section.title}</span>
                                        </div>
                                        <p className="text-sm text-gray-600">{section.description}</p>
                                    </div>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
                 <div className="p-4 border-t text-right bg-gray-50 rounded-b-lg">
                    <button 
                        onClick={onClose}
                        className="px-4 py-2 bg-gray-200 text-gray-800 font-semibold rounded-md shadow-sm hover:bg-gray-300"
                    >
                        {t('cancel')}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DrillSelectionModal;