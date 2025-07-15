import React, { useState } from 'react';
import { Code, Gamepad2, Users, PenTool as Tool } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import StarField from '../components/StarField';

const SkillsPage: React.FC = () => {
  const { data } = useData();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categoryIcons = {
    'Technical': Code,
    'Game Dev': Gamepad2,
    'Soft Skills': Users,
    'Tools': Tool
  };

  const categories = ['All', ...Array.from(new Set(data.skills.map(skill => skill.category)))];

  const filteredSkills = selectedCategory === 'All' 
    ? data.skills 
    : data.skills.filter(skill => skill.category === selectedCategory);

  const groupedSkills = filteredSkills.reduce((groups, skill) => {
    const category = skill.category;
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(skill);
    return groups;
  }, {} as Record<string, typeof data.skills>);

  return (
    <div className="relative min-h-screen">
      <StarField />
      
      <div className="relative z-10 pt-20 px-4">
        <div className="max-w-7xl mx-auto py-12">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-white mb-6">
              My <span className="text-blue-400">Skills</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              A comprehensive overview of my technical and professional capabilities across various domains.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                    : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 hover:text-blue-400 border border-blue-500/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Skills Network */}
          <div className="grid gap-12">
            {Object.entries(groupedSkills).map(([category, skills], groupIndex) => {
              const IconComponent = categoryIcons[category as keyof typeof categoryIcons] || Code;
              
              return (
                <div
                  key={category}
                  className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-8 border border-blue-500/20"
                  style={{
                    animationDelay: `${groupIndex * 0.2}s`,
                    animation: 'fadeInUp 0.8s ease-out forwards'
                  }}
                >
                  <div className="flex items-center space-x-4 mb-8">
                    <div className="p-3 bg-blue-500/20 rounded-xl">
                      <IconComponent className="text-blue-400" size={32} />
                    </div>
                    <h2 className="text-3xl font-bold text-white">{category}</h2>
                  </div>
                  
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skills.map((skill, index) => (
                      <div
                        key={skill.id}
                        className="group bg-gray-900/50 p-6 rounded-xl border border-blue-500/10 hover:border-blue-500/30 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl hover:shadow-blue-500/10"
                        style={{
                          animationDelay: `${(groupIndex * 0.2) + (index * 0.1)}s`,
                          animation: 'fadeInUp 0.6s ease-out forwards'
                        }}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors">
                            {skill.name}
                          </h3>
                          <span className="text-blue-400 font-bold text-lg">
                            {skill.level}%
                          </span>
                        </div>
                        
                        <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-1000 ease-out"
                            style={{
                              width: `${skill.level}%`,
                              animation: `fillBar 1.5s ease-out ${(groupIndex * 0.2) + (index * 0.1)}s forwards`
                            }}
                          />
                        </div>
                        
                        <div className="mt-4 flex items-center space-x-2">
                          <div className="flex space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <div
                                key={i}
                                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                  i < Math.floor(skill.level / 20)
                                    ? 'bg-blue-400'
                                    : 'bg-gray-600'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-gray-400 text-sm">
                            {skill.level >= 90 ? 'Expert' :
                             skill.level >= 70 ? 'Advanced' :
                             skill.level >= 50 ? 'Intermediate' : 'Beginner'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsPage;