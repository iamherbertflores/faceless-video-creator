import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import ProjectGrid from './ProjectGrid';
import Button from '../ui/Button';
import { mockProjects } from '../../data/mockData';
import { VideoProject } from '../../types';

interface DashboardProps {
  onNewProject: () => void;
  onEditProject: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNewProject, onEditProject }) => {
  const [projects, setProjects] = useState<VideoProject[]>(mockProjects);

  const handleEdit = (id: string) => {
    onEditProject(id);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      setProjects(projects.filter(project => project.id !== id));
    }
  };

  const handlePlay = (id: string) => {
    console.log(`Playing project ${id}`);
    // Will open video player
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Videos</h1>
        <Button variant="primary" onClick={onNewProject}>
          <PlusCircle size={18} className="mr-2" />
          New Video
        </Button>
      </div>
      <ProjectGrid
        projects={projects}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onPlay={handlePlay}
      />
    </div>
  );
};

export default Dashboard;
