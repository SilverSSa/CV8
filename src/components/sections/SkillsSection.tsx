import React, { useEffect } from 'react';
import { Code, Gamepad2, Users, PenTool as Tool, Zap, Star, Target } from 'lucide-react';
import { useData } from '../../contexts/DataContext';

const SkillsSection: React.FC = () => {
  const { skills, refreshData } = useData();

  // Listen for data updates and refresh
  useEffect(() => {
    const handleDataUpdate = () => {
      refreshData();
    };

    window.addEventListener('dataUpdated', handleDataUpdate);
    return () => window.removeEventListener('dataUpdated', handleDataUpdate);
  }, [refreshData]);

  const categoryIcons = {
    'Technical': Code,
    'Game Dev': Gamepad2,
    'Soft Skills': Users,
    'Tools': Tool
  };

  const categoryColors = {
    'Technical': 'from-blue-500 to-cyan-500',
    'Game Dev': 'from-purple-500 to-pink-500',
    'Soft Skills': 'from-green-500 to-emerald-500',
    'Tools': 'from-yellow-500 to-orange-500'
  };

  const groupedSkills = skills.reduce((groups, skill) => {
    const category = skill.category;
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(skill);
    return groups;
  }, {} as Record<string, typeof skills>);

  const getSkillRank = (level: number) => {
    if (level >= 90) return { rank: 'MASTER', icon: '👑', color: 'text-yellow-400' };
    if (level >= 75) return { rank: 'EXPERT', icon: '⭐', color: 'text-purple-400' };
    if (level >= 60) return { rank: 'ADVANCED', icon: '🔥', color: 'text-blue-400' };
    if (level >= 40) return { rank: 'SKILLED', icon: '💪', color: 'text-green-400' };
    return { rank: 'LEARNING', icon: '📚', color: 'text-gray-400' };
  };

  return (
    <section className="py-12">
      <div className="text-center mb-12">
        <div className="inline-flex items-center space-x-3 bg-blue-500/20 border border-blue-500/30 rounded-full px-6 py-3 mb-6">
          <Zap className="text-blue-400" size={24} />
          <span className="text-blue-400 font-bold text-lg">SKILL TREE</span>
        </div>
        
        <h2 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-4">
          DEVELOPER STATS
        </h2>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Mastered abilities and expertise levels across game development domains
        </p>
      </div>

      {/* Skills Categories */}
      <div className="grid gap-12">
        {Object.entries(groupedSkills).map(([category, skills], groupIndex) => {
          const IconComponent = categoryIcons[category as keyof typeof categoryIcons] || Code;
          const colorClass = categoryColors[category as keyof typeof categoryColors];
          
          return (
            <div
              key={category}
              className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-8 border-2 border-purple-500/20 hover:border-purple-500/40 transition-all duration-500"
              style={{
                animationDelay: `${groupIndex * 0.2}s`,
                animation: 'fadeInUp 0.8s ease-out forwards'
              }}
            >
              {/* Category Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-4">
                  <div className={`p-4 bg-gradient-to-r ${colorClass} rounded-xl`}>
                    <IconComponent className="text-white" size={32} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-white">{category}</h3>
                    <p className="text-gray-400">
                      {skills.length} skill{skills.length !== 1 ? 's' : ''} unlocked
                    </p>
                  </div>
                </div>
                
                {/* Category Stats */}
                <div className="text-right">
                  <div className="text-2xl font-bold text-white">
                    {Math.round(skills.reduce((sum, skill) => sum + skill.level, 0) / skills.length)}%
                  </div>
                  <div className="text-gray-400 text-sm">AVG LEVEL</div>
                </div>
              </div>
              
              {/* Skills Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {skills.map((skill, index) => {
                  const skillRank = getSkillRank(skill.level);
                  
                  return (
                    <div
                      key={skill.id}
                      className="group bg-gray-900/50 p-6 rounded-xl border border-purple-500/10 hover:border-purple-500/30 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl hover:shadow-purple-500/10"
                      style={{
                        animationDelay: `${(groupIndex * 0.2) + (index * 0.1)}s`,
                        animation: 'fadeInUp 0.6s ease-out forwards'
                      }}
                    >
                      {/* Skill Header */}
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-lg font-bold text-white group-hover:text-purple-400 transition-colors">
                          {skill.name}
                        </h4>
                        <div className="flex items-center space-x-2">
                          <span className="text-lg">{skillRank.icon}</span>
                          <span className={`text-sm font-bold ${skillRank.color}`}>
                            {skillRank.rank}
                          </span>
                        </div>
                      </div>
                      
                      {/* Level Display */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-gray-400 text-sm">LEVEL</span>
                        <span className="text-white font-bold text-lg">{skill.level}%</span>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden mb-4">
                        <div
                          className={`h-full bg-gradient-to-r ${colorClass} rounded-full transition-all duration-1000 ease-out relative`}
                          style={{
                            width: `${skill.level}%`,
                            animation: `fillBar 1.5s ease-out ${(groupIndex * 0.2) + (index * 0.1)}s forwards`
                          }}
                        >
                          <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                        </div>
                      </div>
                      
                      {/* XP Bar */}
                      <div className="flex items-center justify-between text-xs text-gray-400">
                        <span>XP: {skill.level * 100}/10000</span>
                        <span>Next: {100 - (skill.level % 10)}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Overall Stats */}
      <div className="mt-12 bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Star className="text-yellow-400" size={24} />
              <span className="text-3xl font-black text-white">
                {skills.filter(skill => skill.level >= 90).length}
              </span>
            </div>
            <p className="text-yellow-400 font-bold">MASTERED SKILLS</p>
          </div>
          
          <div>
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Target className="text-purple-400" size={24} />
              <span className="text-3xl font-black text-white">
                {Math.round(skills.reduce((sum, skill) => sum + skill.level, 0) / skills.length)}%
              </span>
            </div>
            <p className="text-purple-400 font-bold">OVERALL LEVEL</p>
          </div>
          
          <div>
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Zap className="text-cyan-400" size={24} />
              <span className="text-3xl font-black text-white">{skills.length}</span>
            </div>
            <p className="text-cyan-400 font-bold">TOTAL SKILLS</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;