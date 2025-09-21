import React from 'react';
import PawHeartIcon from './icons/PawHeartIcon';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="text-center animate-fade-in flex flex-col items-center justify-center max-w-lg mx-auto">
      <PawHeartIcon className="w-24 h-24 text-rose-300 mb-6" />
      <h1 className="font-title text-5xl md:text-6xl text-stone-700">다시 그때..</h1>
      <h2 className="text-xl md:text-2xl text-stone-500 mt-2 mb-8">made by 크래송</h2>
      <p className="text-stone-600 mb-10 leading-relaxed">
        A simple, powerful tool for healing. Create a beautiful visual story of your cherished bond with a beloved friend, remembering the happy moments you shared.
      </p>
      <button
        onClick={onStart}
        className="bg-rose-400 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-rose-500 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:ring-opacity-50"
      >
        Create a Memory
      </button>
    </div>
  );
};

export default WelcomeScreen;