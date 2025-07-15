import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { skillsDB, projectsDB, certificationsDB, languagesDB, jsonDB, SyncStatus } from '../utils/jsonDatabase';
import type { Skill, Project, Certification, Language, PersonalInfo } from '../data/resumeData';
import { initialResumeData } from '../data/resumeData';

export type { Skill, Project, Certification, Language };

interface DataContextType {
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
  languages: Language[];
  personalInfo: PersonalInfo;
  syncStatus: SyncStatus;
  lastSyncTime: Date | null;
  isLoading: boolean;
  updateSkills: (skills: Skill[]) => Promise<Skill[]>;
  updateProjects: (projects: Project[]) => Promise<Project[]>;
  updateCertifications: (certifications: Certification[]) => Promise<Certification[]>;
  updateLanguages: (languages: Language[]) => Promise<Language[]>;
  refreshData: () => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(() => jsonDB.getSyncStatus());
  const [lastSyncTime, setLastSyncTime] = useState<Date | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [languages, setLanguages] = useState<Language[]>([]);
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>(initialResumeData.personalInfo);

  const loadAllData = async () => {
    const [skillsData, projectsData, certificationsData, languagesData] = await Promise.all([
      skillsDB.getAll(),
      projectsDB.getAll(),
      certificationsDB.getAll(),
      languagesDB.getAll()
    ]);

    setSkills(skillsData);
    setProjects(projectsData);
    setCertifications(certificationsData);
    setLanguages(languagesData);
  };

  const refreshData = async () => {
    try {
      await loadAllData();
      setLastSyncTime(new Date());
    } catch (error) {
      console.error('Sync failed:', error);
    }
  };

  useEffect(() => {
    // Subscribe to sync status updates
    const unsubscribe = jsonDB.addSyncListener((status) => {
      setSyncStatus(status);
      if (status.isOnline && !status.isSyncing && !status.hasError) {
        setLastSyncTime(new Date());
      }
    });

    const initializeData = async () => {
      try {
        await loadAllData();
        setLastSyncTime(new Date());
      } catch (error) {
        console.error('Failed to load initial data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initializeData();

    return () => {
      if (typeof unsubscribe === 'function') {
        unsubscribe();
      }
    };
  }, []);

  const updateSkills = async (newSkills: Skill[]): Promise<Skill[]> => {
    try {
      const success = await skillsDB.save(newSkills);
      if (success) {
        setSkills(newSkills);
        return newSkills;
      } else {
        throw new Error('Failed to save skills');
      }
    } catch (error) {
      console.error('Failed to save skills:', error);
      throw error;
    }
  };

  const updateProjects = async (newProjects: Project[]): Promise<Project[]> => {
    try {
      const success = await projectsDB.save(newProjects);
      if (success) {
        setProjects(newProjects);
        return newProjects;
      } else {
        throw new Error('Failed to save projects');
      }
    } catch (error) {
      console.error('Failed to save projects:', error);
      throw error;
    }
  };

  const updateCertifications = async (newCertifications: Certification[]): Promise<Certification[]> => {
    try {
      const success = await certificationsDB.save(newCertifications);
      if (success) {
        setCertifications(newCertifications);
        return newCertifications;
      } else {
        throw new Error('Failed to save certifications');
      }
    } catch (error) {
      console.error('Failed to save certifications:', error);
      throw error;
    }
  };

  const updateLanguages = async (newLanguages: Language[]): Promise<Language[]> => {
    try {
      const success = await languagesDB.save(newLanguages);
      if (success) {
        setLanguages(newLanguages);
        return newLanguages;
      } else {
        throw new Error('Failed to save languages');
      }
    } catch (error) {
      console.error('Failed to save languages:', error);
      throw error;
    }
  };

  const value: DataContextType = {
    skills,
    projects,
    certifications,
    languages,
    personalInfo,
    syncStatus,
    lastSyncTime,
    isLoading,
    updateSkills,
    updateProjects,
    updateCertifications,
    updateLanguages,
    refreshData,
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};