
import React, { useState, useEffect } from 'react';
import SpinnerIcon from './icons/SpinnerIcon';
import { GENERATION_MESSAGES } from '../constants';

interface GenerationScreenProps {
  title: string;
}

const GenerationScreen: React.FC<GenerationScreenProps> = ({ title }) => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prevIndex) => (prevIndex + 1) % GENERATION_MESSAGES.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center text-center animate-fade-in">
      <SpinnerIcon className="w-16 h-16 text-rose-400 mb-6" />
      <h2 className="text-2xl font-bold text-stone-700 mb-2">{title}</h2>
      <p className="text-stone-500 text-lg transition-opacity duration-500">
        {GENERATION_MESSAGES[messageIndex]}
      </p>
       <p className="text-sm text-stone-400 mt-8 max-w-md">
        This can take a few minutes, especially the video creation. Thank you for your patience.
      </p>
    </div>
  );
};

export default GenerationScreen;
