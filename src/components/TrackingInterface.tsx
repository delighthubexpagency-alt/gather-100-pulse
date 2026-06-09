import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Scan, 
  CheckCircle, 
  Clock, 
  User, 
  Award, 
  Loader2,
  Lightbulb, 
  Gamepad2, 
  Music, 
  Film, 
  Trophy, 
  Shirt, 
  Palette, 
  Disc, 
  Cpu, 
  Users 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { EXPERIENCES, ExperienceType, Participant } from '../types';
import { toast } from 'sonner';

interface TrackingInterfaceProps {
  participants: Record<string, Participant>;
  logActivity: (id: string, exp: ExperienceType) => any;
  role: string;
}

export const TrackingInterface: React.FC<TrackingInterfaceProps> = ({ 
  participants, 
  logActivity,
  role
}) => {
  const [searchCode, setSearchCode] = useState('');
  const [activeParticipant, setActiveParticipant] = useState<Participant | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  const handleSearch = (code: string) => {
    const formattedCode = code.padStart(4, '0');
    const p = participants[formattedCode];
    if (p) {
      setActiveParticipant(p);
    } else if (code.length >= 4) {
      toast.error('Participant code not found');
      setActiveParticipant(null);
    } else {
      setActiveParticipant(null);
    }
  };

  const handleRecord = (expId: ExperienceType) => {
    if (!activeParticipant) return;
    
    const result = logActivity(activeParticipant.id, expId);
    if (result) {
      setActiveParticipant(result.participant);
    }
  };

  const experiences = Object.values(EXPERIENCES).filter(e => 
    e.id !== 'Registration' && e.id !== 'Check-in'
  );

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="bg-white dark:bg-zinc-900 border-none shadow-md overflow-hidden">
        <div className="bg-[#FFCC00] p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Scan className="w-6 h-6 text-black" />
            <h2 className="font-bold text-black uppercase tracking-tight">Wristband Access</h2>
          </div>
          <Badge variant="outline" className="bg-black text-[#FFCC00] border-none font-bold">
            {role.toUpperCase()}
          </Badge>
        </div>
        <CardContent className="p-6">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-[#FFCC00] transition-colors" />
            <Input 
              placeholder="Enter 4-digit code (e.g. 0142)" 
              className="pl-12 h-14 text-xl font-mono tracking-[0.5em] border-2 focus-visible:ring-[#FFCC00] focus-visible:border-[#FFCC00]"
              value={searchCode}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, '').slice(0, 4);
                setSearchCode(val);
                if (val.length === 4) handleSearch(val);
                else setActiveParticipant(null);
              }}
              autoFocus
            />
            <Button 
              className="absolute right-2 top-1/2 -translate-y-1/2 h-10 bg-black hover:bg-zinc-800 text-white gap-2"
              onClick={() => {
                setIsScanning(true);
                setTimeout(() => {
                  setIsScanning(false);
                  handleSearch('0142'); // Simulated scan of Daniel
                  setSearchCode('0142');
                  toast.success('Wristband scanned: #0142');
                }, 1500);
              }}
              disabled={isScanning}
            >
              {isScanning ? <Loader2 className="w-4 h-4 animate-spin" /> : <Scan className="w-4 h-4" />}
              Scan
            </Button>
          </div>
          
          <div className="mt-4 text-xs text-center text-muted-foreground italic">
            Staff can search the code or scan a barcode on the wristband.
          </div>
        </CardContent>
      </Card>

      {activeParticipant ? (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
          <Card className="bg-white dark:bg-zinc-900 border-none shadow-md mb-6">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[#FFCC00] flex items-center justify-center text-2xl font-bold text-black border-4 border-white shadow-sm">
                  #{activeParticipant.id}
                </div>
                <div>
                  <CardTitle className="text-2xl font-black uppercase tracking-tight">{activeParticipant.name}</CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <User className="w-3 h-3" />
                    {activeParticipant.email}
                  </CardDescription>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-muted-foreground uppercase">Points</div>
                <div className="text-3xl font-black text-[#FFCC00] flex items-center gap-1 justify-end">
                  <Award className="w-6 h-6" />
                  {activeParticipant.points}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mt-2">
                {activeParticipant.checkedIn ? (
                  <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none flex gap-1 items-center px-3 py-1">
                    <CheckCircle className="w-3 h-3" /> Checked In
                  </Badge>
                ) : (
                  <Button 
                    size="sm" 
                    className="bg-[#FFCC00] text-black hover:bg-yellow-400 font-bold"
                    onClick={() => handleRecord('Check-in')}
                  >
                    Confirm Check-in
                  </Button>
                )}
                <Badge variant="secondary" className="px-3 py-1">
                  <Clock className="w-3 h-3 mr-1" />
                  Last: {activeParticipant.activities[activeParticipant.activities.length - 1] || 'None'}
                </Badge>
              </div>
            </CardContent>
          </Card>

          <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-4 px-1">Track Experience</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {experiences.map((exp) => (
              <Button
                key={exp.id}
                variant="outline"
                className="h-28 flex flex-col items-center justify-center gap-3 bg-white dark:bg-zinc-900 border-2 hover:border-[#FFCC00] hover:bg-yellow-50 group transition-all"
                onClick={() => handleRecord(exp.id)}
                disabled={!activeParticipant.checkedIn && exp.id !== 'Check-in'}
              >
                <div className="p-3 rounded-full bg-zinc-100 dark:bg-zinc-800 group-hover:bg-[#FFCC00] transition-colors">
                  <ExperienceIcon id={exp.id} className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-center leading-tight">{exp.name}</span>
                <span className="text-[10px] font-bold text-[#FFCC00] bg-black px-2 py-0.5 rounded-full">+{exp.points}</span>
              </Button>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
          <div className="w-20 h-20 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-4">
            <Search className="w-10 h-10" />
          </div>
          <p className="font-bold">Enter a participant code to start tracking</p>
          <p className="text-sm">Codes range from 0001 to 9999</p>
        </div>
      )}
    </div>
  );
};

const ExperienceIcon = ({ id, className }: { id: string, className?: string }) => {
  const iconMap: any = {
    'Pitchathon': <Lightbulb className={className} />,
    'Esports': <Gamepad2 className={className} />,
    'Club100': <Music className={className} />,
    'Movie Experience': <Film className={className} />,
    'Football Arena': <Trophy className={className} />,
    'Fashion Runway': <Shirt className={className} />,
    'Creative Hub': <Palette className={className} />,
    'DJ Lounge': <Disc className={className} />,
    'Innovation Hub': <Cpu className={className} />,
    'Networking Zone': <Users className={className} />,
  };
  
  return iconMap[id] || <Award className={className} />;
};
