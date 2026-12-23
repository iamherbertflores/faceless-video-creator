import React from 'react';
import { Background } from '../../types';

interface BackgroundSelectorProps {
  backgrounds: Background[];
  selectedBackgroundId: string;
  onSelect: (backgroundId: string) => void;
}

const BackgroundSelector: React.FC<BackgroundSelectorProps> = ({
  backgrounds,
  selectedBackgroundId,
  onSelect,
}) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Choose Background</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {backgrounds.map((background) => (
          <div
            key={background.id}
            className={`cursor-pointer rounded-lg overflow-hidden transition-all ${
              selectedBackgroundId === background.id
                ? 'ring-2 ring-blue-500 scale-105'
                : 'hover:shadow-md'
            }`}
            onClick={() => onSelect(background.id)}
          >
            <img
              src={background.imageUrl}
              alt={background.name}
              className="w-full aspect-video object-cover"
            />
            <div className="p-2 text-center">
              <p className="text-sm font-medium text-gray-700">{background.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BackgroundSelector;
