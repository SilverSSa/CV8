import React, { useState } from 'react';
import { Plus, Edit, Trash2, Save, X, Image as ImageIcon, Loader } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { useNotification } from '../../contexts/NotificationContext';
import { Project, ProjectImage } from '../../data/resumeData';

const ProjectsAdmin: React.FC = () => {
  const { data, updateProjects, isLoading } = useData();
  const { notifySuccess, notifyError } = useNotification();
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const newProject: Omit<Project, 'id'> = {
    title: '',
    category: '',
    description: '',
    role: '',
    technologies: [],
    features: [],
    imageUrl: '',
    images: [],
    links: {}
  };

  const [formData, setFormData] = useState(newProject);
  const [techInput, setTechInput] = useState('');
  const [featureInput, setFeatureInput] = useState('');
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [imageCaptionInput, setImageCaptionInput] = useState('');

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setFormData(project);
    setIsAdding(false);
  };

  const handleAdd = () => {
    setIsAdding(true);
    setEditingProject(null);
    setFormData(newProject);
  };

  const handleSave = async () => {
    if (!formData.title || !formData.description) {
      notifyError('Validation Error', 'Please fill in all required fields (Title and Description).');
      return;
    }

    setIsSaving(true);
    try {
      if (isAdding) {
        const newProjectData: Project = {
          ...formData,
          id: Date.now().toString()
        };
        await updateProjects([...data.projects, newProjectData]);
        notifySuccess('Project Added', `"${formData.title}" has been added to your portfolio.`);
      } else if (editingProject) {
        const updatedProjects = data.projects.map(project =>
          project.id === editingProject.id ? { ...formData, id: editingProject.id } : project
        );
        await updateProjects(updatedProjects);
        notifySuccess('Project Updated', `"${formData.title}" has been updated successfully.`);
      }
      setEditingProject(null);
      setIsAdding(false);
      setFormData(newProject);
    } catch (error) {
      console.error('Error saving project:', error);
      notifyError('Save Failed', 'Failed to save project. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const project = data.projects.find(p => p.id === id);
    if (confirm(`Are you sure you want to delete "${project?.title}"?`)) {
      setIsSaving(true);
      try {
        await updateProjects(data.projects.filter(project => project.id !== id));
        notifySuccess('Project Deleted', `"${project?.title}" has been removed from your portfolio.`);
      } catch (error) {
        console.error('Error deleting project:', error);
        notifyError('Delete Failed', 'Failed to delete project. Please try again.');
      } finally {
        setIsSaving(false);
      }
    }
  };

  const handleCancel = () => {
    setEditingProject(null);
    setIsAdding(false);
    setFormData(newProject);
  };

  const addTechnology = () => {
    if (techInput.trim()) {
      setFormData({
        ...formData,
        technologies: [...formData.technologies, techInput.trim()]
      });
      setTechInput('');
    }
  };

  const removeTechnology = (index: number) => {
    setFormData({
      ...formData,
      technologies: formData.technologies.filter((_, i) => i !== index)
    });
  };

  const addFeature = () => {
    if (featureInput.trim()) {
      setFormData({
        ...formData,
        features: [...formData.features, featureInput.trim()]
      });
      setFeatureInput('');
    }
  };

  const removeFeature = (index: number) => {
    setFormData({
      ...formData,
      features: formData.features.filter((_, i) => i !== index)
    });
  };

  const addImage = () => {
    if (imageUrlInput.trim()) {
      const newImage: ProjectImage = {
        url: imageUrlInput.trim(),
        caption: imageCaptionInput.trim() || ''
      };
      setFormData({
        ...formData,
        images: [...formData.images, newImage]
      });
      setImageUrlInput('');
      setImageCaptionInput('');
    }
  };

  const removeImage = (index: number) => {
    setFormData({
      ...formData,
      images: formData.images.filter((_, i) => i !== index)
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader className="animate-spin text-purple-400" size={32} />
        <span className="ml-3 text-white">Loading projects...</span>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Manage Projects</h2>
        <button
          onClick={handleAdd}
          disabled={isSaving}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          <Plus size={20} />
          <span>Add Project</span>
        </button>
      </div>

      {(isAdding || editingProject) && (
        <div className="bg-gray-900/50 p-6 rounded-xl mb-6 border border-blue-500/30">
          <h3 className="text-xl font-semibold text-white mb-4">
            {isAdding ? 'Add New Project' : 'Edit Project'}
          </h3>
          
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              placeholder="Project Title *"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="px-4 py-2 bg-gray-800 text-white rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none"
              required
            />
            <input
              type="text"
              placeholder="Category"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="px-4 py-2 bg-gray-800 text-white rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <input
            type="text"
            placeholder="Your Role (e.g., Lead Programmer & Producer)"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none mb-4"
          />
          
          <textarea
            placeholder="Description *"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={3}
            className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none mb-4"
            required
          />
          
          <input
            type="url"
            placeholder="Main Image URL"
            value={formData.imageUrl}
            onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
            className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none mb-4"
          />

          {/* Additional Images */}
          <div className="mb-4">
            <label className="block text-white font-semibold mb-2">Additional Images</label>
            <div className="grid md:grid-cols-2 gap-2 mb-2">
              <input
                type="url"
                placeholder="Image URL"
                value={imageUrlInput}
                onChange={(e) => setImageUrlInput(e.target.value)}
                className="px-4 py-2 bg-gray-800 text-white rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Image Caption"
                value={imageCaptionInput}
                onChange={(e) => setImageCaptionInput(e.target.value)}
                className="px-4 py-2 bg-gray-800 text-white rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={addImage}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 mb-2"
            >
              Add Image
            </button>
            <div className="space-y-2">
              {formData.images.map((image, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-gray-800/50 px-3 py-2 rounded"
                >
                  <div className="flex items-center space-x-3">
                    <ImageIcon size={16} className="text-blue-400" />
                    <div>
                      <p className="text-gray-300 text-sm">{image.caption || 'No caption'}</p>
                      <p className="text-gray-500 text-xs truncate max-w-xs">{image.url}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeImage(index)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies */}
          <div className="mb-4">
            <label className="block text-white font-semibold mb-2">Technologies</label>
            <div className="flex space-x-2 mb-2">
              <input
                type="text"
                placeholder="Add technology"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addTechnology()}
                className="flex-1 px-4 py-2 bg-gray-800 text-white rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={addTechnology}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm flex items-center space-x-2"
                >
                  <span>{tech}</span>
                  <button
                    onClick={() => removeTechnology(index)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="mb-4">
            <label className="block text-white font-semibold mb-2">Key Contributions/Features</label>
            <div className="flex space-x-2 mb-2">
              <input
                type="text"
                placeholder="Add contribution/feature"
                value={featureInput}
                onChange={(e) => setFeatureInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addFeature()}
                className="flex-1 px-4 py-2 bg-gray-800 text-white rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={addFeature}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Add
              </button>
            </div>
            <div className="space-y-2">
              {formData.features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-gray-800/50 px-3 py-2 rounded"
                >
                  <span className="text-gray-300">{feature}</span>
                  <button
                    onClick={() => removeFeature(index)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <input
              type="url"
              placeholder="Demo URL"
              value={formData.links?.demo || ''}
              onChange={(e) => setFormData({ 
                ...formData, 
                links: { ...formData.links, demo: e.target.value } 
              })}
              className="px-4 py-2 bg-gray-800 text-white rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none"
            />
            <input
              type="url"
              placeholder="GitHub URL"
              value={formData.links?.github || ''}
              onChange={(e) => setFormData({ 
                ...formData, 
                links: { ...formData.links, github: e.target.value } 
              })}
              className="px-4 py-2 bg-gray-800 text-white rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Itch.io"
              value={formData.links?.itch || ''}
              onChange={(e) => setFormData({ 
                ...formData, 
                links: { ...formData.links, itch: e.target.value } 
              })}
              className="px-4 py-2 bg-gray-800 text-white rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none"
            />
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

      <div className="space-y-4">
        {data.projects.map((project) => (
          <div key={project.id} className="bg-gray-900/30 p-4 rounded-lg border border-blue-500/20 flex justify-between items-start">
            <div className="flex space-x-4">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-16 h-16 object-cover rounded-lg"
              />
              <div>
                <h4 className="text-white font-semibold">{project.title}</h4>
                <p className="text-blue-400 text-sm">{project.role}</p>
                <p className="text-gray-400 text-sm">{project.category}</p>
                <p className="text-gray-400 text-sm line-clamp-2">{project.description}</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => handleEdit(project)}
                disabled={isSaving}
                className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                <Edit size={16} />
              </button>
              <button
                onClick={() => handleDelete(project.id)}
                disabled={isSaving}
                className="p-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors disabled:opacity-50"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsAdmin;