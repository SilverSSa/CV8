import React, { useState } from 'react';
import { Plus, Edit, Trash2, Save, X, Loader } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { useNotification } from '../../contexts/NotificationContext';
import { Language } from '../../data/resumeData';

const LanguagesAdmin: React.FC = () => {
  const { data, updateLanguages, isLoading } = useData();
  const { notifySuccess, notifyError } = useNotification();
  const [editingLanguage, setEditingLanguage] = useState<Language | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const newLanguage: Omit<Language, 'id'> = {
    name: '',
    level: 'Beginner',
    proficiency: 25
  };

  const [formData, setFormData] = useState(newLanguage);

  const levels = ['Beginner', 'Basic', 'Intermediate', 'Advanced', 'Fluent', 'Native'];

  const handleEdit = (language: Language) => {
    setEditingLanguage(language);
    setFormData(language);
    setIsAdding(false);
  };

  const handleAdd = () => {
    setIsAdding(true);
    setEditingLanguage(null);
    setFormData(newLanguage);
  };

  const handleSave = async () => {
    if (!formData.name) {
      notifyError('Validation Error', 'Please enter a language name.');
      return;
    }

    setIsSaving(true);
    try {
      if (isAdding) {
        const newLanguageData: Language = {
          ...formData,
          id: Date.now().toString()
        };
        await updateLanguages([...data.languages, newLanguageData]);
        notifySuccess('Language Added', `${formData.name} has been added to your language skills.`);
      } else if (editingLanguage) {
        const updatedLanguages = data.languages.map(language =>
          language.id === editingLanguage.id ? { ...formData, id: editingLanguage.id } : language
        );
        await updateLanguages(updatedLanguages);
        notifySuccess('Language Updated', `${formData.name} has been updated successfully.`);
      }
      setEditingLanguage(null);
      setIsAdding(false);
      setFormData(newLanguage);
    } catch (error) {
      console.error('Error saving language:', error);
      notifyError('Save Failed', 'Failed to save language. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const language = data.languages.find(l => l.id === id);
    if (confirm(`Are you sure you want to delete ${language?.name}?`)) {
      setIsSaving(true);
      try {
        await updateLanguages(data.languages.filter(language => language.id !== id));
        notifySuccess('Language Deleted', `${language?.name} has been removed from your language skills.`);
      } catch (error) {
        console.error('Error deleting language:', error);
        notifyError('Delete Failed', 'Failed to delete language. Please try again.');
      } finally {
        setIsSaving(false);
      }
    }
  };

  const handleCancel = () => {
    setEditingLanguage(null);
    setIsAdding(false);
    setFormData(newLanguage);
  };

  const getLanguageFlag = (language: string) => {
    const flags: Record<string, string> = {
      'Arabic': '🇸🇦',
      'English': '🇺🇸',
      'Turkish': '🇹🇷',
      'Spanish': '🇪🇸',
      'Japanese': '🇯🇵'
    };
    return flags[language] || '🌍';
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader className="animate-spin text-green-400" size={32} />
        <span className="ml-3 text-white">Loading languages...</span>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Manage Languages</h2>
        <button
          onClick={handleAdd}
          disabled={isSaving}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          <Plus size={20} />
          <span>Add Language</span>
        </button>
      </div>

      {(isAdding || editingLanguage) && (
        <div className="bg-gray-900/50 p-6 rounded-xl mb-6 border border-blue-500/30">
          <h3 className="text-xl font-semibold text-white mb-4">
            {isAdding ? 'Add New Language' : 'Edit Language'}
          </h3>
          
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <input
              type="text"
              placeholder="Language Name *"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="px-4 py-2 bg-gray-800 text-white rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none"
              required
            />
            
            <select
              value={formData.level}
              onChange={(e) => setFormData({ ...formData, level: e.target.value })}
              className="px-4 py-2 bg-gray-800 text-white rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none"
            >
              {levels.map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
            
            <div className="flex items-center space-x-2">
              <input
                type="range"
                min="0"
                max="100"
                value={formData.proficiency}
                onChange={(e) => setFormData({ ...formData, proficiency: parseInt(e.target.value) })}
                className="flex-1"
              />
              <span className="text-white font-semibold w-12">{formData.proficiency}%</span>
            </div>
          </div>
          
          <div className="flex space-x-4">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
            >
              {isSaving ? <Loader className="animate-spin" size={20} /> : <Save size={20} />}
              <span>{isSaving ? 'Saving...' : 'Save'}</span>
            </button>
            <button
              onClick={handleCancel}
              disabled={isSaving}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors disabled:opacity-50"
            >
              <X size={20} />
              <span>Cancel</span>
            </button>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.languages.map((language) => (
          <div key={language.id} className="bg-gray-900/30 p-4 rounded-lg border border-blue-500/20">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{getLanguageFlag(language.name)}</span>
                <div>
                  <h4 className="text-white font-semibold">{language.name}</h4>
                  <p className="text-blue-400 text-sm">{language.level}</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(language)}
                  disabled={isSaving}
                  className="p-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  <Edit size={14} />
                </button>
                <button
                  onClick={() => handleDelete(language.id)}
                  disabled={isSaving}
                  className="p-1 bg-red-600 text-white rounded hover:bg-red-700 transition-colors disabled:opacity-50"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
            
            <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
              <div
                className="h-2 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                style={{ width: `${language.proficiency}%` }}
              />
            </div>
            <p className="text-gray-400 text-sm">{language.proficiency}%</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LanguagesAdmin;