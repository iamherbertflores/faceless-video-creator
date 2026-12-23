import React from 'react';
import MainLayout from '../components/layout/MainLayout';
import Dashboard from '../components/dashboard/Dashboard';

interface DashboardPageProps {
  onNewProject: () => void;
  onEditProject: (id: string) => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ onNewProject, onEditProject }) => {
  return (
    <MainLayout>
      <Dashboard onNewProject={onNewProject} onEditProject={onEditProject} />
    </MainLayout>
  );
};

export default DashboardPage;
