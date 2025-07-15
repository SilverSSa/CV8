import React, { useState, useEffect } from 'react';
import { Trophy, Calendar, Building, Filter, X, ZoomIn, Award, Star } from 'lucide-react';
import { useData } from '../../contexts/DataContext';

const CertificationsSection: React.FC = () => {
  const { certifications, refreshData } = useData();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [selectedImage, setSelectedImage] = useState<{ url: string; title: string } | null>(null);

  // Listen for data updates and refresh
  useEffect(() => {
    const handleDataUpdate = () => {
      refreshData();
    };

    window.addEventListener('dataUpdated', handleDataUpdate);
    return () => window.removeEventListener('dataUpdated', handleDataUpdate);
  }, [refreshData]);

  const categories = ['All', ...Array.from(new Set(certifications.map(cert => cert.category)))];
  const years = Array.from(new Set(certifications.map(cert => cert.year))).sort((a, b) => b - a);

  const filteredCertifications = certifications.filter(cert => {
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

  const getCertRarity = (index: number) => {
    const rarities = ['Bronze', 'Silver', 'Gold', 'Platinum'];
    return rarities[index % rarities.length];
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'Platinum': return 'from-cyan-400 to-blue-500';
      case 'Gold': return 'from-yellow-400 to-orange-500';
      case 'Silver': return 'from-gray-300 to-gray-500';
      default: return 'from-orange-400 to-red-500';
    }
  };

  return (
    <section className="py-12">
      <div className="text-center mb-12">
        <div className="inline-flex items-center space-x-3 bg-yellow-500/20 border border-yellow-500/30 rounded-full px-6 py-3 mb-6">
          <Trophy className="text-yellow-400" size={24} />
          <span className="text-yellow-400 font-bold text-lg">ACHIEVEMENTS</span>
        </div>
        
        <h2 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400 mb-4">
          UNLOCKED BADGES
        </h2>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Professional certifications and achievements earned through continuous learning
        </p>
      </div>

      {/* Filters - Gaming Style */}
      <div className="flex flex-wrap gap-4 mb-12 justify-center">
        <div className="flex items-center space-x-2">
          <Filter className="text-yellow-400" size={20} />
          <span className="text-white font-bold">FILTERS:</span>
        </div>
        
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="bg-gray-800/80 backdrop-blur-sm text-white px-4 py-2 rounded-lg border border-yellow-500/30 focus:border-yellow-500 focus:outline-none font-medium"
        >
          {categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>

        <select
          value={selectedYear || ''}
          onChange={(e) => setSelectedYear(e.target.value ? parseInt(e.target.value) : null)}
          className="bg-gray-800/80 backdrop-blur-sm text-white px-4 py-2 rounded-lg border border-yellow-500/30 focus:border-yellow-500 focus:outline-none font-medium"
        >
          <option value="">All Years</option>
          {years.map(year => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
      </div>

      {/* Certifications Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCertifications.map((cert, index) => {
          const rarity = getCertRarity(index);
          const rarityColor = getRarityColor(rarity);
          
          return (
            <div
              key={cert.id}
              className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border-2 border-yellow-500/20 hover:border-yellow-500/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/20"
              style={{
                animationDelay: `${index * 0.1}s`,
                animation: 'fadeInUp 0.6s ease-out forwards'
              }}
            >
              {/* Rarity Badge */}
              <div className={`absolute top-3 right-3 z-10 px-3 py-1 bg-gradient-to-r ${rarityColor} rounded-full text-white text-xs font-bold`}>
                {rarity}
              </div>

              {/* Achievement Status */}
              <div className="absolute top-3 left-3 z-10 flex items-center space-x-2 bg-green-500/20 backdrop-blur-sm border border-green-500/30 rounded-full px-3 py-1">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 text-xs font-bold">EARNED</span>
              </div>

              {/* Certificate Image */}
              <div className="relative overflow-hidden h-48 cursor-pointer" onClick={() => openImageModal(cert.imageUrl, cert.title)}>
                <img
                  src={cert.imageUrl}
                  alt={cert.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.pexels.com/photos/267507/pexels-photo-267507.jpeg?auto=compress&cs=tinysrgb&w=400';
                  }}
                />
                <div className="absolute inset-0 bg-black/40 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                    <ZoomIn className="text-white" size={24} />
                  </div>
                </div>
                <div className="absolute bottom-3 right-3 bg-yellow-500/80 backdrop-blur-sm rounded-full px-3 py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-sm font-bold">VIEW</span>
                </div>
              </div>
              
              {/* Certificate Info */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors line-clamp-2">
                  {cert.title}
                </h3>
                
                <div className="flex items-center space-x-4 mb-4 text-gray-300">
                  <div className="flex items-center space-x-2">
                    <Building size={16} className="text-yellow-400" />
                    <span className="text-sm font-medium">{cert.issuer}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-4 mb-4 text-gray-300">
                  <div className="flex items-center space-x-2">
                    <Calendar size={16} className="text-yellow-400" />
                    <span className="text-sm font-medium">{cert.date}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-xs font-bold border border-yellow-500/30">
                    {cert.category}
                  </span>
                  <div className="flex items-center space-x-1">
                    <Star className="text-yellow-400" size={16} />
                    <span className="text-yellow-400 font-bold text-sm">VERIFIED</span>
                  </div>
                </div>
              </div>

              {/* Gaming Glow Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-yellow-500/0 via-yellow-500/5 to-orange-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            </div>
          );
        })}
      </div>

      {filteredCertifications.length === 0 && (
        <div className="text-center py-20">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-12 border border-yellow-500/20">
            <Award className="mx-auto text-gray-400 mb-4" size={64} />
            <p className="text-2xl text-gray-400 mb-4">No achievements found for the selected filters.</p>
            <p className="text-gray-500">Try adjusting your filter criteria to see more results.</p>
          </div>
        </div>
      )}

      {/* Achievement Stats */}
      <div className="mt-12 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 backdrop-blur-sm rounded-2xl p-8 border border-yellow-500/20">
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-black text-white mb-2">{certifications.length}</div>
            <p className="text-yellow-400 font-bold">TOTAL BADGES</p>
          </div>
          <div>
            <div className="text-3xl font-black text-white mb-2">
              {Array.from(new Set(certifications.map(cert => cert.category))).length}
            </div>
            <p className="text-yellow-400 font-bold">CATEGORIES</p>
          </div>
          <div>
            <div className="text-3xl font-black text-white mb-2">
              {Array.from(new Set(certifications.map(cert => cert.issuer))).length}
            </div>
            <p className="text-yellow-400 font-bold">PROVIDERS</p>
          </div>
          <div>
            <div className="text-3xl font-black text-white mb-2">2024</div>
            <p className="text-yellow-400 font-bold">LATEST YEAR</p>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={closeImageModal}
        >
          <div className="relative max-w-6xl max-h-[90vh] w-full h-full flex items-center justify-center">
            <button
              onClick={closeImageModal}
              className="absolute top-4 right-4 z-60 p-3 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors duration-300"
            >
              <X size={24} />
            </button>
            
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
              
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <h3 className="text-white text-xl font-bold">{selectedImage.title}</h3>
                <p className="text-gray-300 text-sm mt-1">Click anywhere outside to close</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CertificationsSection;