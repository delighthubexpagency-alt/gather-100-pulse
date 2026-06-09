import { useState, useEffect, useCallback } from 'react';
import { Participant, ActivityLog, ExperienceType } from '../types';
import * as DataService from '../lib/data-service';
import { toast } from 'sonner';

export type UserRole = 'Admin' | 'Check-in Officer' | 'Activity Coordinator';

export const useEventData = () => {
  const [participants, setParticipants] = useState<Record<string, Participant>>({});
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [role, setRole] = useState<UserRole>('Admin');
  const [loading, setLoading] = useState(true);

  const refreshData = useCallback(() => {
    setParticipants(DataService.getParticipants());
    setLogs(DataService.getLogs());
  }, []);

  useEffect(() => {
    DataService.initializeData();
    refreshData();
    setLoading(false);
  }, [refreshData]);

  const logActivity = (participantId: string, experienceId: ExperienceType) => {
    try {
      const { participant, log } = DataService.logExperience(participantId, experienceId);
      refreshData();
      toast.success(`Recorded ${experienceId} for ${participant.name}`);
      return { participant, log };
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to record activity');
      return null;
    }
  };

  const resetData = () => {
    DataService.initializeData(true);
    refreshData();
    toast.info('Data reset to initial state');
  };

  const stats = {
    totalRegistered: Object.keys(participants).length,
    totalCheckedIn: Object.values(participants).filter(p => p.checkedIn).length,
    activeNow: Math.floor(Object.values(participants).filter(p => p.checkedIn).length * 0.35), // Simulated active
    activityCounts: logs.reduce((acc, log) => {
      acc[log.experienceId] = (acc[log.experienceId] || 0) + 1;
      return acc;
    }, {} as Record<string, number>),
    leaderboard: Object.values(participants)
      .sort((a, b) => b.points - a.points)
      .slice(0, 10)
  };

  return {
    participants,
    logs,
    role,
    setRole,
    loading,
    logActivity,
    resetData,
    stats,
    refreshData
  };
};
