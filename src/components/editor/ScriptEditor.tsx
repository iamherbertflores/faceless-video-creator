import React, { useState } from 'react';
import Button from '../ui/Button';

interface ScriptEditorProps {
  initialScript: string;
  onSave: (script: string) => void;
  onGenerateCaptions: (script: string) => void;
}

const ScriptEditor: React.FC<ScriptEditorProps> = ({
  initialScript,
  onSave,
  onGenerateCaptions,
}) => {
  const [script, setScript] = useState(initialScript);
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    onSave(script);
    setIsEditing(false);
  };

  const handleGenerateCaptions = () => {
    onGenerateCaptions(script);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-medium text-gray-900">Script</h3>
        {!isEditing ? (
          <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
            Edit
          </Button>
        ) : (
          <div className="space-x-2">
            <Button variant="outline" size="sm" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleSave}>
              Save
            </Button>
          </div>
        )}
      </div>
      
      {isEditing ? (
        <textarea
          value={script}
          onChange={(e) => setScript(e.target.value)}
          className="w-full h-40 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Enter your script here..."
        />
      ) : (
        <div className="bg-gray-50 p-3 rounded-md text-gray-700 min-h-[10rem]">
          {script || "No script yet. Click 'Edit' to add one."}
        </div>
      )}
      
      <div className="mt-4">
        <Button
          variant="secondary"
          onClick={handleGenerateCaptions}
          disabled={!script}
        >
          Generate Captions
        </Button>
      </div>
    </div>
  );
};

export default ScriptEditor;
