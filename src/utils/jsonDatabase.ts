// JSON File-based Database System for Portfolio Data
// This system stores data in JSON files and syncs with external database

export interface DatabaseConfig {
  baseUrl: string;
  endpoints: {
    skills: string;
    projects: string;
    certifications: string;
    languages: string;
  };
}

// Configuration for JSON file storage
const DB_CONFIG: DatabaseConfig = {
  baseUrl: '/api/data',
  endpoints: {
    skills: '/skills.json',
    projects: '/projects.json', 
    certifications: '/certifications.json',
    languages: '/languages.json'
  }
};

// Local storage keys for caching
const STORAGE_KEYS = {
  skills: 'portfolio_skills',
  projects: 'portfolio_projects',
  certifications: 'portfolio_certifications',
  languages: 'portfolio_languages',
  lastSync: 'portfolio_last_sync'
};

// Types
import { Skill, Project, Certification, Language } from '../data/resumeData';

export type DataType = 'skills' | 'projects' | 'certifications' | 'languages';

export interface SyncStatus {
  isOnline: boolean;
  lastSync: Date | null;
  isSyncing: boolean;
  hasError: boolean;
  errorMessage?: string;
}

class JsonDatabase {
  private syncStatus: SyncStatus = {
    isOnline: navigator.onLine,
    lastSync: null,
    isSyncing: false,
    hasError: false
  };

  private syncInterval: NodeJS.Timeout | null = null;
  private listeners: Set<(status: SyncStatus) => void> = new Set();

  constructor() {
    this.initializeSync();
    this.setupEventListeners();
  }

  // Initialize auto-sync every minute
  private initializeSync() {
    // Initial sync
    this.syncAllData();
    
    // Set up 1-minute interval sync
    this.syncInterval = setInterval(() => {
      this.syncAllData();
    }, 60000); // 60 seconds
  }

  private setupEventListeners() {
    window.addEventListener('online', () => {
      this.updateSyncStatus({ isOnline: true });
      this.syncAllData();
    });

    window.addEventListener('offline', () => {
      this.updateSyncStatus({ isOnline: false });
    });
  }

  // Add sync status listener
  public addSyncListener(callback: (status: SyncStatus) => void) {
    this.listeners.add(callback);
    callback(this.syncStatus); // Send current status immediately
  }

  // Remove sync status listener
  public removeSyncListener(callback: (status: SyncStatus) => void) {
    this.listeners.delete(callback);
  }

  private updateSyncStatus(updates: Partial<SyncStatus>) {
    this.syncStatus = { ...this.syncStatus, ...updates };
    this.listeners.forEach(callback => callback(this.syncStatus));
  }

  // Get current sync status
  public getSyncStatus(): SyncStatus {
    return { ...this.syncStatus };
  }

  // Sync all data types
  public async syncAllData(): Promise<void> {
    if (!navigator.onLine) {
      this.updateSyncStatus({ isOnline: false });
      return;
    }

    this.updateSyncStatus({ isSyncing: true, hasError: false });

    try {
      await Promise.all([
        this.syncDataType('skills'),
        this.syncDataType('projects'),
        this.syncDataType('certifications'),
        this.syncDataType('languages')
      ]);

      this.updateSyncStatus({
        isSyncing: false,
        lastSync: new Date(),
        hasError: false,
        isOnline: true
      });

      // Store last sync time
      localStorage.setItem(STORAGE_KEYS.lastSync, new Date().toISOString());

    } catch (error) {
      console.error('Sync failed:', error);
      this.updateSyncStatus({
        isSyncing: false,
        hasError: true,
        errorMessage: error instanceof Error ? error.message : 'Unknown sync error'
      });
    }
  }

  // Sync specific data type
  private async syncDataType(type: DataType): Promise<void> {
    try {
      // Try to fetch from server/database
      const serverData = await this.fetchFromServer(type);
      
      if (serverData) {
        // Store in localStorage
        localStorage.setItem(STORAGE_KEYS[type], JSON.stringify(serverData));
        
        // Trigger data update event
        window.dispatchEvent(new CustomEvent(`${type}Updated`, { 
          detail: serverData 
        }));
      }
    } catch (error) {
      console.warn(`Failed to sync ${type}:`, error);
      // Continue with cached data
    }
  }

  // Fetch data from server/database
  private async fetchFromServer(type: DataType): Promise<any[] | null> {
    try {
      // Simulate API call to your database
      // In a real implementation, this would call your backend API
      const response = await fetch(`${DB_CONFIG.baseUrl}${DB_CONFIG.endpoints[type]}`);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      // If server fetch fails, return null to use cached data
      console.warn(`Server fetch failed for ${type}:`, error);
      return null;
    }
  }

  // Save data to server and local storage
  public async saveData<T>(type: DataType, data: T[]): Promise<boolean> {
    try {
      this.updateSyncStatus({ isSyncing: true });

      // Save to localStorage immediately
      localStorage.setItem(STORAGE_KEYS[type], JSON.stringify(data));

      // Try to save to server
      if (navigator.onLine) {
        await this.saveToServer(type, data);
      }

      // Trigger update event
      window.dispatchEvent(new CustomEvent(`${type}Updated`, { 
        detail: data 
      }));

      this.updateSyncStatus({ 
        isSyncing: false, 
        lastSync: new Date(),
        hasError: false 
      });

      return true;
    } catch (error) {
      console.error(`Failed to save ${type}:`, error);
      this.updateSyncStatus({
        isSyncing: false,
        hasError: true,
        errorMessage: `Failed to save ${type}: ${error instanceof Error ? error.message : 'Unknown error'}`
      });
      return false;
    }
  }

  // Save data to server/database
  private async saveToServer<T>(type: DataType, data: T[]): Promise<void> {
    try {
      // Simulate API call to save to your database
      // In a real implementation, this would POST to your backend API
      const response = await fetch(`${DB_CONFIG.baseUrl}${DB_CONFIG.endpoints[type]}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
    } catch (error) {
      console.warn(`Server save failed for ${type}:`, error);
      // Data is still saved locally, so this is not a critical error
    }
  }

  // Load data from local storage or server
  public async loadData<T>(type: DataType): Promise<T[]> {
    try {
      // First try to get from localStorage
      const cachedData = localStorage.getItem(STORAGE_KEYS[type]);
      
      if (cachedData) {
        return JSON.parse(cachedData);
      }

      // If no cached data and online, try to fetch from server
      if (navigator.onLine) {
        const serverData = await this.fetchFromServer(type);
        if (serverData) {
          localStorage.setItem(STORAGE_KEYS[type], JSON.stringify(serverData));
          return serverData;
        }
      }

      // Return empty array if no data available
      return [];
    } catch (error) {
      console.error(`Failed to load ${type}:`, error);
      return [];
    }
  }

  // Clear all data
  public clearAllData(): void {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  }

  // Cleanup
  public destroy(): void {
    if (this.syncInterval) {
      clearInterval(this.syncInterval);
      this.syncInterval = null;
    }
    this.listeners.clear();
  }
}

// Create singleton instance
export const jsonDB = new JsonDatabase();

// Convenience functions for each data type
export const skillsDB = {
  async getAll(): Promise<Skill[]> {
    return jsonDB.loadData<Skill>('skills');
  },
  async save(skills: Skill[]): Promise<boolean> {
    return jsonDB.saveData('skills', skills);
  }
};

export const projectsDB = {
  async getAll(): Promise<Project[]> {
    return jsonDB.loadData<Project>('projects');
  },
  async save(projects: Project[]): Promise<boolean> {
    return jsonDB.saveData('projects', projects);
  }
};

export const certificationsDB = {
  async getAll(): Promise<Certification[]> {
    return jsonDB.loadData<Certification>('certifications');
  },
  async save(certifications: Certification[]): Promise<boolean> {
    return jsonDB.saveData('certifications', certifications);
  }
};

export const languagesDB = {
  async getAll(): Promise<Language[]> {
    return jsonDB.loadData<Language>('languages');
  },
  async save(languages: Language[]): Promise<boolean> {
    return jsonDB.saveData('languages', languages);
  }
};

// Export sync status for components
export { type SyncStatus } from './jsonDatabase';