import React from 'react';
import { Play, Edit, Trash2 } from 'lucide-react';
import { VideoProject } from '../../types';

interface ProjectCardProps {
  project: VideoProject;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onPlay: (id: string) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onEdit, onDelete, onPlay }) => {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(date);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="relative h-40 bg-gray-200">
        {project.videoUrl ? (
          <img
            src={project.videoUrl}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-blue-100 text-blue-500">
            <span className="text-lg font-medium">No Preview</span>
          </div>
        )}
        <button
          onClick={() => onPlay(project.id)}
          className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 opacity-0 hover:opacity-100 transition-opacity"
        >
          <div className="bg-white rounded-full p-3">
            <Play size={24} className="text-blue-600" />
          </div>
        </button>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-medium text-gray-900 truncate">{project.title}</h3>
        <p className="text-sm text-gray-500 mt-1">
          Updated {formatDate(project.updatedAt)}
        </p>
        <p className="text-sm text-gray-700 mt-2 line-clamp-2">{project.script}</p>
        <div className="mt-4 flex justify-between">
          <button
            onClick={() => onEdit(project.id)}
            className="flex items-center text-sm text-gray-700 hover:text-blue-600"
          >
            <Edit size={16} className="mr-1" />
            Edit
          </button>
          <button
            onClick={() => onDelete(project.id)}
            className="flex items-center text-sm text-gray-700 hover:text-red-600"
          >
            <Trash2 size={16} className="mr-1" />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
