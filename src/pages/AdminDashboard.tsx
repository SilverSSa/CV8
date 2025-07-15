import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Download, Upload, Save } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import CertificationsAdmin from '../components/admin/CertificationsAdmin';
import SkillsAdmin from '../components/admin/SkillsAdmin';
import ProjectsAdmin from '../components/admin/ProjectsAdmin';
import LanguagesAdmin from '../components/admin/LanguagesAdmin';
import StarField from '../components/StarField';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('certifications');
  const { logout } = useAuth();
  const { exportData, importData } = useData();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'resume-data.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        if (importData(content)) {
          alert('Data imported successfully!');
        } else {
          alert('Error importing data. Please check the file format.');
        }
      };
      reader.readAsText(file);
    }
  };

  const tabs = [
    { id: 'certifications', label: 'Certifications' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'languages', label: 'Languages' }
  ];

  return (
    <div className="relative min-h-screen">
      <StarField />
      
      <div className="relative z-10 pt-20 px-4">
        <div className="max-w-7xl mx-auto py-8">
          {/* Header */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4">
            <h1 className="text-4xl font-bold text-white">
              Admin <span className="text-blue-400">Dashboard</span>
            </h1>
            
            <div className="flex flex-wrap gap-4">
              <button
                onClick={handleExport}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Download size={20} />
                <span>Export Data</span>
              </button>
              
              <label className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer">
                <Upload size={20} />
                <span>Import Data</span>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImport}
                  className="hidden"
                />
              </label>
              
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-blue-500/20">
            <div className="border-b border-blue-500/20">
              <div className="flex flex-wrap">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-6 py-4 font-semibold transition-colors ${
                      activeTab === tab.id
                        ? 'text-blue-400 border-b-2 border-blue-400 bg-blue-500/10'
                        : 'text-gray-300 hover:text-blue-400 hover:bg-blue-500/5'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-8">
              {activeTab === 'certifications' && <CertificationsAdmin />}
              {activeTab === 'skills' && <SkillsAdmin />}
              {activeTab === 'projects' && <ProjectsAdmin />}
              {activeTab === 'languages' && <LanguagesAdmin />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;