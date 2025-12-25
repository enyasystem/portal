
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { GraduationCap, Bell, Zap, ChevronRight, CreditCard, GraduationCap as ResultsIcon, FileText } from 'lucide-react';
import { PortalView, MOCK_STUDENT } from './MockData';
import { 
  DashboardPortal, FeesPortal, ResultsPortal, 
  AssignmentsPortal, MessagesPortal, CalendarPortal, 
  SettingsPortal, NotificationsPortal 
} from './Portals';
import { DashboardLayout } from './DashboardLayout';
import { Button, Card } from './UI';

const Navbar = ({ onViewChange, isAuth }: any) => (
  <nav className="fixed top-0 left-0 right-0 z-[60] bg-white/80 backdrop-blur-2xl py-6 border-b border-slate-100 transition-all">
    <div className="max-w-7xl mx-auto px-10 flex items-center justify-between">
      <div className="flex items-center gap-4 cursor-pointer group" onClick={() => onViewChange('landing')}>
        <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl group-hover:rotate-12 transition-transform">
          <GraduationCap className="text-white" size={28} />
        </div>
        <span className="text-3xl font-black tracking-tighter text-slate-900">LUMINA</span>
      </div>
      
      {!isAuth ? (
        <div className="hidden md:flex items-center gap-12">
          <a href="#" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-blue-600 transition-colors">Curriculum</a>
          <a href="#" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-blue-600 transition-colors">Faculty</a>
          <Button onClick={() => onViewChange('dashboard')} className="px-10">Access Portal</Button>
        </div>
      ) : (
        <div className="flex items-center gap-8">
          <button className="relative p-2 text-slate-400 hover:text-blue-600 transition-colors" onClick={() => onViewChange('notifications')}>
            <Bell size={24} />
            <span className="absolute top-2 right-2 w-3 h-3 bg-rose-500 rounded-full border-4 border-white"></span>
          </button>
          <div className="flex items-center gap-4 group cursor-pointer" onClick={() => onViewChange('settings')}>
            <div className="text-right hidden sm:block">
              <p className="text-sm font-black text-slate-900 leading-none">A. Pierce</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Verified Parent</p>
            </div>
            <div className="w-12 h-12 rounded-2xl border-2 border-white shadow-lg overflow-hidden ring-1 ring-slate-100 group-hover:ring-blue-600 transition-all">
              <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100" alt="Profile" />
            </div>
          </div>
        </div>
      )}
    </div>
  </nav>
);

const App = () => {
  const [view, setView] = useState<PortalView>('landing');
  const [isAuth, setIsAuth] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogin = (targetView: PortalView = 'dashboard') => {
    setIsAuth(true);
    setView(targetView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setIsAuth(false);
    setView('landing');
  };

  const renderContent = () => {
    switch (view) {
      case 'dashboard': return <DashboardPortal student={MOCK_STUDENT} />;
      case 'fees': return <FeesPortal student={MOCK_STUDENT} />;
      case 'results': return <ResultsPortal student={MOCK_STUDENT} />;
      case 'assignments': return <AssignmentsPortal student={MOCK_STUDENT} />;
      case 'messages': return <MessagesPortal />;
      case 'calendar': return <CalendarPortal />;
      case 'settings': return <SettingsPortal />;
      case 'notifications': return <NotificationsPortal />;
      case 'landing':
        return (
          <div className="pt-40 space-y-32">
            <div className="text-center space-y-12 animate-in fade-in zoom-in duration-1000">
              <div className="inline-flex items-center gap-3 px-6 py-2 bg-slate-900 text-white rounded-full text-[10px] font-black uppercase tracking-[0.3em]">
                 <Zap size={14} className="text-yellow-400 fill-yellow-400" /> Admission Open 2024/25
              </div>
              <h1 className="text-[10rem] font-black text-slate-900 leading-none tracking-tighter">
                BEYOND <br/><span className="text-blue-600 italic">LIMITS.</span>
              </h1>
              <p className="max-w-xl mx-auto text-2xl text-slate-400 font-medium">
                The premier operating system for the world's most ambitious academic institutions.
              </p>
              <div className="flex justify-center gap-8">
                <Button onClick={() => handleLogin('dashboard')} className="px-16 py-8 text-2xl rounded-[2.5rem]">Launch Console</Button>
                <Button variant="secondary" className="px-16 py-8 text-2xl rounded-[2.5rem]">The Academy</Button>
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-10 pb-40 grid md:grid-cols-3 gap-8">
              {[
                { id: 'results', title: 'Results', sub: 'Records', icon: ResultsIcon, color: 'text-blue-600' },
                { id: 'fees', title: 'Payments', sub: 'Financials', icon: CreditCard, color: 'text-emerald-600' },
                { id: 'assignments', title: 'Tasks', sub: 'Workload', icon: FileText, color: 'text-amber-600' }
              ].map(item => (
                <div key={item.id} onClick={() => handleLogin(item.id as PortalView)} className="cursor-pointer group">
                  <Card title={item.title} subtitle={item.sub} icon={item.icon}>
                    <p className="text-sm text-slate-500 font-medium mt-4">Securely access and manage student {item.title.toLowerCase()} data instantly.</p>
                    <div className={`mt-8 flex items-center gap-2 font-black text-[10px] uppercase tracking-widest ${item.color}`}>
                      Enter Portal <ChevronRight size={14} />
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-blue-600 selection:text-white">
      <Navbar onViewChange={setView} isAuth={isAuth} />
      
      {isAuth ? (
        <DashboardLayout 
          currentView={view} 
          setView={setView} 
          onLogout={handleLogout}
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        >
          {renderContent()}
        </DashboardLayout>
      ) : (
        <main className="px-10">
          {renderContent()}
        </main>
      )}
    </div>
  );
};

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}
