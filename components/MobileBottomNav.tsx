import React from 'react';
import { ViewMode } from '../types';
import { PencilIcon, ListIcon, PlayIcon, ChartBarIcon } from './icons/Icons';
import { t } from '../i18n/ru';

interface MobileBottomNavProps {
    currentView: ViewMode;
    onSelectView: (view: ViewMode) => void;
}

const menuItems = [
    { id: 'variants', label: t('variants'), icon: <ListIcon /> },
    { id: 'editor', label: t('editor'), icon: <PencilIcon /> },
    { id: 'trainer', label: t('trainer'), icon: <PlayIcon /> },
    { id: 'progress', label: t('progress'), icon: <ChartBarIcon /> },
];

const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ currentView, onSelectView }) => {
    return (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white shadow-t border-t z-50 flex justify-around">
            {menuItems.map(item => (
                <button
                    key={item.id}
                    onClick={() => onSelectView(item.id as ViewMode)}
                    className={`flex flex-col items-center justify-center py-2 w-full transition-colors duration-200 ${
                        currentView === item.id
                            ? 'text-blue-600'
                            : 'text-gray-500 hover:text-blue-500'
                    }`}
                >
                    {React.cloneElement(item.icon, { className: 'h-6 w-6' })}
                    <span className={`text-xs mt-1 ${currentView === item.id ? 'font-bold' : ''}`}>{item.label}</span>
                </button>
            ))}
        </nav>
    );
};

export default MobileBottomNav;