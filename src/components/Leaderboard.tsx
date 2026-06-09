import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Trophy, Award, Medal, TrendingUp } from 'lucide-react';
import { Participant } from '../types';

interface LeaderboardProps {
  participants: Participant[];
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ participants }) => {
  return (
    <Card className="bg-white dark:bg-zinc-900 border-none shadow-md overflow-hidden">
      <CardHeader className="bg-black text-white p-6">
        <div className="flex items-center gap-3">
          <Trophy className="w-8 h-8 text-[#FFCC00]" />
          <div>
            <CardTitle className="text-2xl font-black uppercase italic tracking-tight">Top Challengers</CardTitle>
            <CardDescription className="text-zinc-400">100-Hour Festival Leaderboard</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {participants.map((p, index) => (
            <div key={p.id} className={`flex items-center p-4 gap-4 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50 ${index < 3 ? 'bg-yellow-50/30 dark:bg-yellow-900/10' : ''}`}>
              <div className="flex-shrink-0 w-8 text-center font-black text-xl italic text-muted-foreground">
                {index + 1}
              </div>
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center font-bold relative">
                {index === 0 && <Award className="absolute -top-1 -right-1 w-5 h-5 text-[#FFCC00] fill-[#FFCC00]" />}
                {index === 1 && <Medal className="absolute -top-1 -right-1 w-5 h-5 text-zinc-400 fill-zinc-400" />}
                {index === 2 && <Medal className="absolute -top-1 -right-1 w-5 h-5 text-orange-400 fill-orange-400" />}
                #{p.id.slice(-2)}
              </div>
              <div className="flex-grow">
                <div className="font-bold text-lg">{p.name}</div>
                <div className="text-xs text-muted-foreground flex items-center gap-1 uppercase font-bold tracking-widest">
                  <TrendingUp className="w-3 h-3" />
                  {p.activities.length} Experiences Completed
                </div>
              </div>
              <div className="flex-shrink-0 text-right">
                <div className="text-2xl font-black text-black dark:text-white leading-none">{p.points}</div>
                <div className="text-[10px] font-black uppercase text-[#FFCC00] bg-black px-2 py-0.5 rounded mt-1">Points</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
