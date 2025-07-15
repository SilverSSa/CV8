import React, { useState } from 'react';
import { Plus, Edit, Trash2, Save, X, Loader } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { useNotification } from '../../contexts/NotificationContext';
import { Certification } from '../../data/resumeData';

const CertificationsAdmin: React.FC = () => {
  const { data, updateCertifications, isLoading } = useData();
  const { notifySuccess, notifyError } = useNotification();
  const [editingCert, setEditingCert] = useState<Certification | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const newCert: Omit<Certification, 'id'> = {
    title: '',
    issuer: '',
    date: '',
    year: new Date().getFullYear(),
    category: '',
    description: '',
    imageUrl: ''
  };

  const [formData, setFormData] = useState(newCert);

  const handleEdit = (cert: Certification) => {
    setEditingCert(cert);
    setFormData(cert);
    setIsAdding(false);
  };

  const handleAdd = () => {
    setIsAdding(true);
    setEditingCert(null);
    setFormData(newCert);
  };

  const handleSave = async () => {
    if (!formData.title || !formData.issuer) {
      notifyError('Validation Error', 'Please fill in all required fields (Title and Issuer).');
      return;
    }

    setIsSaving(true);
    try {
      if (isAdding) {
        const newCertification: Certification = {
          ...formData,
          id: Date.now().toString()
        };
        await updateCertifications([...data.certifications, newCertification]);
        notifySuccess('Certification Added', `"${formData.title}" has been added to your portfolio.`);
      } else if (editingCert) {
        const updatedCerts = data.certifications.map(cert =>
          cert.id === editingCert.id ? { ...formData, id: editingCert.id } : cert
        );
        await updateCertifications(updatedCerts);
        notifySuccess('Certification Updated', `"${formData.title}" has been updated successfully.`);
      }
      setEditingCert(null);
      setIsAdding(false);
      setFormData(newCert);
    } catch (error) {
      console.error('Error saving certification:', error);
      notifyError('Save Failed', 'Failed to save certification. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const cert = data.certifications.find(c => c.id === id);
    if (confirm(`Are you sure you want to delete "${cert?.title}"?`)) {
      setIsSaving(true);
      try {
        await updateCertifications(data.certifications.filter(cert => cert.id !== id));
        notifySuccess('Certification Deleted', `"${cert?.title}" has been removed from your portfolio.`);
      } catch (error) {
        console.error('Error deleting certification:', error);
        notifyError('Delete Failed', 'Failed to delete certification. Please try again.');
      } finally {
        setIsSaving(false);
      }
    }
  };

  const handleCancel = () => {
    setEditingCert(null);
    setIsAdding(false);
    setFormData(newCert);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader className="animate-spin text-yellow-400" size={32} />
        <span className="ml-3 text-white">Loading certifications...</span>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Manage Certifications</h2>
        <button
          onClick={handleAdd}
          disabled={isSaving}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          <Plus size={20} />
          <span>Add Certification</span>
        </button>
      </div>

      {(isAdding || editingCert) && (
        <div className="bg-gray-900/50 p-6 rounded-xl mb-6 border border-blue-500/30">
          <h3 className="text-xl font-semibold text-white mb-4">
            {isAdding ? 'Add New Certification' : 'Edit Certification'}
          </h3>
          
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              placeholder="Title *"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="px-4 py-2 bg-gray-800 text-white rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none"
              required
            />
            <input
              type="text"
              placeholder="Issuer *"
              value={formData.issuer}
              onChange={(e) => setFormData({ ...formData, issuer: e.target.value })}
              className="px-4 py-2 bg-gray-800 text-white rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none"
              required
            />
            <input
              type="text"
              placeholder="Date (e.g., 2024 Feb)"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="px-4 py-2 bg-gray-800 text-white rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none"
            />
            <input
              type="number"
              placeholder="Year"
              value={formData.year}
              onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
              className="px-4 py-2 bg-gray-800 text-white rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Category"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="px-4 py-2 bg-gray-800 text-white rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none"
            />
            <input
              type="url"
              placeholder="Image URL"
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
              className="px-4 py-2 bg-gray-800 text-white rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none"
            />
          </div>
          
          <textarea
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={3}
            className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none mb-4"
          />
          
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
        {data.certifications.map((cert) => (
          <div key={cert.id} className="bg-gray-900/30 p-4 rounded-lg border border-blue-500/20 flex justify-between items-start">
            <div className="flex space-x-4">
              <img
                src={cert.imageUrl}
                alt={cert.title}
                className="w-16 h-16 object-cover rounded-lg"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/267507/pexels-photo-267507.jpeg?auto=compress&cs=tinysrgb&w=400';
                }}
              />
              <div>
                <h4 className="text-white font-semibold">{cert.title}</h4>
                <p className="text-gray-400">{cert.issuer} • {cert.date}</p>
                <p className="text-blue-400 text-sm">{cert.category}</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => handleEdit(cert)}
                disabled={isSaving}
                className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                <Edit size={16} />
              </button>
              <button
                onClick={() => handleDelete(cert.id)}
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

export default CertificationsAdmin;