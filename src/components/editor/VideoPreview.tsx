import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, RefreshCw } from 'lucide-react';
import Button from '../ui/Button';

interface VideoPreviewProps {
  videoUrl?: string;
  audioUrl?: string;
  isGenerating: boolean;
  onGenerate: () => void;
}

const VideoPreview: React.FC<VideoPreviewProps> = ({
  videoUrl,
  audioUrl,
  isGenerating,
  onGenerate,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  
  const videoRef = useRef<HTMLImageElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  useEffect(() => {
    const videoElement = videoRef.current;
    const audioElement = audioRef.current;
    
    if (videoElement && audioElement) {
      const handleTimeUpdate = () => {
        setCurrentTime(audioElement.currentTime);
      };
      
      const handleDurationChange = () => {
        setDuration(audioElement.duration);
      };
      
      const handleEnded = () => {
        setIsPlaying(false);
      };
      
      audioElement.addEventListener('timeupdate', handleTimeUpdate);
      audioElement.addEventListener('durationchange', handleDurationChange);
      audioElement.addEventListener('ended', handleEnded);
      
      return () => {
        audioElement.removeEventListener('timeupdate', handleTimeUpdate);
        audioElement.removeEventListener('durationchange', handleDurationChange);
        audioElement.removeEventListener('ended', handleEnded);
      };
    }
  }, []);
  
  const togglePlayback = () => {
    const audioElement = audioRef.current;
    
    if (audioElement) {
      if (isPlaying) {
        audioElement.pause();
      } else {
        audioElement.play();
      }
      setIsPlaying(!isPlaying);
    }
  };
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  
  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audioElement = audioRef.current;
    if (audioElement) {
      const newTime = parseFloat(e.target.value);
      audioElement.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Preview</h3>
      
      <div className="aspect-video bg-gray-100 rounded-md overflow-hidden relative">
        {videoUrl ? (
          <div className="relative w-full h-full">
            <img
              ref={videoRef}
              src={videoUrl}
              alt="Video preview"
              className="w-full h-full object-cover"
            />
            
            {audioUrl && (
              <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 p-3">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={togglePlayback}
                    className="bg-white rounded-full p-2 text-blue-600 hover:bg-blue-50"
                  >
                    {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                  </button>
                  
                  <div className="text-white text-sm">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </div>
                  
                  <input
                    type="range"
                    min="0"
                    max={duration || 100}
                    value={currentTime}
                    onChange={handleSeek}
                    className="flex-1 h-2 bg-gray-300 rounded-full appearance-none"
                  />
                </div>
              </div>
            )}
            
            <audio 
              ref={audioRef} 
              src={audioUrl} 
              className="hidden"
            />
          </div>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center">
            <p className="text-gray-500 mb-4">No preview available</p>
            <Button
              variant="primary"
              onClick={onGenerate}
              disabled={isGenerating || !audioUrl}
            >
              {isGenerating ? (
                <>
                  <RefreshCw size={18} className="mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                'Generate Video'
              )}
            </Button>
            {!audioUrl && (
              <p className="text-sm text-red-500 mt-2">
                Record audio first to generate a video
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoPreview;
