import React from 'react';
import { Avatar } from '../../types';

interface AvatarSelectorProps {
  avatars: Avatar[];
  selectedAvatarId: string;
  onSelect: (avatarId: string) => void;
}

const AvatarSelector: React.FC<AvatarSelectorProps> = ({
  avatars,
  selectedAvatarId,
  onSelect,
}) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Choose Avatar</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {avatars.map((avatar) => (
          <div
            key={avatar.id}
            className={`cursor-pointer rounded-lg overflow-hidden transition-all ${
              selectedAvatarId === avatar.id
                ? 'ring-2 ring-blue-500 scale-105'
                : 'hover:shadow-md'
            }`}
            onClick={() => onSelect(avatar.id)}
          >
            <img
              src={avatar.imageUrl}
              alt={avatar.name}
              className="w-full aspect-square object-cover"
            />
            <div className="p-2 text-center">
              <p className="text-sm font-medium text-gray-700">{avatar.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AvatarSelector;
