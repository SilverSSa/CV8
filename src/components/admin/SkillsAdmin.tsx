import React, { useState } from 'react';
import { Plus, Edit, Trash2, Save, X, Loader } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { Skill } from '../../data/resumeData';

const SkillsAdmin: React.FC = () => {
  const { data, updateSkills, isLoading } = useData();
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const newSkill: Omit<Skill, 'id'> = {
    name: '',
    category: 'Technical',
    level: 50
  };

  const [formData, setFormData] = useState(newSkill);

  const categories: Array<Skill['category']> = ['Technical', 'Game Dev', 'Soft Skills', 'Tools'];

  const handleEdit = (skill: Skill) => {
    setEditingSkill(skill);
    setFormData(skill);
    setIsAdding(false);
  };

  const handleAdd = () => {
    setIsAdding(true);
    setEditingSkill(null);
    setFormData(newSkill);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      if (isAdding) {
        const newSkillData: Skill = {
          ...formData,
          id: Date.now().toString()
        };
        await updateSkills([...data.skills, newSkillData]);
      } else if (editingSkill) {
        const updatedSkills = data.skills.map(skill =>
          skill.id === editingSkill.id ? { ...formData, id: editingSkill.id } : skill
        );
        await updateSkills(updatedSkills);
      }
      setEditingSkill(null);
      setIsAdding(false);
      setFormData(newSkill);
    } catch (error) {
      console.error('Error saving skill:', error);
      alert('Error saving skill. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this skill?')) {
      setIsSaving(true);
      try {
        await updateSkills(data.skills.filter(skill => skill.id !== id));
      } catch (error) {
        console.error('Error deleting skill:', error);
        alert('Error deleting skill. Please try again.');
      } finally {
        setIsSaving(false);
      }
    }
  };

  const handleCancel = () => {
    setEditingSkill(null);
    setIsAdding(false);
    setFormData(newSkill);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader className="animate-spin text-blue-400" size={32} />
        <span className="ml-3 text-white">Loading skills...</span>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Manage Skills</h2>
        <button
          onClick={handleAdd}
          disabled={isSaving}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          <Plus size={20} />
          <span>Add Skill</span>
        </button>
      </div>

      {(isAdding || editingSkill) && (
        <div className="bg-gray-900/50 p-6 rounded-xl mb-6 border border-blue-500/30">
          <h3 className="text-xl font-semibold text-white mb-4">
            {isAdding ? 'Add New Skill' : 'Edit Skill'}
          </h3>
          
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <input
              type="text"
              placeholder="Skill Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="px-4 py-2 bg-gray-800 text-white rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none"
            />
            
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value as Skill['category'] })}
              className="px-4 py-2 bg-gray-800 text-white rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            
            <div className="flex items-center space-x-2">
              <input
                type="range"
                min="0"
                max="100"
                value={formData.level}
                onChange={(e) => setFormData({ ...formData, level: parseInt(e.target.value) })}
                className="flex-1"
              />
              <span className="text-white font-semibold w-12">{formData.level}%</span>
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
        {data.skills.map((skill) => (
          <div key={skill.id} className="bg-gray-900/30 p-4 rounded-lg border border-blue-500/20">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h4 className="text-white font-semibold">{skill.name}</h4>
                <p className="text-blue-400 text-sm">{skill.category}</p>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(skill)}
                  disabled={isSaving}
                  className="p-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  <Edit size={14} />
                </button>
                <button
                  onClick={() => handleDelete(skill.id)}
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
                style={{ width: `${skill.level}%` }}
              />
            </div>
            <p className="text-gray-400 text-sm">{skill.level}%</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsAdmin;