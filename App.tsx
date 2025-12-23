import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import ProjectPlanner from './components/ProjectPlanner';
import ContractorMatch from './components/ContractorMatch';
import AnalyticsView from './components/AnalyticsView';
import TaskBoard from './components/TaskBoard';
import ModelViewer from './components/ModelViewer';
import Collaboration from './components/Collaboration';
import { UserRole } from './types';

const App: React.FC = () => {
  const [currentRole, setCurrentRole] = useState<UserRole>(UserRole.CLIENT);
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard role={currentRole} />;
      case 'projects':
        return <ProjectPlanner />;
      case 'marketplace':
        return <ContractorMatch />;
      case 'analytics':
        return <AnalyticsView />;
      case 'tasks':
        return <TaskBoard role={currentRole} />;
      case 'models':
        return <ModelViewer role={currentRole} />;
      case 'collaboration':
        return <Collaboration role={currentRole} />;
      case 'settings':
        return (
          <div className="flex flex-col items-center justify-center h-96 text-slate-400">
             <p className="text-xl font-medium">Settings Panel</p>
             <p className="text-sm mt-2">Configure profile, notifications, and API keys.</p>
          </div>
        );
      default:
        return <Dashboard role={currentRole} />;
    }
  };

  return (
    <Layout 
      currentRole={currentRole} 
      setRole={setCurrentRole}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
