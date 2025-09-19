import React from 'react';
import { Bars3Icon, ArrowPathIcon } from '../../constants';

interface HeaderProps {
    title: string;
    onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ title, onMenuClick }) => {
    const handleRefresh = () => {
        window.location.reload();
    };

    return (
        <header className="bg-white shadow-sm p-4 mb-8 rounded-lg flex items-center justify-between">
            <h1 className="text-3xl font-bold text-brand-dark">{title}</h1>
            <div className="flex items-center gap-2">
                <button
                    onClick={handleRefresh}
                    className="p-2 text-brand-dark hover:bg-gray-100 rounded-full transition-colors"
                    aria-label="تحديث البيانات"
                    title="تحديث البيانات"
                >
                    <ArrowPathIcon className="h-6 w-6" />
                </button>
                <button 
                    onClick={onMenuClick}
                    className="md:hidden p-2 text-brand-dark hover:bg-gray-100 rounded-full transition-colors"
                    aria-label="Open menu"
                >
                    <Bars3Icon className="h-6 w-6" />
                </button>
            </div>
        </header>
    );
};