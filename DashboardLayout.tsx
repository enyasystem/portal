
import React from 'react';
import { 
  LayoutDashboard, CreditCard, GraduationCap, 
  Bell, LogOut, FileText, MessageSquare, 
  Settings, Calendar as CalendarIcon, Menu, X
} from 'lucide-react';
import { PortalView } from './MockData';
import { Button } from './UI';

interface LayoutProps {
  currentView: PortalView;
  setView: (v: PortalView) => void;
  onLogout: () => void;
  children: React.ReactNode;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (o: boolean) => void;
}

export const DashboardLayout = ({ 
  currentView, setView, onLogout, children, 
  isSidebarOpen, setIsSidebarOpen 
}: LayoutProps) => {
  const menu = [
    { id: 'dashboard', label: 'Console', icon: LayoutDashboard },
    { id: 'assignments', label: 'Workload', icon: FileText },
    { id: 'messages', label: 'Direct Wire', icon: MessageSquare },
    { id: 'fees', label: 'Financials', icon: CreditCard },
    { id: 'results', label: 'Records', icon: GraduationCap },
    { id: 'calendar', label: 'Timeline', icon: CalendarIcon },
    { id: 'notifications', label: 'Alerts', icon: Bell },
    { id: 'settings', label: 'Control', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Desktop Sidebar */}
      <aside className="w-80 bg-white/40 backdrop-blur-2xl border-r border-slate-100 h-screen fixed left-0 top-0 pt-36 pb-12 flex flex-col hidden lg:flex z-50">
        <div className="px-8 space-y-3 flex-1 overflow-y-auto custom-scrollbar">
          {menu.map(item => (
            <button
              key={item.id}
              onClick={() => setView(item.id as PortalView)}
              className={`w-full flex items-center gap-5 px-6 py-5 rounded-3xl font-black text-xs uppercase tracking-[0.15em] transition-all group ${
                currentView === item.id 
                  ? 'bg-blue-600 text-white shadow-2xl shadow-blue-200' 
                  : 'text-slate-400 hover:bg-white hover:text-slate-900 hover:shadow-xl'
              }`}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </div>
        <div className="px-8 mt-8 pt-8 border-t border-slate-50">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-5 px-6 py-5 rounded-3xl font-black text-xs uppercase tracking-[0.15em] text-rose-500 hover:bg-rose-50 transition-all"
          >
            <LogOut size={20} /> Terminate Session
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 lg:ml-80">
        <div className="p-8 lg:p-20 pt-40 max-w-7xl mx-auto min-h-screen">
          {children}
        </div>
      </main>

      {/* Mobile Menu Button */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="lg:hidden fixed bottom-12 right-12 w-20 h-20 bg-blue-600 text-white rounded-[2rem] shadow-2xl flex items-center justify-center z-[110] border-8 border-white active:scale-90 transition-transform"
      >
        {isSidebarOpen ? <X size={32}/> : <Menu size={32}/>}
      </button>

      {/* Mobile Overlay Navigation */}
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-2xl z-[100] lg:hidden animate-in fade-in duration-300" onClick={() => setIsSidebarOpen(false)}>
           <div className="absolute left-0 top-0 h-full w-[85%] bg-white p-10 pt-32 space-y-4 animate-in slide-in-from-left duration-500 shadow-2xl" onClick={e => e.stopPropagation()}>
             <div className="flex items-center gap-4 mb-12">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                  <GraduationCap className="text-white" size={24} />
                </div>
                <span className="text-2xl font-black tracking-tighter text-slate-900">LUMINA OS</span>
             </div>
             <div className="space-y-2 overflow-y-auto h-[60vh] pr-2">
               {menu.map(item => (
                 <button 
                  key={item.id}
                  onClick={() => { setView(item.id as PortalView); setIsSidebarOpen(false); }}
                  className={`w-full p-6 rounded-3xl text-left flex items-center gap-4 font-black text-xs uppercase tracking-[0.2em] transition-all ${currentView === item.id ? 'bg-blue-600 text-white shadow-xl shadow-blue-200' : 'text-slate-400 hover:bg-slate-50'}`}
                 >
                   <item.icon size={18} />
                   {item.label}
                 </button>
               ))}
             </div>
             <Button onClick={onLogout} variant="danger" className="w-full mt-auto py-6 rounded-3xl">Log Out</Button>
           </div>
        </div>
      )}
    </div>
  );
};
