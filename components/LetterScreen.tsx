import React, { useState, useEffect } from 'react';

interface LetterScreenProps {
  letter: string;
  onComplete: () => void;
}

const LetterScreen: React.FC<LetterScreenProps> = ({ letter, onComplete }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    if (letter) {
      setDisplayedText(''); // Reset on new letter
      setIsAnimating(true);
      let index = 0;
      const intervalId = setInterval(() => {
        if (index < letter.length - 1) {
          setDisplayedText((prev) => prev + letter[index]);
          index++;
        } else {
          setDisplayedText((prev) => prev + letter[index]);
          clearInterval(intervalId);
          setIsAnimating(false);
        }
      }, 50); // Speed of typing animation

      return () => clearInterval(intervalId);
    }
  }, [letter]);

  return (
    <div className="w-full max-w-2xl text-center animate-fade-in flex flex-col items-center p-6 bg-white/50 rounded-lg shadow-xl">
      <h2 className="font-title text-3xl text-stone-700 mb-6">A Letter For You</h2>
      <div className="text-left text-stone-600 leading-loose whitespace-pre-wrap min-h-[300px] mb-8 w-full p-4">
        {displayedText}
      </div>
      {!isAnimating && (
        <button
          onClick={onComplete}
          className="bg-rose-400 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-rose-500 transition-all duration-300 transform hover:scale-105 animate-fade-in"
        >
          See Your Memory
        </button>
      )}
    </div>
  );
};

export default LetterScreen;
