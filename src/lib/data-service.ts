import { Participant, ActivityLog, ExperienceType, EXPERIENCES } from '../types';

const STORAGE_KEYS = {
  PARTICIPANTS: 'tg100_participants',
  LOGS: 'tg100_logs',
  INITIALIZED: 'tg100_initialized'
};

const NAMES = [
  'Daniel Abolaji', 'Esther Johnson', 'Chinedu Okafor', 'Sarah Williams', 
  'Kofi Mensah', 'Amina Yusuf', 'Tunde Folayan', 'Zainab Bello',
  'Kwame Adu', 'Nneka Eze', 'Olumide Bakare', 'Chioma Okeke'
];

export const initializeData = (force = false) => {
  if (!force && localStorage.getItem(STORAGE_KEYS.INITIALIZED)) return;

  const participants: Record<string, Participant> = {};
  
  // Seed with 1000 participants for the demo (handle 100k in theory, but 1k is plenty for browser memory)
  for (let i = 1; i <= 1000; i++) {
    const id = i.toString().padStart(4, '0');
    const name = NAMES[Math.floor(Math.random() * NAMES.length)] + ' ' + (i > 12 ? `#${i}` : '');
    participants[id] = {
      id,
      name,
      email: `${name.toLowerCase().replace(/\s/g, '.')}@example.com`,
      points: 0,
      activities: [],
      checkedIn: false
    };
  }

  // Pre-seed some data for Daniel Abolaji (0142) as per requirements
  if (participants['0142']) {
    participants['0142'].name = 'Daniel Abolaji';
  }

  localStorage.setItem(STORAGE_KEYS.PARTICIPANTS, JSON.stringify(participants));
  localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify([]));
  localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
};

export const getParticipants = (): Record<string, Participant> => {
  const data = localStorage.getItem(STORAGE_KEYS.PARTICIPANTS);
  return data ? JSON.parse(data) : {};
};

export const getLogs = (): ActivityLog[] => {
  const data = localStorage.getItem(STORAGE_KEYS.LOGS);
  return data ? JSON.parse(data) : [];
};

export const updateParticipant = (participant: Participant) => {
  const participants = getParticipants();
  participants[participant.id] = participant;
  localStorage.setItem(STORAGE_KEYS.PARTICIPANTS, JSON.stringify(participants));
};

export const addLog = (log: ActivityLog) => {
  const logs = getLogs();
  logs.unshift(log); // Newest first
  localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(logs));
};

export const logExperience = (participantId: string, experienceId: ExperienceType) => {
  const participants = getParticipants();
  const participant = participants[participantId];
  
  if (!participant) throw new Error('Participant not found');
  
  const experience = EXPERIENCES[experienceId];
  
  // Check if already completed (except for some repeatable ones if needed, but per plan "records every time")
  // Let's allow multiple logs but maybe only first time for points?
  // User Journey says "records it every time", but usually points are per activity type or per entry.
  // We'll give points for every entry as it's an "engagement" tracker.
  
  const newLog: ActivityLog = {
    id: Math.random().toString(36).substr(2, 9),
    participantId,
    participantName: participant.name,
    experienceId,
    timestamp: new Date().toISOString(),
    pointsEarned: experience.points
  };

  participant.points += experience.points;
  if (!participant.activities.includes(experienceId)) {
    participant.activities.push(experienceId);
  }
  
  if (experienceId === 'Check-in') {
    participant.checkedIn = true;
    participant.checkInTime = newLog.timestamp;
  }

  updateParticipant(participant);
  addLog(newLog);
  
  return { participant, log: newLog };
};
