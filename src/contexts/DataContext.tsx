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
  data: {
    skills: Skill[];
    projects: Project[];
    certifications: Certification[];
    languages: Language[];
    personalInfo: PersonalInfo;
  };
  syncStatus: SyncStatus;
  lastSyncTime: Date | null;
  isLoading: boolean;
  updateSkills: (skills: Skill[]) => Promise<Skill[]>;
  updateProjects: (projects: Project[]) => Promise<Project[]>;
  updateCertifications: (certifications: Certification[]) => Promise<Certification[]>;
  updateLanguages: (languages: Language[]) => Promise<Language[]>;
  refreshData: () => Promise<void>;
  exportData: () => string;
  importData: (jsonData: string) => boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(() => jsonDB.getSyncStatus());
  const [lastSyncTime, setLastSyncTime] = useState<Date | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  
  // Initialize with default data to prevent undefined errors
  const [skills, setSkills] = useState<Skill[]>(initialResumeData.skills);
  const [projects, setProjects] = useState<Project[]>(initialResumeData.projects);
  const [certifications, setCertifications] = useState<Certification[]>(initialResumeData.certifications);
  const [languages, setLanguages] = useState<Language[]>(initialResumeData.languages);
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>(initialResumeData.personalInfo);

  const loadAllData = async () => {
    try {
      const [skillsData, projectsData, certificationsData, languagesData] = await Promise.all([
        skillsDB.getAll(),
        projectsDB.getAll(),
        certificationsDB.getAll(),
        languagesDB.getAll()
      ]);

      // Only update if we have data, otherwise keep defaults
      if (skillsData.length > 0) setSkills(skillsData);
      if (projectsData.length > 0) setProjects(projectsData);
      if (certificationsData.length > 0) setCertifications(certificationsData);
      if (languagesData.length > 0) setLanguages(languagesData);
    } catch (error) {
      console.error('Error loading data:', error);
      // Keep using initial data on error
    }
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
        // Continue with default data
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

  const exportData = (): string => {
    const exportData = {
      skills,
      projects,
      certifications,
      languages,
      personalInfo,
      exportDate: new Date().toISOString()
    };
    return JSON.stringify(exportData, null, 2);
  };

  const importData = (jsonData: string): boolean => {
    try {
      const data = JSON.parse(jsonData);
      
      if (data.skills && Array.isArray(data.skills)) {
        setSkills(data.skills);
        skillsDB.save(data.skills);
      }
      
      if (data.projects && Array.isArray(data.projects)) {
        setProjects(data.projects);
        projectsDB.save(data.projects);
      }
      
      if (data.certifications && Array.isArray(data.certifications)) {
        setCertifications(data.certifications);
        certificationsDB.save(data.certifications);
      }
      
      if (data.languages && Array.isArray(data.languages)) {
        setLanguages(data.languages);
        languagesDB.save(data.languages);
      }
      
      if (data.personalInfo && typeof data.personalInfo === 'object') {
        setPersonalInfo(data.personalInfo);
      }
      
      return true;
    } catch (error) {
      console.error('Failed to import data:', error);
      return false;
    }
  };

  // Create data object for backward compatibility
  const data = {
    skills,
    projects,
    certifications,
    languages,
    personalInfo
  };

  const value: DataContextType = {
    skills,
    projects,
    certifications,
    languages,
    personalInfo,
    data, // Provide data object for components that expect it
    syncStatus,
    lastSyncTime,
    isLoading,
    updateSkills,
    updateProjects,
    updateCertifications,
    updateLanguages,
    refreshData,
    exportData,
    importData,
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