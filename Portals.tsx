
import React, { useState, useRef, useEffect } from 'react';
import { 
  CheckCircle2, TrendingUp, ShieldCheck, FileText, 
  Award, BookOpen, Clock, Download, ChevronRight,
  BrainCircuit, CreditCard, Mail, Wallet, AlertCircle,
  Send, Calendar as CalendarIcon, User, Bell, Lock,
  Search, Filter, CheckCircle, X, Paperclip, MoreHorizontal,
  Circle
} from 'lucide-react';
import { Button, Card, Badge } from './UI';
import { StudentData, MOCK_MESSAGES, Message } from './MockData';
import { GoogleGenAI } from "@google/genai";

// --- DASHBOARD PORTAL ---
export const DashboardPortal = ({ student }: { student: StudentData }) => (
  <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
      <div className="space-y-4">
        <div className="flex gap-2">
          <Badge variant="success">Semester Active</Badge>
          <Badge variant="info">Top 1% Rank</Badge>
        </div>
        <h2 className="text-6xl font-black text-slate-900 tracking-tighter">Academic Console</h2>
        <p className="text-xl text-slate-500 font-medium">Monitoring protocol for {student.name}</p>
      </div>
      <div className="flex gap-4">
        <Button variant="secondary">Intelligence Report</Button>
        <Button>Dossier PDF</Button>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {[
        { label: 'Attendance', val: student.attendance, icon: CheckCircle2, sub: '+1.5% Trend' },
        { label: 'Finances', val: `$${student.fees.pending}`, icon: ShieldCheck, sub: 'Due in 14d', warning: true },
        { label: 'Performance', val: '3.85', icon: TrendingUp, sub: 'Tier A+ Grade' },
        { label: 'Tasks', val: '04', icon: FileText, sub: 'Due Tomorrow' },
      ].map((stat, i) => (
        <Card key={i} title={stat.val} subtitle={stat.label} icon={stat.icon}>
          <p className={`text-xs font-bold mt-4 ${stat.warning ? 'text-rose-600' : 'text-slate-400'}`}>
            {stat.sub}
          </p>
        </Card>
      ))}
    </div>

    <div className="grid lg:grid-cols-3 gap-12">
      <div className="lg:col-span-2">
        <Card title="Grades Matrix" icon={Award}>
          <div className="space-y-8">
            {student.recentGrades.map((g, idx) => (
              <div key={idx} className="group">
                <div className="flex justify-between items-end mb-3">
                  <span className="text-xl font-black text-slate-800 tracking-tight">{g.subject}</span>
                  <span className="text-lg font-black text-blue-600">{g.score}%</span>
                </div>
                <div className="w-full h-4 bg-slate-50 rounded-full overflow-hidden border border-slate-100 shadow-inner">
                  <div 
                    className={`h-full transition-all duration-1000 ${g.score >= 90 ? 'bg-emerald-500' : 'bg-blue-600'}`} 
                    style={{ width: `${g.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div className="space-y-12">
        <AIAdvisor student={student} />
        <Card title="Security" icon={ShieldCheck} className="bg-slate-900 text-white border-none shadow-2xl">
          <div className="space-y-6">
            <div className="p-4 bg-white/5 rounded-3xl border border-white/10">
              <p className="text-sm font-bold">New login from Chrome/macOS</p>
              <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mt-1">10:45 AM Today</p>
            </div>
            <div className="p-4 bg-white/5 rounded-3xl border border-white/10">
              <p className="text-sm font-bold">Grade report locked</p>
              <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mt-1">Yesterday</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  </div>
);

// --- AI ADVISOR COMPONENT ---
const AIAdvisor = ({ student }: { student: StudentData }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const getInsight = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Analyze: ${student.recentGrades.map(g => `${g.subject}:${g.score}`).join(',')}. Provide 2 sentences of professional academic coaching for the parent.`;
      const res = await ai.models.generateContent({ 
        model: 'gemini-3-flash-preview', 
        contents: prompt 
      });
      setInsight(res.text || "Insight ready.");
    } catch (e) {
      setInsight("Local analysis: Student is excelling in Sciences. Focus on Humanities consistency.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card 
      title="Advisor" subtitle="AI Performance Pulse" 
      icon={BrainCircuit}
      className="bg-indigo-900 border-none text-white relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl"></div>
      <div className="relative z-10 space-y-6">
        {insight ? (
          <p className="text-sm font-medium leading-relaxed italic text-blue-100 bg-white/5 p-4 rounded-2xl border border-white/10">
            "{insight}"
          </p>
        ) : (
          <p className="text-blue-200/60 text-xs font-bold uppercase tracking-widest">Awaiting neural synthesis...</p>
        )}
        <Button onClick={getInsight} disabled={loading} className="w-full bg-white text-indigo-900 border-none py-4">
          {loading ? 'Processing...' : 'Generate Insight'}
        </Button>
      </div>
    </Card>
  );
};

// --- FEES PORTAL ---
export const FeesPortal = ({ student }: { student: StudentData }) => {
  const [paid, setPaid] = useState(student.fees.paid);
  const [pending, setPending] = useState(student.fees.pending);
  const [history, setHistory] = useState(student.fees.history);
  const [processing, setProcessing] = useState(false);

  const handlePayment = () => {
    if (pending <= 0) return;
    setProcessing(true);
    setTimeout(() => {
      const amountToPay = Math.min(pending, 1000);
      setPaid(prev => prev + amountToPay);
      setPending(prev => prev - amountToPay);
      setHistory([{
        id: `INV-00${history.length + 1}`,
        date: new Date().toLocaleDateString(),
        amount: amountToPay,
        status: 'Paid',
        method: 'Digital Transfer'
      }, ...history]);
      setProcessing(false);
    }, 1500);
  };

  const paymentProgress = Math.round((paid / student.fees.total) * 100);

  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-5xl font-black text-slate-900 tracking-tighter">Financial Passport</h2>
          <p className="text-xl text-slate-500 font-medium mt-2">Verified Ledger • Session 2024/25</p>
        </div>
        <Button variant="secondary" className="gap-2"><Download size={16} /> Export Statement</Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 bg-slate-900 text-white border-none shadow-2xl relative overflow-hidden">
          <div className="relative z-10 space-y-10">
            <div className="flex justify-between items-start">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Secured Node</h4>
              <Badge variant="success">Active</Badge>
            </div>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-2">Paid</h4>
                <p className="text-5xl font-black text-emerald-400">${paid.toLocaleString()}</p>
              </div>
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-2">Balance</h4>
                <p className="text-5xl font-black text-rose-400">${pending.toLocaleString()}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-end"><p className="text-xs font-black uppercase tracking-widest text-white/60">Session Progress</p><p className="text-2xl font-black">{paymentProgress}%</p></div>
              <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden p-1"><div className="h-full bg-blue-500 rounded-full transition-all duration-1000" style={{ width: `${paymentProgress}%` }} /></div>
            </div>
          </div>
        </Card>
        <Card title="Quick Pay" icon={CreditCard}>
          <div className="space-y-6">
            <p className="text-sm text-slate-500">Fast settlement via verified gateway.</p>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
               <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Suggested Payment</p>
               <p className="text-2xl font-black text-slate-900">$1,000.00</p>
            </div>
            <Button onClick={handlePayment} disabled={processing || pending <= 0} className="w-full py-5">
              {processing ? 'Processing...' : 'Pay Installment'}
            </Button>
          </div>
        </Card>
      </div>
      <Card title="Activity" icon={Clock}>
        <div className="space-y-4">
          {history.map((h, i) => (
            <div key={i} className="flex justify-between items-center p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:bg-white hover:shadow-lg transition-all">
              <div><p className="font-black text-slate-900 tracking-tight text-lg">{h.id}</p><p className="text-[10px] font-black text-slate-400 uppercase mt-1">{h.date} • {h.method}</p></div>
              <p className="text-2xl font-black text-emerald-600">+${h.amount.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

// --- ASSIGNMENTS PORTAL ---
export const AssignmentsPortal = ({ student }: { student: StudentData }) => {
  const [tasks, setTasks] = useState(student.assignments);

  const handleSubmit = (index: number) => {
    const newTasks = [...tasks];
    if (newTasks[index].status === 'Pending') {
      newTasks[index].status = 'Submitted';
      setTasks(newTasks);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in duration-700">
      <div className="flex justify-between items-end">
        <div><h2 className="text-5xl font-black text-slate-900 tracking-tighter">Workload Console</h2><p className="text-xl text-slate-500 font-medium mt-2">Continuous Assessment Tracking</p></div>
        <div className="flex gap-4"><Button variant="ghost"><Filter size={18}/> Filter</Button><Button variant="secondary"><Search size={18}/> Search</Button></div>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tasks.map((a, i) => (
          <Card key={i} className="relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4"><Badge variant={a.status === 'Graded' ? 'success' : a.status === 'Submitted' ? 'info' : 'warning'}>{a.status}</Badge></div>
            <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-4">{a.subject}</p>
            <h4 className="text-2xl font-black text-slate-900 tracking-tight leading-tight mb-8">{a.title}</h4>
            <div className="mt-auto flex justify-between items-center pt-6 border-t border-slate-50">
              <div className="flex items-center gap-2 text-slate-400"><Clock size={14}/><span className="text-[10px] font-black uppercase tracking-widest">Due {a.dueDate}</span></div>
              {a.status === 'Pending' ? (
                <button onClick={() => handleSubmit(i)} className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline">Submit Now</button>
              ) : a.grade ? (
                <span className="font-black text-emerald-600">{a.grade}%</span>
              ) : null}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// --- NOTIFICATIONS PORTAL ---
export const NotificationsPortal = () => {
  const [notifs, setNotifs] = useState([
    { id: 1, title: 'New Grade Posted', body: 'Physics Lab Report has been graded.', time: '2m ago', icon: Award, color: 'text-blue-600' },
    { id: 2, title: 'Payment Confirmed', body: 'Payment of $4,500 processed successfully.', time: '1h ago', icon: ShieldCheck, color: 'text-emerald-600' },
    { id: 3, title: 'Upcoming Deadline', body: 'Calculus Worksheet due tomorrow at 11:59PM.', time: '3h ago', icon: AlertCircle, color: 'text-amber-600' },
  ]);

  const clear = (id: number) => setNotifs(prev => prev.filter(n => n.id !== id));

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-700">
      <div className="flex justify-between items-end">
        <h2 className="text-5xl font-black text-slate-900 tracking-tighter">Alerts Hub</h2>
        <Button variant="ghost" onClick={() => setNotifs([])}>Dismiss All</Button>
      </div>
      <div className="space-y-4">
        {notifs.length > 0 ? notifs.map(n => (
          <div key={n.id} className="group p-8 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center justify-between hover:shadow-xl transition-all">
            <div className="flex items-center gap-6">
              <div className={`p-4 bg-slate-50 rounded-2xl ${n.color}`}><n.icon size={24}/></div>
              <div><h4 className="text-xl font-black text-slate-900 tracking-tight">{n.title}</h4><p className="text-sm text-slate-500 font-medium">{n.body}</p></div>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">{n.time}</p>
              <button onClick={() => clear(n.id)} className="text-slate-300 hover:text-rose-500"><X size={18}/></button>
            </div>
          </div>
        )) : (
          <div className="text-center py-40 bg-slate-100/50 rounded-[3rem] border-2 border-dashed border-slate-200">
            <Bell size={48} className="mx-auto text-slate-300 mb-4 opacity-50" />
            <p className="text-xl font-black text-slate-300 uppercase tracking-widest">Neutral Status • No Alerts</p>
          </div>
        )}
      </div>
    </div>
  );
};

// --- RESULTS PORTAL ---
export const ResultsPortal = ({ student }: { student: StudentData }) => (
  <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-700">
    <h2 className="text-5xl font-black text-slate-900 tracking-tighter">Academic Records</h2>
    <div className="grid gap-8">
      {student.recentGrades.map((g, i) => (
        <Card key={i} title={g.subject} subtitle={`Recorded on ${g.date}`} icon={Award}>
          <div className="flex justify-between items-center mt-4">
            <p className="text-4xl font-black text-blue-600">{g.score}%</p>
            <Badge variant={g.score >= 80 ? 'success' : 'info'}>
              {g.score >= 90 ? 'Distinction' : g.score >= 80 ? 'Merit' : 'Pass'}
            </Badge>
          </div>
        </Card>
      ))}
    </div>
  </div>
);

// --- MESSAGES PORTAL (REFACTORED MODERN UI) ---
export const MessagesPortal = () => {
  const [messages, setMessages] = useState<Message[]>(MOCK_MESSAGES);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom with smooth behavior
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages]);

  const send = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim()) return;
    const newMessage: Message = {
      id: Date.now().toString(),
      sender: 'Me',
      role: 'Parent',
      content: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };
    setMessages(prev => [...prev, newMessage]);
    setInput('');
  };

  return (
    <div className="max-w-4xl mx-auto h-[75vh] flex flex-col animate-in fade-in duration-700">
      {/* Header Container */}
      <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-5xl font-black text-slate-900 tracking-tighter">Direct Wire</h2>
          <p className="text-xl text-slate-500 font-medium mt-2">End-to-End Encrypted Faculty Channel</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" className="px-5"><Search size={16}/></Button>
          <Button variant="secondary" className="px-5"><MoreHorizontal size={16}/></Button>
        </div>
      </div>

      {/* Main Chat Shell */}
      <div className="flex-1 flex flex-col bg-white rounded-[3rem] border border-slate-100 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] overflow-hidden">
        
        {/* Chat Contact Bar */}
        <div className="px-10 py-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-200">
                JM
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-4 border-white"></div>
            </div>
            <div>
              <p className="text-xl font-black text-slate-900 tracking-tight leading-none">Mr. John Miller</p>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="success">Online</Badge>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Physics Faculty</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
             <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Secure Link Active</p>
          </div>
        </div>

        {/* Messages History */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-10 space-y-8 bg-[radial-gradient(#f1f5f9_1px,transparent_1px)] [background-size:24px_24px] scroll-smooth custom-scrollbar"
        >
          <div className="text-center mb-10">
            <span className="inline-block px-4 py-1.5 bg-slate-100/80 backdrop-blur rounded-full text-[10px] font-black text-slate-400 uppercase tracking-widest border border-slate-200">
              Today, {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
            </span>
          </div>

          {messages.map((m, idx) => {
            const isLast = idx === messages.length - 1;
            return (
              <div 
                key={m.id} 
                className={`flex w-full group ${m.isMe ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex flex-col ${m.isMe ? 'items-end' : 'items-start'} max-w-[80%]`}>
                  <div className={`
                    relative p-6 px-8 rounded-[2.5rem] shadow-sm text-sm font-medium leading-relaxed transition-all duration-300 hover:shadow-xl
                    ${m.isMe 
                      ? 'bg-blue-600 text-white rounded-br-none shadow-blue-200' 
                      : 'bg-white text-slate-800 rounded-bl-none border border-slate-100'
                    }
                  `}>
                    {m.content}
                  </div>
                  <div className="flex items-center gap-2 mt-3 px-2">
                    {m.isMe && <CheckCircle size={10} className="text-blue-500" />}
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest opacity-60">
                      {m.time}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Input Strategy */}
        <div className="p-8 px-10 bg-white border-t border-slate-50">
          <form onSubmit={send} className="flex items-center gap-5 bg-slate-50 p-2 pl-8 rounded-full border border-slate-100 shadow-inner focus-within:ring-4 focus-within:ring-blue-600/5 transition-all">
            <button type="button" className="text-slate-400 hover:text-blue-600 transition-colors p-2"><Paperclip size={20} /></button>
            <input 
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Draft your message to faculty..."
              className="flex-1 bg-transparent py-4 text-sm font-medium focus:outline-none placeholder:text-slate-400"
            />
            <Button 
              onClick={send} 
              className="h-14 w-14 rounded-full p-0 flex items-center justify-center shrink-0 shadow-lg"
            >
              <Send size={20} className="ml-1" />
            </Button>
          </form>
          <p className="mt-4 text-center text-[9px] font-black text-slate-300 uppercase tracking-[0.3em]">
            Protocols: Standard SSL • 4096-bit AES • Peer-to-Peer
          </p>
        </div>
      </div>
    </div>
  );
};

// --- CALENDAR PORTAL ---
export const CalendarPortal = () => (
  <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in duration-700">
    <h2 className="text-5xl font-black text-slate-900 tracking-tighter">Timeline</h2>
    <Card icon={CalendarIcon} title="May 2024">
      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: 31 }).map((_, i) => (
          <div key={i} className={`aspect-square rounded-2xl flex flex-col items-center justify-center border border-slate-50 transition-all hover:bg-slate-50 cursor-pointer ${i + 1 === 15 ? 'bg-blue-600 text-white border-none shadow-lg' : 'bg-white text-slate-400'}`}>
            <span className="text-xs font-black">{i + 1}</span>
            {i + 1 === 20 && <div className="w-1.5 h-1.5 bg-rose-500 rounded-full mt-1"></div>}
            {i + 1 === 18 && <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1"></div>}
          </div>
        ))}
      </div>
      <div className="mt-12 space-y-4">
        <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
           <div className="w-3 h-3 bg-rose-500 rounded-full"></div>
           <p className="text-xs font-black text-slate-600 uppercase tracking-widest">Calculus Submission Deadline (May 20)</p>
        </div>
        <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
           <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
           <p className="text-xs font-black text-slate-600 uppercase tracking-widest">Physics Lab Review (May 18)</p>
        </div>
      </div>
    </Card>
  </div>
);

// --- SETTINGS PORTAL ---
export const SettingsPortal = () => (
  <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-700">
    <h2 className="text-5xl font-black text-slate-900 tracking-tighter">Control Center</h2>
    <div className="grid gap-8">
      <Card title="Account Security" icon={Lock}>
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div><p className="font-black text-slate-800 uppercase tracking-widest text-[10px]">Two-Factor Authentication</p><p className="text-sm text-slate-500">Currently enabled via SMS</p></div>
            <Button variant="secondary">Update</Button>
          </div>
          <div className="flex justify-between items-center pt-6 border-t border-slate-50">
            <div><p className="font-black text-slate-800 uppercase tracking-widest text-[10px]">Notification Preferences</p><p className="text-sm text-slate-500">Managing 3 active alerts</p></div>
            <Button variant="secondary">Manage</Button>
          </div>
        </div>
      </Card>
      <Card title="Verified Profile" icon={User}>
        <div className="flex items-center gap-8">
          <div className="w-24 h-24 rounded-3xl overflow-hidden shadow-xl border-4 border-white">
            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200" alt="Profile" />
          </div>
          <div>
            <h4 className="text-2xl font-black text-slate-900 tracking-tight">Alexander Pierce</h4>
            <p className="text-sm text-slate-500 font-medium">Primary Parent / Guardian Account</p>
            <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mt-2">ID: PRNT-2024-99</p>
          </div>
        </div>
      </Card>
    </div>
  </div>
);
