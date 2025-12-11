import React, { useState } from 'react';
import { LayoutDashboard, MessageSquareText, Menu, Stethoscope, Settings } from 'lucide-react';
import Dashboard from './components/Dashboard';
import ChatInterface from './components/ChatInterface';
import { AGENTS } from './constants';
import { AgentRole } from './types';

function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'chat'>('chat');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Helper to render active agents list in sidebar
  const AgentListItem = ({ role }: { role: AgentRole }) => {
    const config = AGENTS[role];
    if (role === AgentRole.USER) return null;
    
    return (
      <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-slate-800 transition-colors group cursor-default">
         <div className={`w-2 h-2 rounded-full ${config.color.replace('bg-', 'bg-')}`}></div>
         <div className="flex-1">
             <div className="text-sm font-medium text-slate-300 group-hover:text-white">{config.name}</div>
             <div className="text-[10px] text-slate-500 truncate w-32">{config.description}</div>
         </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg">
             <Stethoscope className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">MediAgent<span className="text-blue-500">.AI</span></h1>
            <p className="text-[10px] text-slate-400">Integrated Hospital System</p>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          <button 
            onClick={() => { setActiveTab('dashboard'); setSidebarOpen(false); }}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'dashboard' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <LayoutDashboard size={20} />
            <span className="font-medium">Dashboard Eksekutif</span>
          </button>
          
          <button 
             onClick={() => { setActiveTab('chat'); setSidebarOpen(false); }}
             className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'chat' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <MessageSquareText size={20} />
            <span className="font-medium">Multi-Agent Chat</span>
          </button>
        </nav>

        <div className="px-6 pt-6 pb-2">
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Agen Aktif</h3>
          <div className="space-y-1">
             <AgentListItem role={AgentRole.COORDINATOR} />
             <AgentListItem role={AgentRole.PATIENT_MGMT} />
             <AgentListItem role={AgentRole.MEDICAL_RECORD} />
             <AgentListItem role={AgentRole.STAFF_MGMT} />
             <AgentListItem role={AgentRole.BILLING} />
          </div>
        </div>

        <div className="absolute bottom-0 w-full p-4 border-t border-slate-800">
           <button className="flex items-center space-x-3 text-slate-400 hover:text-white transition-colors w-full px-2 py-2">
              <Settings size={18} />
              <span className="text-sm">Konfigurasi Sistem</span>
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative w-full">
        {/* Mobile Header */}
        <header className="lg:hidden h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 z-40">
           <div className="flex items-center gap-3">
             <div className="bg-blue-600 p-1.5 rounded-lg">
                <Stethoscope className="w-4 h-4 text-white" />
             </div>
             <span className="font-bold text-slate-800">MediAgent.AI</span>
           </div>
           <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg">
              <Menu size={24} />
           </button>
        </header>

        {/* Content View */}
        <div className="flex-1 relative overflow-hidden">
          {activeTab === 'dashboard' ? <Dashboard /> : <ChatInterface />}
        </div>
        
        {/* Overlay for mobile sidebar */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </main>
    </div>
  );
}

export default App;