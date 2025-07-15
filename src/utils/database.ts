// Browser-compatible database utilities using localStorage
// Note: This replaces MySQL functionality with localStorage for browser compatibility

import { Skill, Project, Certification, Language } from '../data/resumeData';

// Initialize localStorage-based storage
export const initializeDatabase = async (): Promise<boolean> => {
  try {
    // Ensure localStorage keys exist
    if (!localStorage.getItem('skills')) {
      localStorage.setItem('skills', JSON.stringify([]));
    }
    if (!localStorage.getItem('projects')) {
      localStorage.setItem('projects', JSON.stringify([]));
    }
    if (!localStorage.getItem('certifications')) {
      localStorage.setItem('certifications', JSON.stringify([]));
    }
    if (!localStorage.getItem('languages')) {
      localStorage.setItem('languages', JSON.stringify([]));
    }
    
    console.log('LocalStorage database initialized successfully');
    return true;
  } catch (error) {
    console.error('Error initializing localStorage database:', error);
    return false;
  }
};

// Skills CRUD operations
export const skillsDB = {
  async getAll(): Promise<Skill[]> {
    try {
      const data = localStorage.getItem('skills');
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error fetching skills:', error);
      return [];
    }
  },

  async create(skill: Skill): Promise<boolean> {
    try {
      const skills = await this.getAll();
      skills.push(skill);
      localStorage.setItem('skills', JSON.stringify(skills));
      return true;
    } catch (error) {
      console.error('Error creating skill:', error);
      return false;
    }
  },

  async update(skill: Skill): Promise<boolean> {
    try {
      const skills = await this.getAll();
      const index = skills.findIndex(s => s.id === skill.id);
      if (index !== -1) {
        skills[index] = skill;
        localStorage.setItem('skills', JSON.stringify(skills));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error updating skill:', error);
      return false;
    }
  },

  async delete(id: string): Promise<boolean> {
    try {
      const skills = await this.getAll();
      const filteredSkills = skills.filter(s => s.id !== id);
      localStorage.setItem('skills', JSON.stringify(filteredSkills));
      return true;
    } catch (error) {
      console.error('Error deleting skill:', error);
      return false;
    }
  },

  async bulkUpdate(skills: Skill[]): Promise<boolean> {
    try {
      localStorage.setItem('skills', JSON.stringify(skills));
      return true;
    } catch (error) {
      console.error('Error bulk updating skills:', error);
      return false;
    }
  }
};

// Projects CRUD operations
export const projectsDB = {
  async getAll(): Promise<Project[]> {
    try {
      const data = localStorage.getItem('projects');
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error fetching projects:', error);
      return [];
    }
  },

  async create(project: Project): Promise<boolean> {
    try {
      const projects = await this.getAll();
      projects.push(project);
      localStorage.setItem('projects', JSON.stringify(projects));
      return true;
    } catch (error) {
      console.error('Error creating project:', error);
      return false;
    }
  },

  async update(project: Project): Promise<boolean> {
    try {
      const projects = await this.getAll();
      const index = projects.findIndex(p => p.id === project.id);
      if (index !== -1) {
        projects[index] = project;
        localStorage.setItem('projects', JSON.stringify(projects));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error updating project:', error);
      return false;
    }
  },

  async delete(id: string): Promise<boolean> {
    try {
      const projects = await this.getAll();
      const filteredProjects = projects.filter(p => p.id !== id);
      localStorage.setItem('projects', JSON.stringify(filteredProjects));
      return true;
    } catch (error) {
      console.error('Error deleting project:', error);
      return false;
    }
  },

  async bulkUpdate(projects: Project[]): Promise<boolean> {
    try {
      localStorage.setItem('projects', JSON.stringify(projects));
      return true;
    } catch (error) {
      console.error('Error bulk updating projects:', error);
      return false;
    }
  }
};

// Certifications CRUD operations
export const certificationsDB = {
  async getAll(): Promise<Certification[]> {
    try {
      const data = localStorage.getItem('certifications');
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error fetching certifications:', error);
      return [];
    }
  },

  async create(cert: Certification): Promise<boolean> {
    try {
      const certifications = await this.getAll();
      certifications.push(cert);
      localStorage.setItem('certifications', JSON.stringify(certifications));
      return true;
    } catch (error) {
      console.error('Error creating certification:', error);
      return false;
    }
  },

  async update(cert: Certification): Promise<boolean> {
    try {
      const certifications = await this.getAll();
      const index = certifications.findIndex(c => c.id === cert.id);
      if (index !== -1) {
        certifications[index] = cert;
        localStorage.setItem('certifications', JSON.stringify(certifications));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error updating certification:', error);
      return false;
    }
  },

  async delete(id: string): Promise<boolean> {
    try {
      const certifications = await this.getAll();
      const filteredCertifications = certifications.filter(c => c.id !== id);
      localStorage.setItem('certifications', JSON.stringify(filteredCertifications));
      return true;
    } catch (error) {
      console.error('Error deleting certification:', error);
      return false;
    }
  },

  async bulkUpdate(certifications: Certification[]): Promise<boolean> {
    try {
      localStorage.setItem('certifications', JSON.stringify(certifications));
      return true;
    } catch (error) {
      console.error('Error bulk updating certifications:', error);
      return false;
    }
  }
};

// Languages CRUD operations
export const languagesDB = {
  async getAll(): Promise<Language[]> {
    try {
      const data = localStorage.getItem('languages');
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error fetching languages:', error);
      return [];
    }
  },

  async create(language: Language): Promise<boolean> {
    try {
      const languages = await this.getAll();
      languages.push(language);
      localStorage.setItem('languages', JSON.stringify(languages));
      return true;
    } catch (error) {
      console.error('Error creating language:', error);
      return false;
    }
  },

  async update(language: Language): Promise<boolean> {
    try {
      const languages = await this.getAll();
      const index = languages.findIndex(l => l.id === language.id);
      if (index !== -1) {
        languages[index] = language;
        localStorage.setItem('languages', JSON.stringify(languages));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error updating language:', error);
      return false;
    }
  },

  async delete(id: string): Promise<boolean> {
    try {
      const languages = await this.getAll();
      const filteredLanguages = languages.filter(l => l.id !== id);
      localStorage.setItem('languages', JSON.stringify(filteredLanguages));
      return true;
    } catch (error) {
      console.error('Error deleting language:', error);
      return false;
    }
  },

  async bulkUpdate(languages: Language[]): Promise<boolean> {
    try {
      localStorage.setItem('languages', JSON.stringify(languages));
      return true;
    } catch (error) {
      console.error('Error bulk updating languages:', error);
      return false;
    }
  }
};