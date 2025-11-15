import React from 'react';
import { ViewMode } from '../types';
import { PencilIcon, ListIcon, PlayIcon, ChartBarIcon } from './icons/Icons';
import { t } from '../i18n/ru';

interface MainMenuProps {
    currentView: ViewMode;
    onSelectView: (view: ViewMode) => void;
}

const menuItems = [
    { id: 'variants', label: t('testVariants'), icon: <ListIcon className="h-5 w-5 mr-3" /> },
    { id: 'editor', label: t('editor'), icon: <PencilIcon className="h-5 w-5 mr-3" /> },
    { id: 'trainer', label: t('trainer'), icon: <PlayIcon className="h-5 w-5 mr-3" /> },
    { id: 'progress', label: t('progress'), icon: <ChartBarIcon className="h-5 w-5 mr-3" /> },
];

const Sidebar: React.FC<MainMenuProps> = ({ currentView, onSelectView }) => {
    return (
        <aside className="w-64 bg-white shadow-md p-4 flex-shrink-0 hidden md:block">
            <h1 className="text-2xl font-bold text-gray-800 px-2 mb-6">B2 Test Studio</h1>
            <nav>
                <ul>
                    {menuItems.map(item => (
                        <li key={item.id} className="mb-2">
                            <button
                                onClick={() => onSelectView(item.id as ViewMode)}
                                className={`w-full text-left p-3 rounded-lg transition-colors duration-200 flex items-center ${
                                    currentView === item.id
                                        ? 'bg-blue-600 text-white shadow'
                                        : 'hover:bg-blue-100 text-gray-700'
                                }`}
                            >
                                {item.icon}
                                <span className="font-medium">{item.label}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
};

export default Sidebar;