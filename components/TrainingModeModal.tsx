import React from 'react';
import { TrainingMode } from '../types';
import { t } from '../i18n/ru';

interface TrainingModeModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSelectMode: (mode: TrainingMode) => void;
}

const TrainingModeModal: React.FC<TrainingModeModalProps> = ({ isOpen, onClose, onSelectMode }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
                <div className="p-4 border-b">
                    <h2 className="text-xl font-bold text-gray-800">{t('selectTrainingMode')}</h2>
                </div>
                <div className="p-4 sm:p-6 space-y-4">
                    <button
                        onClick={() => onSelectMode('step-by-step')}
                        className="w-full text-left p-4 rounded-lg transition-all duration-200 hover:bg-blue-100 border bg-gray-50"
                    >
                        <h3 className="font-semibold text-blue-700 text-lg">{t('modeStepByStep')}</h3>
                        <p className="text-sm text-gray-600">{t('modeStepByStepDescription')}</p>
                    </button>
                    <button
                        onClick={() => onSelectMode('full-test')}
                        className="w-full text-left p-4 rounded-lg transition-all duration-200 hover:bg-green-100 border bg-gray-50"
                    >
                        <h3 className="font-semibold text-green-700 text-lg">{t('modeFullTest')}</h3>
                        <p className="text-sm text-gray-600">{t('modeFullTestDescription')}</p>
                    </button>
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

export default TrainingModeModal;
