import React, { useState, useEffect } from 'react';
import { ExternalLink, Github, Gamepad2, X, Play, Download, Star, Zap, ChevronLeft, ChevronRight } from 'lucide-react';
import { useData } from '../../contexts/DataContext';

const ProjectsSection: React.FC = () => {
  const { projects, refreshData } = useData();
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [selectedCategory, setSelectedCategory] = useState('Game Development');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Listen for data updates and refresh
  useEffect(() => {
    const handleDataUpdate = () => {
      refreshData();
    };

    window.addEventListener('dataUpdated', handleDataUpdate);
    return () => window.removeEventListener('dataUpdated', handleDataUpdate);
  }, [refreshData]);

  const categories = ['All', ...Array.from(new Set(projects.map(project => project.category)))];
  
  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  const nextImage = () => {
    if (selectedProject && selectedProject.images) {
      setCurrentImageIndex((prev) => 
        prev === selectedProject.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedProject && selectedProject.images) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selectedProject.images.length - 1 : prev - 1
      );
    }
  };

  const openProject = (project: any) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
  };

  return (
    <section className="py-12">
      <div className="text-center mb-12">
        <div className="inline-flex items-center space-x-3 bg-purple-500/20 border border-purple-500/30 rounded-full px-6 py-3 mb-6">
          <Gamepad2 className="text-purple-400" size={24} />
          <span className="text-purple-400 font-bold text-lg">GAME PORTFOLIO</span>
        </div>
        
        <h2 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-4">
          MY EPIC GAMES
        </h2>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Unity-powered gaming experiences crafted with passion and cutting-edge gameplay programming
        </p>
      </div>

      {/* Category Filter - Gaming Style */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25'
                : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 hover:text-purple-400 border border-purple-500/20'
            }`}
          >
            {category === 'Game Development' ? '🎮 GAMES' : category}
          </button>
        ))}
      </div>

      {/* Projects Grid - Gaming Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, index) => (
          <div
            key={project.id}
            className="group relative bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border-2 border-purple-500/20 hover:border-purple-500/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20 cursor-pointer"
            onClick={() => openProject(project)}
            style={{
              animationDelay: `${index * 0.1}s`,
              animation: 'fadeInUp 0.6s ease-out forwards'
            }}
          >
            {/* Project Image */}
            <div className="relative overflow-hidden h-48">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Play className="text-green-400" size={16} />
                    <span className="text-green-400 text-sm font-bold">PLAYABLE</span>
                  </div>
                  <p className="text-white text-sm line-clamp-2">{project.description}</p>
                </div>
              </div>
              
              {/* Gaming HUD Overlay */}
              <div className="absolute top-3 left-3 flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 text-xs font-bold">UNITY</span>
              </div>
            </div>
            
            {/* Project Info */}
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">
                  {project.title}
                </h3>
                <div className="flex items-center space-x-1">
                  <Star className="text-yellow-400" size={16} />
                  <span className="text-yellow-400 font-bold">4.8</span>
                </div>
              </div>
              
              <p className="text-purple-400 text-sm mb-2 font-semibold">{project.role}</p>
              <p className="text-gray-400 text-sm mb-4">{project.category}</p>
              
              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.slice(0, 3).map((tech, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded-lg text-xs font-medium border border-purple-500/30"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 3 && (
                  <span className="px-2 py-1 bg-gray-600/50 text-gray-400 rounded-lg text-xs">
                    +{project.technologies.length - 3}
                  </span>
                )}
              </div>
              
              {/* Action Buttons */}
              <div className="flex space-x-2">
                <button className="flex-1 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-bold hover:from-purple-600 hover:to-pink-600 transition-all flex items-center justify-center space-x-2">
                  <Play size={16} />
                  <span>PLAY</span>
                </button>
                <button className="px-3 py-2 bg-gray-700/50 text-gray-300 rounded-lg hover:bg-gray-600/50 transition-colors">
                  <Download size={16} />
                </button>
              </div>
            </div>

            {/* Gaming Glow Effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/0 via-purple-500/5 to-pink-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
          </div>
        ))}
      </div>

      {/* Project Modal - Gaming Style */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-800 rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto border-2 border-purple-500/30 shadow-2xl shadow-purple-500/20">
            {/* Header with Image Gallery */}
            <div className="relative">
              {selectedProject.images && selectedProject.images.length > 0 ? (
                <div className="relative h-80">
                  <img
                    src={selectedProject.images[currentImageIndex]?.url || selectedProject.imageUrl}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Image Navigation */}
                  {selectedProject.images.length > 1 && (
                    <>
                      <button
                        onClick={(e) => { e.stopPropagation(); prevImage(); }}
                        className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
                      >
                        <ChevronLeft size={24} />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); nextImage(); }}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
                      >
                        <ChevronRight size={24} />
                      </button>
                      
                      {/* Image Indicators */}
                      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                        {selectedProject.images.map((_: any, index: number) => (
                          <button
                            key={index}
                            onClick={(e) => { e.stopPropagation(); setCurrentImageIndex(index); }}
                            className={`w-3 h-3 rounded-full transition-colors ${
                              index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                  
                  {/* Image Caption */}
                  {selectedProject.images[currentImageIndex]?.caption && (
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                      <p className="text-white text-sm">{selectedProject.images[currentImageIndex].caption}</p>
                    </div>
                  )}
                </div>
              ) : (
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  className="w-full h-64 object-cover"
                />
              )}
              
              <div className="absolute inset-0 bg-gradient-to-t from-gray-800 via-transparent to-transparent"></div>
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-3 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
              >
                <X size={24} />
              </button>

              {/* Game Status */}
              <div className="absolute top-4 left-4 flex items-center space-x-2 bg-green-500/20 backdrop-blur-sm border border-green-500/30 rounded-full px-3 py-1">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 text-sm font-bold">UNITY PROJECT</span>
              </div>
            </div>
            
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-4xl font-black text-white mb-2">{selectedProject.title}</h2>
                  <p className="text-purple-400 text-xl font-bold mb-1">{selectedProject.role}</p>
                  <p className="text-gray-400 text-lg">{selectedProject.category}</p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <Star className="text-yellow-400" size={20} />
                    <span className="text-yellow-400 font-bold text-lg">4.8</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Zap className="text-cyan-400" size={20} />
                    <span className="text-cyan-400 font-bold text-lg">Unity</span>
                  </div>
                </div>
              </div>
              
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                {selectedProject.description}
              </p>
              
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
                    <span>🛠️</span>
                    <span>TECH STACK</span>
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech: string, i: number) => (
                      <span
                        key={i}
                        className="px-3 py-2 bg-purple-500/20 text-purple-400 rounded-lg font-medium border border-purple-500/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
                    <span>⚡</span>
                    <span>KEY CONTRIBUTIONS</span>
                  </h3>
                  <ul className="space-y-2">
                    {selectedProject.features.map((feature: string, i: number) => (
                      <li key={i} className="flex items-start space-x-3 text-gray-300">
                        <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              {/* Action Buttons */}
              {selectedProject.links && (
                <div className="flex flex-wrap gap-4">
                  {selectedProject.links.demo && (
                    <a
                      href={selectedProject.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105"
                    >
                      <Play size={20} />
                      <span>PLAY NOW</span>
                    </a>
                  )}
                  {selectedProject.links.github && (
                    <a
                      href={selectedProject.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 px-6 py-3 bg-gray-700 text-white rounded-xl font-bold hover:bg-gray-600 transition-all transform hover:scale-105"
                    >
                      <Github size={20} />
                      <span>SOURCE CODE</span>
                    </a>
                  )}
                  {selectedProject.links.itch && (
                    <a
                      href={`https://${selectedProject.links.itch}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 px-6 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all transform hover:scale-105"
                    >
                      <Gamepad2 size={20} />
                      <span>ITCH.IO</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectsSection;