import React, { useState } from 'react';
import { Save, ArrowLeft } from 'lucide-react';
import BackgroundSelector from './BackgroundSelector';
import AudioRecorder from './AudioRecorder';
import ScriptEditor from './ScriptEditor';
import CaptionEditor from './CaptionEditor';
import VideoPreview from './VideoPreview';
import Button from '../ui/Button';
import { mockBackgrounds } from '../../data/mockData';
import { VideoProject, Caption } from '../../types';

interface VideoEditorProps {
  project?: VideoProject;
  onSave: (project: Partial<VideoProject>) => void;
  onBack: () => void;
}

const VideoEditor: React.FC<VideoEditorProps> = ({
  project,
  onSave,
  onBack,
}) => {
  const [title, setTitle] = useState(project?.title || 'Untitled Video');
  const [selectedBackgroundId, setSelectedBackgroundId] = useState(project?.backgroundId || mockBackgrounds[0].id);
  const [script, setScript] = useState(project?.script || '');
  const [captions, setCaptions] = useState<Caption[]>(project?.captions || []);
  const [audioUrl, setAudioUrl] = useState<string | undefined>(project?.audioUrl);
  const [videoUrl, setVideoUrl] = useState(project?.videoUrl);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSaveScript = (newScript: string) => {
    setScript(newScript);
  };

  const handleGenerateCaptions = (scriptText: string) => {
    // Simple caption generation based on script
    // In a real app, this would be more sophisticated
    const words = scriptText.split(' ');
    const newCaptions: Caption[] = [];
    let startTime = 0;
    
    for (let i = 0; i < words.length; i += 5) {
      const segment = words.slice(i, i + 5).join(' ');
      if (segment) {
        const duration = segment.length * 0.05; // Rough estimate
        newCaptions.push({
          id: `caption-${i}`,
          text: segment,
          startTime,
          endTime: startTime + duration,
        });
        startTime += duration;
      }
    }
    
    setCaptions(newCaptions);
  };

  const handleAudioSaved = (_blob: Blob, url: string) => {
    setAudioUrl(url);
  };

  const handleGenerateVideo = () => {
    setIsGenerating(true);
    
    // Mock video generation with timeout
    // In a real app, this would combine the background, audio, and captions
    setTimeout(() => {
      // Get the selected background
      const background = mockBackgrounds.find(bg => bg.id === selectedBackgroundId);
      setVideoUrl(background?.imageUrl || 'https://placehold.co/600x400/3b82f6/ffffff?text=Generated+Video');
      setIsGenerating(false);
    }, 3000);
  };

  const handleSaveProject = () => {
    onSave({
      title,
      backgroundId: selectedBackgroundId,
      script,
      captions,
      audioUrl,
      videoUrl,
    });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center">
          <button
            onClick={onBack}
            className="mr-3 p-1 rounded-full hover:bg-gray-200"
          >
            <ArrowLeft size={20} />
          </button>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="text-2xl font-bold text-gray-900 border-none focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md px-2 py-1 bg-transparent"
          />
        </div>
        <Button variant="primary" onClick={handleSaveProject}>
          <Save size={18} className="mr-2" />
          Save Project
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <BackgroundSelector
            backgrounds={mockBackgrounds}
            selectedBackgroundId={selectedBackgroundId}
            onSelect={setSelectedBackgroundId}
          />
          <AudioRecorder
            onAudioSaved={handleAudioSaved}
            initialAudioUrl={audioUrl}
          />
        </div>
        
        <div className="space-y-6">
          <ScriptEditor
            initialScript={script}
            onSave={handleSaveScript}
            onGenerateCaptions={handleGenerateCaptions}
          />
          <CaptionEditor
            captions={captions}
            onUpdateCaptions={setCaptions}
          />
        </div>
      </div>
      
      <div className="mt-6">
        <VideoPreview
          videoUrl={videoUrl}
          isGenerating={isGenerating}
          onGenerate={handleGenerateVideo}
          audioUrl={audioUrl}
        />
      </div>
    </div>
  );
};

export default VideoEditor;
