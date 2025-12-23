import React from 'react';
import { 
  LayoutDashboard, 
  HardHat, 
  Map, 
  BarChart3, 
  Settings, 
  Menu, 
  X, 
  Bot,
  Bell,
  Box,
  CheckSquare,
  MessageSquare
} from 'lucide-react';
import { UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentRole: UserRole;
  setRole: (role: UserRole) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentRole, setRole, activeTab, setActiveTab }) => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'projects', label: 'Project Planner', icon: Map },
    { id: 'tasks', label: 'Task Board', icon: CheckSquare },
    { id: 'models', label: '3D Viewer (BIM)', icon: Box },
    { id: 'collaboration', label: 'Collaboration', icon: MessageSquare },
    { id: 'marketplace', label: 'Contractor Market', icon: HardHat },
    { id: 'analytics', label: 'Analytics & Insights', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-800 font-sans">
      {/* Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:relative lg:translate-x-0 lg:shadow-xl`}
      >
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-blue-600 rounded-lg">
               <Bot size={24} className="text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">Geo 3D Hub</span>
          </div>
          <button onClick={toggleSidebar} className="lg:hidden text-slate-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                  isActive 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon size={18} />
                <span className="font-medium text-sm">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-full p-6 border-t border-slate-800">
           <div className="bg-slate-800 rounded-lg p-4">
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-2">Simulate Role</p>
              <select 
                value={currentRole}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="w-full bg-slate-900 text-slate-200 text-sm rounded px-3 py-2 border border-slate-700 focus:outline-none focus:border-blue-500"
              >
                {Object.values(UserRole).map((role) => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-6 lg:px-8 shadow-sm">
          <button onClick={toggleSidebar} className="lg:hidden text-slate-500 hover:text-slate-800">
            <Menu size={24} />
          </button>
          
          <div className="flex-1 px-4 lg:px-0">
             <h2 className="text-lg font-semibold text-slate-700">
                {menuItems.find(i => i.id === activeTab)?.label}
             </h2>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-blue-600 relative transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
               <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-sm">
                  {currentRole.charAt(0)}
               </div>
               <div className="hidden md:block">
                  <p className="text-sm font-medium text-slate-700">{currentRole} User</p>
                  <p className="text-xs text-slate-400">geo3d.user@example.com</p>
               </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-4 lg:p-8 bg-slate-50">
           <div className="max-w-7xl mx-auto h-full">
              {children}
           </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
