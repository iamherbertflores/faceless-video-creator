import React, { useState, useRef, useEffect } from 'react';
import { Mic, Square, Play, Pause, Save, Trash2 } from 'lucide-react';
import Button from '../ui/Button';

interface AudioRecorderProps {
  onAudioSaved: (audioBlob: Blob, audioUrl: string) => void;
  initialAudioUrl?: string;
}

const AudioRecorder: React.FC<AudioRecorderProps> = ({ onAudioSaved, initialAudioUrl }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | undefined>(initialAudioUrl);
  const [isPlaying, setIsPlaying] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
      }
      if (audioUrl && !initialAudioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [initialAudioUrl, audioUrl]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
        
        // Stop all tracks in the stream
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      setRecordingTime(0);
      
      timerRef.current = window.setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Could not access microphone. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  };

  const togglePlayback = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
  };

  const saveAudio = () => {
    if (audioUrl) {
      fetch(audioUrl)
        .then(response => response.blob())
        .then(blob => {
          onAudioSaved(blob, audioUrl);
        });
    }
  };

  const deleteAudio = () => {
    if (audioUrl && !initialAudioUrl) {
      URL.revokeObjectURL(audioUrl);
    }
    setAudioUrl(undefined);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Voice Recording</h3>
      
      <div className="space-y-4">
        {audioUrl ? (
          <>
            <div className="bg-gray-100 p-3 rounded-md flex items-center justify-between">
              <button
                onClick={togglePlayback}
                className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700"
              >
                {isPlaying ? <Pause size={18} /> : <Play size={18} />}
              </button>
              
              <div className="flex-1 mx-4">
                <div className="h-4 bg-blue-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: '0%' }}></div>
                </div>
              </div>
              
              <button
                onClick={deleteAudio}
                className="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200"
              >
                <Trash2 size={18} />
              </button>
            </div>
            
            <audio 
              ref={audioRef} 
              src={audioUrl} 
              onEnded={handleAudioEnded} 
              className="hidden"
            />
            
            <Button variant="primary" onClick={saveAudio} className="w-full">
              <Save size={18} className="mr-2" />
              Save Recording
            </Button>
          </>
        ) : (
          <div className="text-center">
            {isRecording ? (
              <div className="space-y-4">
                <div className="text-2xl font-bold text-red-600 animate-pulse">
                  {formatTime(recordingTime)}
                </div>
                <Button variant="outline" onClick={stopRecording} className="w-full">
                  <Square size={18} className="mr-2" />
                  Stop Recording
                </Button>
              </div>
            ) : (
              <Button variant="primary" onClick={startRecording} className="w-full">
                <Mic size={18} className="mr-2" />
                Start Recording
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AudioRecorder;
