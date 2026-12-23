import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Caption } from '../../types';
import Button from '../ui/Button';

interface CaptionEditorProps {
  captions: Caption[];
  onUpdateCaptions: (captions: Caption[]) => void;
}

const CaptionEditor: React.FC<CaptionEditorProps> = ({
  captions,
  onUpdateCaptions,
}) => {
  const [editingCaptionId, setEditingCaptionId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  const handleEditCaption = (caption: Caption) => {
    setEditingCaptionId(caption.id);
    setEditText(caption.text);
  };

  const handleSaveCaption = () => {
    if (!editingCaptionId) return;
    
    const updatedCaptions = captions.map((caption) =>
      caption.id === editingCaptionId
        ? { ...caption, text: editText }
        : caption
    );
    
    onUpdateCaptions(updatedCaptions);
    setEditingCaptionId(null);
  };

  const handleDeleteCaption = (id: string) => {
    const updatedCaptions = captions.filter((caption) => caption.id !== id);
    onUpdateCaptions(updatedCaptions);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const ms = Math.floor((seconds % 1) * 1000);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(3, '0')}`;
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Captions</h3>
      
      {captions.length === 0 ? (
        <div className="text-center py-6 text-gray-500">
          No captions yet. Generate them from your script.
        </div>
      ) : (
        <div className="space-y-3">
          {captions.map((caption) => (
            <div
              key={caption.id}
              className="border border-gray-200 rounded-md p-3 bg-gray-50"
            >
              {editingCaptionId === caption.id ? (
                <div className="space-y-2">
                  <textarea
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <div className="flex justify-end space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setEditingCaptionId(null)}
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={handleSaveCaption}
                    >
                      Save
                    </Button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-500">
                      {formatTime(caption.startTime)} - {formatTime(caption.endTime)}
                    </span>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEditCaption(caption)}
                        className="text-xs text-blue-600 hover:text-blue-800"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteCaption(caption.id)}
                        className="text-xs text-red-600 hover:text-red-800"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  </div>
                  <p className="mt-1 text-gray-700">{caption.text}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CaptionEditor;
