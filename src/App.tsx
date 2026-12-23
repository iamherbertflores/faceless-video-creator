import { useState } from 'react';
import DashboardPage from './pages/DashboardPage';
import EditorPage from './pages/EditorPage';

function App() {
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'editor'>('dashboard');
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);

  const navigateToDashboard = () => {
    setCurrentPage('dashboard');
    setEditingProjectId(null);
  };

  const navigateToEditor = (projectId?: string) => {
    setCurrentPage('editor');
    setEditingProjectId(projectId || null);
  };

  // This is a simple router for our demo
  // In a real app, you would use React Router or similar
  return (
    <div className="min-h-screen bg-gray-50">
      {currentPage === 'dashboard' ? (
        <DashboardPage onNewProject={() => navigateToEditor()} onEditProject={(id) => navigateToEditor(id)} />
      ) : (
        <EditorPage projectId={editingProjectId} onBack={navigateToDashboard} />
      )}
    </div>
  );
}

export default App;
