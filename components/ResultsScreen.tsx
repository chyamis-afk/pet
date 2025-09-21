import React, { useState, useEffect, useRef } from 'react';
import { GeneratedContent } from '../types';
import { VIDEO_OVERLAY_TEXT } from '../constants';
import HomeHeartIcon from './icons/HomeHeartIcon';

interface ResultsScreenProps {
  content: GeneratedContent;
  onRestart: () => void;
  onGenerateVideo: (base64ImageDataUrl: string) => void;
  videoError: string | null;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ content, onRestart, onGenerateVideo, videoError }) => {
  const { images, videoUrl } = content;
  const [showOverlay, setShowOverlay] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Cleanup for the blob URL to prevent memory leaks
    const currentVideoUrl = videoUrl;
    if (currentVideoUrl && currentVideoUrl.startsWith('blob:')) {
      return () => {
        URL.revokeObjectURL(currentVideoUrl);
      };
    }
  }, [videoUrl]);


  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      if (video.duration && video.currentTime >= video.duration - 4) {
        setShowOverlay(true);
      } else {
        setShowOverlay(false);
      }
    };

    const handleEnd = () => {
      setShowOverlay(false);
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnd);
    
    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnd);
    };
  }, [videoUrl]);
  
  const handleSave = async (url: string, filename: string) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Save failed:", error);
      alert("Could not save the file. Please try again.");
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-4 animate-fade-in">
      <div className="text-center mb-10">
        <h1 className="font-title text-4xl text-stone-700 mb-2">Your Memory</h1>
        <p className="text-stone-600">
            {videoUrl ? "A beautiful story to remember your friend." : "Click an image to bring the moment to life."}
        </p>
      </div>

      {videoUrl && (
        <>
          <div className="relative mb-6 shadow-2xl rounded-lg overflow-hidden aspect-video bg-black">
            <video ref={videoRef} src={videoUrl} controls autoPlay muted loop className="w-full h-full object-contain" />
            <div className={`absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 bg-black bg-opacity-40 rounded-md transition-opacity duration-1000 ${showOverlay ? 'opacity-100' : 'opacity-0'}`}>
              <p className="text-white text-lg md:text-xl font-semibold whitespace-nowrap">{VIDEO_OVERLAY_TEXT}</p>
            </div>
          </div>
           <div className="text-center mb-6">
               <button onClick={() => handleSave(videoUrl, 'DasiGeuttae_Memory.mp4')} className="bg-emerald-500 text-white font-bold py-2 px-6 rounded-full shadow-lg hover:bg-emerald-600 transition-all duration-300 transform hover:scale-105">
                Save Video
               </button>
           </div>
           <div className="text-center mb-12 opacity-0 animate-fade-in-slow">
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); alert('Virtual adoption center coming soon!'); }}
                className="inline-block bg-teal-100 text-teal-800 font-semibold py-4 px-6 rounded-xl shadow-md hover:bg-teal-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-teal-300 focus:ring-opacity-50"
                aria-label="Visit the virtual adoption center"
              >
                <div className="flex items-center justify-center gap-3">
                  <HomeHeartIcon className="w-8 h-8 text-teal-600" />
                  <div>
                    <p className="font-bold text-md">제 친구들을 만나보시지 않을래요?</p>
                    <p className="text-sm font-normal">(사이버 분양소 가보기)</p>
                  </div>
                </div>
              </a>
            </div>
        </>
      )}

      {videoError && <div className="text-center text-red-600 mb-4">{videoError}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {images.map((img, index) => (
          <div key={index} className="flex flex-col items-center gap-4 group">
            <div className="relative w-full">
              <img src={img} alt={`Generated scene ${index + 1}`} className="w-full h-auto object-cover rounded-lg shadow-xl" />
              {!videoUrl && (
                 <div
                    onClick={() => onGenerateVideo(img)}
                    className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 flex items-center justify-center transition-all duration-300 rounded-lg cursor-pointer"
                 >
                    <p className="text-white font-bold text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">Create Video</p>
                 </div>
              )}
            </div>
             <button onClick={() => handleSave(img, `DasiGeuttae_Image_${index + 1}.png`)} className="bg-sky-500 text-white font-bold py-2 px-5 text-sm rounded-full shadow-lg hover:bg-sky-600 transition-all duration-300 transform hover:scale-105">
              Save Image {index+1}
            </button>
          </div>
        ))}
      </div>
      
      <div className="text-center mt-16">
        <button
          onClick={onRestart}
          className="bg-rose-400 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-rose-500 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-rose-300 focus:ring-opacity-50"
        >
          Create Another Memory
        </button>
      </div>
    </div>
  );
};

export default ResultsScreen;