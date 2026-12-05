import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useFiles } from '../../context/FileContext';

const demoFiles = [
  {
    id: 'demo1',
    type: 'image',
    name: 'Demo Image 1',
    url: 'https://contenedoreternallegacyqr.s3.us-east-2.amazonaws.com/contenedoreternallegacy_inicial/photo-1472214103451-9374bd1c798e.jpg'
  },
  {
    id: 'demo2',
    type: 'video',
    name: 'Demo Video',
    url: 'https://contenedoreternallegacyqr.s3.us-east-2.amazonaws.com/contenedoreternallegacy_inicial/e30ec9bb-c6e3-4c29-b49f-c5a50055c8e5.mp4'
  },
  {
    id: 'demo3',
    type: 'audio',
    name: 'Demo Audio',
    url: 'https://contenedoreternallegacyqr.s3.us-east-2.amazonaws.com/contenedoreternallegacy_inicial/poema.mp3'
  }
];

export default function Preview() {
  const { files } = useFiles();
  const [currentIndex, setCurrentIndex] = useState(0);

  const displayFiles = files.length > 0 ? files : demoFiles;
  const currentFile = displayFiles[currentIndex];

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % displayFiles.length);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + displayFiles.length) % displayFiles.length);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8">
      <div className="relative w-full max-w-4xl">
        <div className="bg-white rounded-lg shadow-xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-[#161b33]">
              {currentFile.name}
            </h2>
            <div className="flex space-x-4">
              <button
                onClick={goToPrevious}
                className="p-2 rounded-full hover:bg-[#f1dac4] text-[#474973]"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={goToNext}
                className="p-2 rounded-full hover:bg-[#f1dac4] text-[#474973]"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </div>

          <div className="flex justify-center items-center min-h-[400px] bg-[#0d0c1d] rounded-lg p-4">
            {currentFile.type === 'image' && (
              <img
                src={currentFile.url}
                alt={currentFile.name}
                className="max-h-[400px] object-contain rounded-lg"
              />
            )}
            {currentFile.type === 'video' && (
              <video
                src={currentFile.url}
                controls
                playsInline
                preload="auto"
                className="max-h-[400px] rounded-lg"
              />
            )}
            {currentFile.type === 'audio' && (
              <div className="w-full max-w-md bg-[#161b33] p-6 rounded-lg">
                <div className="text-white text-center mb-4">
                  🎵 Now Playing: {currentFile.name}
                </div>
                <audio src={currentFile.url} controls className="w-full" />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-center space-x-2">
        {displayFiles.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentIndex ? 'bg-[#474973]' : 'bg-[#a69cac]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}


/*ORIGINAL
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useFiles } from '../../context/FileContext';

// Demo files will be shown only if no files have been uploaded
const demoFiles = [
  {
    id: '1',
    type: 'image' as const,
    name: 'Nature Landscape',
    url: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1200&h=800'
  },
  {
    id: '2',
    type: 'video' as const,
    name: 'Sample Video',
    url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
  },
  {
    id: '3',
    type: 'audio' as const,
    name: 'Sample Audio',
    url: 'https://www2.cs.uic.edu/~i101/SoundFiles/BabyElephantWalk60.wav'
  }
];

export default function Preview() {
  const { files } = useFiles();
  const [currentIndex, setCurrentIndex] = useState(0);

  console.log('Files being displayed:', files);
  // Use uploaded files if available, otherwise use demo files
    const displayFiles = Array.isArray(files) && files.length > 0 ? files : demoFiles;
  //const displayFiles = files.length  > 0 ? files : demoFiles;
  
  
  const currentFile = displayFiles[currentIndex];

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % displayFiles.length);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + displayFiles.length) % displayFiles.length);
  };

  if (!currentFile) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-[#161b33] text-xl">No files available for preview</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8">
      <div className="relative w-full max-w-4xl">
        <div className="bg-white rounded-lg shadow-xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-[#161b33]">
              {currentFile.name}
            </h2>
            <div className="flex space-x-4">
              <button
                onClick={goToPrevious}
                className="p-2 rounded-full hover:bg-[#f1dac4] text-[#474973]"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={goToNext}
                className="p-2 rounded-full hover:bg-[#f1dac4] text-[#474973]"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </div>

          <div className="flex justify-center items-center min-h-[400px] bg-[#0d0c1d] rounded-lg p-4">
            {currentFile.type === 'image' && (
              <img
                src={currentFile.url}
                alt={currentFile.name}
                className="max-h-[400px] object-contain rounded-lg"
              />
            )}
            {currentFile.type === 'video' && (
              <video
                src={currentFile.url}
                controls
                className="max-h-[400px] rounded-lg"
              />
            )}
            {currentFile.type === 'audio' && (
              <div className="w-full max-w-md bg-[#161b33] p-6 rounded-lg">
                <div className="text-white text-center mb-4">
                  🎵 Now Playing: {currentFile.name}
                </div>
                <audio src={currentFile.url} controls className="w-full" />
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div className="mt-6 flex justify-center space-x-2">
        {displayFiles.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentIndex ? 'bg-[#474973]' : 'bg-[#a69cac]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
  */