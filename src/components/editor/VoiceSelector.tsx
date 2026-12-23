import React from 'react';
import { Play } from 'lucide-react';
import { VoiceOption } from '../../types';

interface VoiceSelectorProps {
  voices: VoiceOption[];
  selectedVoiceId: string;
  onSelect: (voiceId: string) => void;
}

const VoiceSelector: React.FC<VoiceSelectorProps> = ({
  voices,
  selectedVoiceId,
  onSelect,
}) => {
  const handlePlayPreview = (e: React.MouseEvent, voiceId: string) => {
    e.stopPropagation();
    console.log(`Playing preview for voice ${voiceId}`);
    // Will play voice preview
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Choose Voice</h3>
      <div className="space-y-2">
        {voices.map((voice) => (
          <div
            key={voice.id}
            className={`flex items-center justify-between p-3 rounded-lg cursor-pointer ${
              selectedVoiceId === voice.id
                ? 'bg-blue-50 border border-blue-200'
                : 'bg-gray-50 hover:bg-gray-100'
            }`}
            onClick={() => onSelect(voice.id)}
          >
            <div>
              <p className="font-medium text-gray-900">{voice.name}</p>
              <p className="text-sm text-gray-500 capitalize">{voice.gender}</p>
            </div>
            <button
              className="p-2 rounded-full bg-white shadow-sm hover:bg-blue-50"
              onClick={(e) => handlePlayPreview(e, voice.id)}
            >
              <Play size={16} className="text-blue-600" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VoiceSelector;
