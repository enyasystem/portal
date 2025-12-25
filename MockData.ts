
export type PortalView = 'landing' | 'dashboard' | 'fees' | 'results' | 'notifications' | 'messages' | 'calendar' | 'settings' | 'assignments';

export interface StudentData {
  name: string;
  id: string;
  grade: string;
  attendance: string;
  recentGrades: { subject: string; score: number; date: string }[];
  fees: { total: number; paid: number; pending: number; history: any[] };
  assignments: { title: string; subject: string; dueDate: string; status: 'Submitted' | 'Pending' | 'Graded'; grade?: number }[];
}

export interface Message {
  id: string;
  sender: string;
  role: string;
  content: string;
  time: string;
  isMe: boolean;
}

export const MOCK_STUDENT: StudentData = {
  name: "Alexander Pierce",
  id: "STU-2024-001",
  grade: "Grade 10 - Science Stream",
  attendance: "94%",
  recentGrades: [
    { subject: "Mathematics", score: 88, date: "2024-05-15" },
    { subject: "Physics", score: 92, date: "2024-05-12" },
    { subject: "Chemistry", score: 79, date: "2024-05-10" },
    { subject: "English", score: 95, date: "2024-05-08" },
    { subject: "History", score: 84, date: "2024-05-05" },
  ],
  assignments: [
    { title: "Calculus Worksheet #4", subject: "Mathematics", dueDate: "2024-05-20", status: 'Pending' },
    { title: "Quantum Physics Lab Report", subject: "Physics", dueDate: "2024-05-18", status: 'Submitted' },
    { title: "Industrial Revolution Essay", subject: "History", dueDate: "2024-05-15", status: 'Graded', grade: 84 },
    { title: "Stoichiometry Quiz", subject: "Chemistry", dueDate: "2024-05-14", status: 'Graded', grade: 79 },
  ],
  fees: {
    total: 12500,
    paid: 8500,
    pending: 4000,
    history: [
      { id: 'INV-001', date: '2024-01-10', amount: 4000, status: 'Paid', method: 'Visa Card' },
      { id: 'INV-002', date: '2024-03-05', amount: 4500, status: 'Paid', method: 'Bank Transfer' },
    ]
  }
};

export const MOCK_MESSAGES: Message[] = [
  { id: '1', sender: 'Mr. John Miller', role: 'Class Teacher', content: "Hello Mr. Pierce, Alexander did exceptionally well in his Physics lab today.", time: "10:30 AM", isMe: false },
  { id: '2', sender: 'Me', role: 'Parent', content: "That's great to hear! Thank you for the update. Does he need any extra resources?", time: "11:05 AM", isMe: true },
];
