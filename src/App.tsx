import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Search, 
  Trophy, 
  History, 
  Settings, 
  Bell, 
  Menu, 
  ChevronRight,
  ShieldCheck,
  UserCheck,
  Activity
} from 'lucide-react';
import { useEventData, UserRole } from './hooks/useEventData';
import { Dashboard } from './components/Dashboard';
import { TrackingInterface } from './components/TrackingInterface';
import { Leaderboard } from './components/Leaderboard';
import { Toaster } from './components/ui/sonner';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from './components/ui/card';
import { cn } from './lib/utils';
function App() {
  const { 
    participants, 
    logs, 
    role, 
    setRole, 
    loading, 
    logActivity, 
    resetData, 
    stats 
  } = useEventData();

  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/3899ed65-1cec-4384-afbe-5e93f779b26b/tech-bg-d81505c7-1781008937666.webp" 
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          alt="Loading Background"
        />
        <div className="flex flex-col items-center gap-4 relative z-10">
          <div className="w-16 h-16 border-4 border-[#FFCC00] border-t-transparent rounded-full animate-spin" />
          <p className="text-[#FFCC00] font-black uppercase tracking-[0.4em] text-sm animate-pulse">The Gathering 100</p>
        </div>
      </div>
    );
  }

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['Admin'] },
    { id: 'tracking', label: 'Access Control', icon: Search, roles: ['Admin', 'Check-in Officer', 'Activity Coordinator'] },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy, roles: ['Admin', 'Activity Coordinator'] },
    { id: 'history', label: 'Live Logs', icon: History, roles: ['Admin'] },
  ];

  const filteredMenu = menuItems.filter(item => item.roles.includes(role));

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard stats={stats} />;
      case 'tracking':
        return <TrackingInterface participants={participants} logActivity={logActivity} role={role} />;
      case 'leaderboard':
        return <Leaderboard participants={stats.leaderboard} />;
      case 'history':
        return <LogsView logs={logs} />;
      default:
        return <Dashboard stats={stats} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] dark:bg-black font-sans text-black dark:text-white">
      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 w-72 bg-black text-white z-50 transition-transform duration-300 transform lg:translate-x-0",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-[#FFCC00] flex items-center justify-center font-black text-black text-xl rounded">100</div>
            <div>
              <h1 className="text-xl font-black uppercase leading-none tracking-tight">The Gathering</h1>
              <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-[0.2em] mt-1">Engagement Platform</p>
            </div>
          </div>

          <nav className="flex-grow space-y-2">
            {filteredMenu.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsSidebarOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold text-sm transition-all",
                  activeTab === item.id 
                    ? "bg-[#FFCC00] text-black shadow-lg shadow-yellow-500/10" 
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
                {activeTab === item.id && <ChevronRight className="w-4 h-4 ml-auto" />}
              </button>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-zinc-800">
            <div className="bg-zinc-900 p-4 rounded-xl mb-6">
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-3">Role-Based Access</p>
              <div className="space-y-2">
                {(['Admin', 'Check-in Officer', 'Activity Coordinator'] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => setRole(r)}
                    className={cn(
                      "w-full flex items-center gap-2 px-3 py-2 rounded text-xs font-bold transition-colors",
                      role === r ? "bg-white text-black" : "text-zinc-500 hover:text-zinc-300"
                    )}
                  >
                    {r === 'Admin' ? <ShieldCheck className="w-3 h-3" /> : r === 'Check-in Officer' ? <UserCheck className="w-3 h-3" /> : <Activity className="w-3 h-3" />}
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <button 
              onClick={resetData}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold text-sm text-red-500 hover:bg-red-500/10 transition-all"
            >
              <Settings className="w-5 h-5" />
              Reset All Data
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:pl-72 flex flex-col min-h-screen">
        {/* Header */}
        <header className="h-20 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="flex items-center gap-4 lg:hidden">
            <button onClick={() => setIsSidebarOpen(true)}>
              <Menu className="w-6 h-6" />
            </button>
            <span className="font-black uppercase text-sm tracking-widest">TG100</span>
          </div>
          
          <div className="hidden lg:block">
            <h2 className="text-xl font-bold capitalize">{activeTab.replace('-', ' ')}</h2>
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Real-time Event Stats</p>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-[#FFCC00] rounded-full" />
            </button>
            <div className="h-8 w-px bg-zinc-200 dark:bg-zinc-800" />
            <div className="flex items-center gap-3 bg-zinc-50 dark:bg-black px-3 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800">
              <div className="w-8 h-8 rounded-full bg-[#FFCC00] flex items-center justify-center font-bold text-black text-xs">ST</div>
              <div className="hidden md:block">
                <p className="text-xs font-bold leading-none">Staff Member</p>
                <p className="text-[10px] text-muted-foreground font-bold">{role}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-6 max-w-7xl mx-auto w-full">
          {renderContent()}
        </div>
      </main>

      <Toaster position="top-center" richColors />
    </div>
  );
}

const LogsView = ({ logs }: { logs: any[] }) => (
  <Card className="bg-white dark:bg-zinc-900 border-none shadow-md overflow-hidden">
    <CardHeader>
      <CardTitle className="flex items-center gap-2">
        <History className="w-5 h-5 text-[#FFCC00]" />
        Live Engagement Stream
      </CardTitle>
      <CardDescription>All activities across the 100-hour festival</CardDescription>
    </CardHeader>
    <CardContent className="p-0">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-zinc-50 dark:bg-black/40 border-y border-zinc-100 dark:border-zinc-800">
              <th className="px-6 py-4 text-[10px] font-black uppercase text-muted-foreground tracking-widest">Time</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-muted-foreground tracking-widest">Participant</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-muted-foreground tracking-widest">Activity</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-muted-foreground tracking-widest">Points</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {logs.slice(0, 50).map((log) => (
              <tr key={log.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                <td className="px-6 py-4">
                  <span className="text-xs font-mono text-muted-foreground">
                    {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="font-mono text-[10px] border-zinc-200">#{log.participantId}</Badge>
                    <span className="text-sm font-bold">{log.participantName}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <Badge className="bg-[#FFCC00] text-black hover:bg-[#FFCC00] border-none font-bold text-[10px]">
                    {log.experienceId}
                  </Badge>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-black text-green-600">+{log.pointsEarned}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {logs.length === 0 && (
          <div className="py-20 text-center text-muted-foreground">
            No activities recorded yet.
          </div>
        )}
      </div>
    </CardContent>
  </Card>
);

export default App;
