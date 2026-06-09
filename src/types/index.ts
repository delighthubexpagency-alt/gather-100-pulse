export type ExperienceType = 
  | 'Pitchathon' 
  | 'Esports' 
  | 'Club100' 
  | 'Movie Experience' 
  | 'Football Arena' 
  | 'Fashion Runway' 
  | 'Creative Hub' 
  | 'DJ Lounge' 
  | 'Innovation Hub' 
  | 'Networking Zone'
  | 'Registration'
  | 'Check-in';

export interface Experience {
  id: ExperienceType;
  name: string;
  points: number;
  icon: string;
}

export interface Participant {
  id: string; // 4-digit code e.g., "0142"
  name: string;
  email: string;
  points: number;
  activities: string[]; // ExperienceType[]
  checkedIn: boolean;
  checkInTime?: string;
}

export interface ActivityLog {
  id: string;
  participantId: string;
  participantName: string;
  experienceId: ExperienceType;
  timestamp: string;
  pointsEarned: number;
}

export const EXPERIENCES: Record<ExperienceType, Experience> = {
  'Pitchathon': { id: 'Pitchathon', name: 'Pitchathon', points: 20, icon: 'Lightbulb' },
  'Esports': { id: 'Esports', name: 'Esports', points: 10, icon: 'Gamepad2' },
  'Club100': { id: 'Club100', name: 'Club100', points: 15, icon: 'Music' },
  'Movie Experience': { id: 'Movie Experience', name: 'Movie Experience', points: 5, icon: 'Film' },
  'Football Arena': { id: 'Football Arena', name: 'Football Arena', points: 10, icon: 'Trophy' },
  'Fashion Runway': { id: 'Fashion Runway', name: 'Fashion Runway', points: 15, icon: 'Shirt' },
  'Creative Hub': { id: 'Creative Hub', name: 'Creative Hub', points: 10, icon: 'Palette' },
  'DJ Lounge': { id: 'DJ Lounge', name: 'DJ Lounge', points: 10, icon: 'Disc' },
  'Innovation Hub': { id: 'Innovation Hub', name: 'Innovation Hub', points: 20, icon: 'Cpu' },
  'Networking Zone': { id: 'Networking Zone', name: 'Networking Zone', points: 5, icon: 'Users' },
  'Registration': { id: 'Registration', name: 'Registration', points: 0, icon: 'UserPlus' },
  'Check-in': { id: 'Check-in', name: 'Check-in', points: 0, icon: 'CheckCircle' },
};
