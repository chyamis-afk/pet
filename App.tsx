import React, { useState, useCallback } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import UploadScreen from './components/UploadScreen';
import GenerationScreen from './components/GenerationScreen';
import ResultsScreen from './components/ResultsScreen';
import LetterScreen from './components/LetterScreen';
import { AppState, GeneratedContent } from './types';
import { generateImages, generateVideo, generateLetter } from './services/geminiService';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.WELCOME);
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [videoError, setVideoError] = useState<string | null>(null);

  const handleStart = () => {
    setAppState(AppState.UPLOADING);
    setError(null);
    setVideoError(null);
    setGeneratedContent(null);
  };

  const handleGenerateImages = useCallback(async (backgroundPhoto: File, petPhoto: File) => {
    setAppState(AppState.GENERATING_IMAGES);
    setError(null);
    setVideoError(null);
    try {
      const images = await generateImages(backgroundPhoto, petPhoto);
      setGeneratedContent({ images });
      setAppState(AppState.RESULTS);
    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred during image generation.';
      setError(errorMessage);
      setAppState(AppState.UPLOADING);
    }
  }, []);

  const handleGenerateVideoAndLetter = useCallback(async (base64ImageDataUrl: string) => {
    if (!generatedContent?.images) return;

    // 1. Generate Video
    setAppState(AppState.GENERATING_VIDEO);
    setVideoError(null);
    try {
        const videoUrl = await generateVideo(base64ImageDataUrl);
        setGeneratedContent(prev => prev ? { ...prev, videoUrl } : null);
    } catch (err) {
        console.error("Video generation failed:", err);
        const errorMessage = err instanceof Error ? err.message : 'Video creation was unsuccessful. Please try again.';
        setVideoError(errorMessage);
        setAppState(AppState.RESULTS); 
        return;
    }

    // 2. Generate Letter
    setAppState(AppState.GENERATING_LETTER);
    try {
        const letter = await generateLetter();
        setGeneratedContent(prev => prev ? { ...prev, letter } : null);
        setAppState(AppState.LETTER);
    } catch (err) {
        console.error("Letter generation failed:", err);
        // If letter fails, proceed to results anyway
        setAppState(AppState.RESULTS);
    }
  }, [generatedContent]);

  const handleShowResults = () => {
    setAppState(AppState.RESULTS);
  };

  const renderContent = () => {
    switch (appState) {
      case AppState.UPLOADING:
        return <UploadScreen onGenerate={handleGenerateImages} error={error} />;
      case AppState.GENERATING_IMAGES:
        return <GenerationScreen title="Generating your images..." />;
      case AppState.GENERATING_VIDEO:
        return <GenerationScreen title="Crafting your healing video..." />;
      case AppState.GENERATING_LETTER:
        return <GenerationScreen title="Writing a letter for you..." />;
      case AppState.LETTER:
        return generatedContent?.letter ? (
            <LetterScreen letter={generatedContent.letter} onComplete={handleShowResults} />
        ) : (
            <GenerationScreen title="Preparing your memory..." />
        );
      case AppState.RESULTS:
        return generatedContent ? (
          <ResultsScreen 
            content={generatedContent} 
            onRestart={handleStart} 
            onGenerateVideo={handleGenerateVideoAndLetter}
            videoError={videoError}
          />
        ) : (
          <UploadScreen onGenerate={handleGenerateImages} error="Something went wrong. Please try again." />
        );
      case AppState.WELCOME:
      default:
        return <WelcomeScreen onStart={handleStart} />;
    }
  };

  return (
    <div className="bg-stone-50 text-stone-800 min-h-screen w-full flex flex-col items-center justify-center p-4 transition-all duration-500">
      {renderContent()}
    </div>
  );
};

export default App;