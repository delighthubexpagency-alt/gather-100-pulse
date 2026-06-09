import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { Users, CheckCircle, Activity, Trophy, Zap, Map } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { EXPERIENCES } from '../types';

interface DashboardProps {
  stats: any;
}

export const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  const activityData = Object.entries(stats.activityCounts)
    .filter(([id]) => id !== 'Check-in' && id !== 'Registration')
    .map(([id, count]) => ({
      name: EXPERIENCES[id as any]?.name || id,
      count
    }))
    .sort((a, b) => (b.count as number) - (a.count as number));

  const pieData = [
    { name: 'Checked In', value: stats.totalCheckedIn },
    { name: 'Remaining', value: stats.totalRegistered - stats.totalCheckedIn }
  ];

  return (
    <div className="space-y-6 pb-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Total Registered" 
          value={stats.totalRegistered.toLocaleString()} 
          icon={<Users className="w-5 h-5" />}
          description="Total attendees expected"
        />
        <StatCard 
          title="Checked In" 
          value={stats.totalCheckedIn.toLocaleString()} 
          icon={<CheckCircle className="w-5 h-5 text-green-500" />}
          description={`${((stats.totalCheckedIn / stats.totalRegistered) * 100).toFixed(1)}% attendance rate`}
        />
        <StatCard 
          title="Currently Active" 
          value={stats.activeNow.toLocaleString()} 
          icon={<Zap className="w-5 h-5 text-yellow-500" />}
          description="Engaged in activities now"
        />
        <StatCard 
          title="Top Activity" 
          value={activityData[0]?.name || 'N/A'} 
          icon={<Trophy className="w-5 h-5 text-orange-500" />}
          description={`${activityData[0]?.count || 0} engagements`}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white dark:bg-zinc-900 border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Activity className="w-5 h-5 text-yellow-500" />
              Activity Participation
            </CardTitle>
            <CardDescription>Real-time experience engagement levels</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f0f0" />
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  width={120} 
                  tick={{ fontSize: 12 }} 
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar 
                  dataKey="count" 
                  fill="#FFCC00" 
                  radius={[0, 4, 4, 0]} 
                  barSize={20}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-zinc-900 border-none shadow-sm relative overflow-hidden">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Map className="w-5 h-5 text-yellow-500" />
              Check-in Distribution
            </CardTitle>
            <CardDescription>Attendance vs Registration</CardDescription>
          </CardHeader>
          <CardContent className="h-[250px] flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  <Cell fill="#FFCC00" />
                  <Cell fill="#000000" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold">{Math.round((stats.totalCheckedIn / stats.totalRegistered) * 100)}%</span>
              <span className="text-xs text-muted-foreground text-center">Checked In</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-zinc-900 border-none shadow-sm lg:col-span-2 overflow-hidden group min-h-[300px] relative">
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/3899ed65-1cec-4384-afbe-5e93f779b26b/festival-hero-60f11133-1781008938383.webp" 
            className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
            alt="Festival"
          />
          <div className="absolute bottom-0 left-0 p-8 z-20">
            <h3 className="text-3xl font-black text-white uppercase italic leading-none">Live from The Gathering</h3>
            <p className="text-zinc-300 mt-2 max-w-md">100 hours of non-stop innovation, music, and energy. Tracking engagement for 8,500+ participants across 10 specialized zones.</p>
          </div>
        </Card>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, description }: any) => (
  <Card className="bg-white dark:bg-zinc-900 border-none shadow-sm overflow-hidden relative">
    <div className="absolute top-0 left-0 w-1 h-full bg-yellow-500" />
    <CardHeader className="pb-2">
      <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
        {title}
        {icon}
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      <p className="text-xs text-muted-foreground mt-1">{description}</p>
    </CardContent>
  </Card>
);
