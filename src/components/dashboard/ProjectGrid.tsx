import React from 'react';
import ProjectCard from './ProjectCard';
import { VideoProject } from '../../types';

interface ProjectGridProps {
  projects: VideoProject[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onPlay: (id: string) => void;
}

const ProjectGrid: React.FC<ProjectGridProps> = ({ projects, onEdit, onDelete, onPlay }) => {
  if (projects.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-gray-900">No projects yet</h3>
        <p className="mt-1 text-sm text-gray-500">
          Create your first AI avatar video by clicking "New Video"
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onEdit={onEdit}
          onDelete={onDelete}
          onPlay={onPlay}
        />
      ))}
    </div>
  );
};

export default ProjectGrid;
