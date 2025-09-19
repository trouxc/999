import React from 'react';
import { EllipsisVerticalIcon } from './constants';

interface HeaderProps {
    title: string;
    onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ title, onMenuClick }) => {
    return (
        <header className="bg-white shadow-sm p-4 mb-8 rounded-lg flex items-center justify-between">
            <h1 className="text-3xl font-bold text-brand-dark">{title}</h1>
            <button 
                onClick={onMenuClick}
                className="md:hidden p-2 -mr-2 text-brand-dark hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Open menu"
            >
                <EllipsisVerticalIcon className="h-6 w-6" />
            </button>
        </header>
    );
};
