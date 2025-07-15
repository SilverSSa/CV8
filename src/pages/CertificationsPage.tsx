import React, { useState } from 'react';
import { Calendar, Building, Filter, X, ZoomIn } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import StarField from '../components/StarField';

const CertificationsPage: React.FC = () => {
  const { data } = useData();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [selectedImage, setSelectedImage] = useState<{ url: string; title: string } | null>(null);

  const categories = ['All', ...Array.from(new Set(data.certifications.map(cert => cert.category)))];
  const years = Array.from(new Set(data.certifications.map(cert => cert.year))).sort((a, b) => b - a);

  const filteredCertifications = data.certifications.filter(cert => {
    const categoryMatch = selectedCategory === 'All' || cert.category === selectedCategory;
    const yearMatch = selectedYear === null || cert.year === selectedYear;
    return categoryMatch && yearMatch;
  });

  const openImageModal = (imageUrl: string, title: string) => {
    setSelectedImage({ url: imageUrl, title });
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="relative min-h-screen">
      <StarField />
      
      <div className="relative z-10 pt-20 px-4">
        <div className="max-w-7xl mx-auto py-12">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-white mb-6 drop-shadow-2xl">
              My <span className="text-blue-400">Certifications</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto drop-shadow-lg">
              A comprehensive collection of professional certifications and achievements that showcase my continuous learning journey.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4 mb-12 justify-center">
            <div className="flex items-center space-x-2">
              <Filter className="text-blue-400" size={20} />
              <span className="text-white font-semibold">Filters:</span>
            </div>
            
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-gray-800/80 backdrop-blur-sm text-white px-4 py-2 rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>

            <select
              value={selectedYear || ''}
              onChange={(e) => setSelectedYear(e.target.value ? parseInt(e.target.value) : null)}
              className="bg-gray-800/80 backdrop-blur-sm text-white px-4 py-2 rounded-lg border border-blue-500/30 focus:border-blue-500 focus:outline-none"
            >
              <option value="">All Years</option>
              {years.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>

          {/* Certifications Timeline */}
          <div className="space-y-8">
            {filteredCertifications.map((cert, index) => (
              <div
                key={cert.id}
                className="bg-gray-800/70 backdrop-blur-sm rounded-2xl p-8 border border-blue-500/30 hover:border-blue-500/50 transition-all duration-500 transform hover:scale-[1.03] hover:shadow-2xl hover:shadow-blue-500/20"
                style={{
                  animationDelay: `${index * 0.15}s`,
                  animation: 'fadeInUp 0.8s ease-out forwards'
                }}
              >
                <div className="flex flex-col lg:flex-row gap-8">
                  <div className="lg:w-1/3">
                    <div className="relative group cursor-pointer" onClick={() => openImageModal(cert.imageUrl, cert.title)}>
                      <img
                        src={cert.imageUrl}
                        alt={cert.title}
                        className="w-full h-64 lg:h-48 object-cover rounded-xl shadow-2xl group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/267507/pexels-photo-267507.jpeg?auto=compress&cs=tinysrgb&w=400';
                        }}
                      />
                      <div className="absolute inset-0 bg-black/40 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                          <ZoomIn className="text-white" size={24} />
                        </div>
                      </div>
                      <div className="absolute top-3 right-3 bg-blue-500/80 backdrop-blur-sm rounded-full px-3 py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="text-white text-sm font-semibold">Click to enlarge</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="lg:w-2/3">
                    <div className="flex flex-wrap items-start justify-between mb-6">
                      <h3 className="text-3xl font-bold text-white mb-3 leading-tight">{cert.title}</h3>
                      <span className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold border border-blue-500/30">
                        {cert.category}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-8 mb-6 text-gray-300">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-blue-500/20 rounded-lg">
                          <Building size={20} className="text-blue-400" />
                        </div>
                        <span className="text-lg font-medium">{cert.issuer}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-blue-500/20 rounded-lg">
                          <Calendar size={20} className="text-blue-400" />
                        </div>
                        <span className="text-lg font-medium">{cert.date}</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-300 text-lg leading-relaxed">{cert.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredCertifications.length === 0 && (
            <div className="text-center py-20">
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-12 border border-blue-500/20">
                <p className="text-2xl text-gray-400 mb-4">No certifications found for the selected filters.</p>
                <p className="text-gray-500">Try adjusting your filter criteria to see more results.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={closeImageModal}
        >
          <div className="relative max-w-6xl max-h-[90vh] w-full h-full flex items-center justify-center">
            {/* Close button */}
            <button
              onClick={closeImageModal}
              className="absolute top-4 right-4 z-60 p-3 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors duration-300"
            >
              <X size={24} />
            </button>
            
            {/* Image container */}
            <div 
              className="relative bg-white rounded-2xl shadow-2xl overflow-hidden max-w-full max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.url}
                alt={selectedImage.title}
                className="max-w-full max-h-[80vh] object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/267507/pexels-photo-267507.jpeg?auto=compress&cs=tinysrgb&w=800';
                }}
              />
              
              {/* Image title overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <h3 className="text-white text-xl font-bold">{selectedImage.title}</h3>
                <p className="text-gray-300 text-sm mt-1">Click anywhere outside to close</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CertificationsPage;