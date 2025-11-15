import React, { useState, useEffect } from 'react';
import { getProgressForSections } from '../services/ankiService';
import { TEST_SECTIONS } from '../constants';
import { SectionProgress } from '../types';
import { t } from '../i18n/ru';

const ProgressPanel: React.FC = () => {
    const [progress, setProgress] = useState<Record<string, SectionProgress>>({});

    useEffect(() => {
        setProgress(getProgressForSections());
    }, []);

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">{t('progress')}</h1>
            <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm border mb-6">
                <p className="text-gray-600">
                    {t('progressDescription')}
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {TEST_SECTIONS.map(section => {
                    const sectionProgress = progress[section.id] || { new: 0, learning: 0, mastered: 0, total: 0 };
                    const total = Math.max(1, sectionProgress.total);
                    const masteredPercent = (sectionProgress.mastered / total) * 100;
                    const learningPercent = (sectionProgress.learning / total) * 100;

                    return (
                        <div key={section.id} className="bg-white p-4 rounded-lg shadow-sm border">
                            <h2 className="font-bold text-lg text-gray-800">{section.title}</h2>
                            <p className="text-sm text-gray-500 mb-4">{section.description}</p>
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span>{t('mastered')}</span>
                                    <span>{sectionProgress.mastered} / {sectionProgress.total}</span>
                                </div>
                                 <div className="w-full bg-gray-200 rounded-full h-4">
                                    <div className="bg-green-500 h-4 rounded-l-full" style={{ width: `${masteredPercent}%`, display: 'inline-block' }}></div>
                                    <div className="bg-yellow-400 h-4" style={{ width: `${learningPercent}%`, display: 'inline-block' }}></div>
                                </div>
                                <div className="flex justify-between text-xs text-gray-500">
                                     <span>{t('new')}: {sectionProgress.new}</span>
                                     <span>{t('learning')}: {sectionProgress.learning}</span>
                                     <span>{t('mastered')}: {sectionProgress.mastered}</span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ProgressPanel;
