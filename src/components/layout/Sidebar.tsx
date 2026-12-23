import React from 'react';
import { PlusCircle, Video, Mic, FileText, History } from 'lucide-react';
import Button from '../ui/Button';

interface SidebarProps {
  isOpen: boolean;
  onNewProject: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onNewProject }) => {
  const navItems = [
    { icon: <Video size={20} />, label: 'My Videos', active: true },
    { icon: <Mic size={20} />, label: 'Voice Library' },
    { icon: <FileText size={20} />, label: 'Scripts' },
    { icon: <History size={20} />, label: 'Recent' },
  ];

  return (
    <div
      className={`fixed inset-y-0 left-0 z-10 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:w-64 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="h-16 flex items-center justify-center border-b border-gray-200">
        <Button
          variant="primary"
          className="w-48 flex items-center justify-center"
          onClick={onNewProject}
        >
          <PlusCircle size={18} className="mr-2" />
          <span>New Video</span>
        </Button>
      </div>
      <nav className="mt-5 px-2">
        <div className="space-y-1">
          {navItems.map((item, index) => (
            <a
              key={index}
              href="#"
              className={`group flex items-center px-2 py-2 text-base font-medium rounded-md ${
                item.active
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <span className="mr-3">{item.icon}</span>
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;
