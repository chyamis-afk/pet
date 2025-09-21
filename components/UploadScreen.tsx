
import React, { useState, useRef, ChangeEvent } from 'react';
import UploadIcon from './icons/UploadIcon';

interface UploadScreenProps {
  onGenerate: (userPhoto: File, petPhoto: File) => void;
  error: string | null;
}

const ImageUploadSlot: React.FC<{
  id: string;
  label: string;
  description: string;
  onFileSelect: (file: File) => void;
}> = ({ id, label, description, onFileSelect }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
        setFileName(file.name);
        onFileSelect(file);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className="w-full md:w-1/2 p-3">
      <label htmlFor={id} className="text-lg font-bold text-stone-700">{label}</label>
      <p className="text-sm text-stone-500 mb-2">{description}</p>
      <div
        onClick={handleClick}
        className={`relative w-full h-64 border-2 border-dashed rounded-lg flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${preview ? 'border-rose-300' : 'border-stone-300 hover:border-rose-400 bg-stone-100'}`}
      >
        <input
          type="file"
          id={id}
          ref={inputRef}
          className="hidden"
          accept="image/*"
          onChange={handleFileChange}
        />
        {preview ? (
          <img src={preview} alt="Preview" className="w-full h-full object-cover rounded-lg" />
        ) : (
          <>
            <UploadIcon className="w-12 h-12 text-stone-400 mb-2" />
            <span className="text-stone-500">Click to upload</span>
          </>
        )}
      </div>
      {fileName && <p className="text-xs text-stone-500 mt-1 truncate">{fileName}</p>}
    </div>
  );
};

const UploadScreen: React.FC<UploadScreenProps> = ({ onGenerate, error }) => {
  const [backgroundPhoto, setBackgroundPhoto] = useState<File | null>(null);
  const [petPhoto, setPetPhoto] = useState<File | null>(null);

  const canGenerate = backgroundPhoto && petPhoto;

  const handleSubmit = () => {
    if (canGenerate) {
      onGenerate(backgroundPhoto, petPhoto);
    }
  };

  return (
    <div className="w-full max-w-4xl text-center animate-fade-in">
      <h1 className="font-title text-4xl text-stone-700 mb-4">Create Your Memory</h1>
      <p className="text-stone-600 mb-8">Upload a background photo and one of your beloved friend to begin.</p>
      
      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md relative mb-6" role="alert">{error}</div>}

      <div className="flex flex-col md:flex-row justify-center items-start mb-8">
        <ImageUploadSlot
          id="background-photo"
          label="내 사진"
          description="공원에서 산책하거나 집에서 함께했던 사진을 올려주세요."
          onFileSelect={setBackgroundPhoto}
        />
        <ImageUploadSlot
          id="pet-photo"
          label="친구 사진"
          description="얼굴이나 모습이 잘 나온 사진으로요."
          onFileSelect={setPetPhoto}
        />
      </div>

      <div className="flex flex-col items-center">
        <button
          onClick={handleSubmit}
          disabled={!canGenerate}
          className={`bg-rose-400 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform focus:outline-none focus:ring-2 focus:ring-rose-300 focus:ring-opacity-50 ${canGenerate ? 'hover:bg-rose-500 hover:scale-105' : 'opacity-50 cursor-not-allowed'}`}
        >
          Generate
        </button>
        <p className="text-xs text-stone-400 mt-6 max-w-md">
          Privacy First: Your photos are 100% private. All uploaded and generated content is permanently deleted from servers within 24 hours.
        </p>
      </div>
    </div>
  );
};

export default UploadScreen;
