import React from 'react';
import {
  BellIcon,
  BookOpenIcon,
  SparklesIcon,
  ToolsIcon,
  UserCircleIcon,
  ClipboardListIcon,
} from '../../constants';

interface WelcomePageProps {
  onStart: () => void;
}

export const WelcomePage: React.FC<WelcomePageProps> = ({ onStart }) => {
  const iconProps = { className: "h-16 w-16 text-brand-accent opacity-80" };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-brand-primary to-brand-dark p-4 font-sans text-white relative overflow-hidden">
      
      <div className="scene my-8">
        <div className="cube">
          <div className="cube-face cube-face-front"><BellIcon {...iconProps} /></div>
          <div className="cube-face cube-face-back"><BookOpenIcon {...iconProps} /></div>
          <div className="cube-face cube-face-right"><SparklesIcon {...iconProps} /></div>
          <div className="cube-face cube-face-left"><ToolsIcon {...iconProps} /></div>
          <div className="cube-face cube-face-top"><UserCircleIcon {...iconProps} /></div>
          <div className="cube-face cube-face-bottom"><ClipboardListIcon {...iconProps} /></div>
        </div>
      </div>

      <div className="text-center z-10">
        <h1 className="text-5xl font-bold">
          بوابة <span className="text-brand-accent">جامعتي</span>
        </h1>
        <p className="text-gray-300 mt-4 text-lg max-w-md">
          بوابتك الذكية نحو مستقبل أكاديمي مشرق. كل ما تحتاجه في مكان واحد.
        </p>
      </div>
      <div className="mt-12 z-10">
        <button
          onClick={onStart}
          className="bg-brand-accent text-brand-dark font-bold py-3 px-12 rounded-full text-lg hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          ابدأ الآن
        </button>
      </div>
      <footer className="absolute bottom-0 left-0 right-0 p-4 text-center text-gray-400 text-sm z-10">
        <p>حقوق الطبع والنشر &copy; {new Date().getFullYear()} علي ميثم. جميع الحقوق محفوظة.</p>
      </footer>
    </div>
  );
};