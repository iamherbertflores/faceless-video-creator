import React, { useState, useEffect } from 'react';
import MainLayout from '../components/layout/MainLayout';
import VideoEditor from '../components/editor/VideoEditor';
import { mockProjects } from '../data/mockData';
import { VideoProject } from '../types';

interface EditorPageProps {
  projectId: string | null;
  onBack: () => void;
}

const EditorPage: React.FC<EditorPageProps> = ({ projectId, onBack }) => {
  const [currentProject, setCurrentProject] = useState<VideoProject | undefined>(undefined);

  useEffect(() => {
    if (projectId) {
      const project = mockProjects.find(p => p.id === projectId);
      setCurrentProject(project);
    } else {
      setCurrentProject(undefined);
    }
  }, [projectId]);

  const handleSaveProject = (projectData: Partial<VideoProject>) => {
    console.log('Saving project:', projectData);
    // In a real app, this would save to a database
    
    if (currentProject) {
      // Update existing project
      setCurrentProject({
        ...currentProject,
        ...projectData,
        updatedAt: new Date(),
      });
    } else {
      // Create new project
      const newProject: VideoProject = {
        id: `project-${Date.now()}`,
        title: projectData.title || 'Untitled Video',
        createdAt: new Date(),
        updatedAt: new Date(),
        backgroundId: projectData.backgroundId || '',
        script: projectData.script || '',
        captions: projectData.captions || [],
        audioUrl: projectData.audioUrl,
        videoUrl: projectData.videoUrl,
      };
      setCurrentProject(newProject);
    }
  };

  return (
    <MainLayout>
      <VideoEditor
        project={currentProject}
        onSave={handleSaveProject}
        onBack={onBack}
      />
    </MainLayout>
  );
};

export default EditorPage;
