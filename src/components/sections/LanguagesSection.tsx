import React, { useEffect } from 'react';
import { Globe, MessageCircle, Users } from 'lucide-react';
import { useData } from '../../contexts/DataContext';

const LanguagesSection: React.FC = () => {
  const { languages, refreshData } = useData();

  // Listen for data updates and refresh
  useEffect(() => {
    const handleDataUpdate = () => {
      refreshData();
    };

    window.addEventListener('dataUpdated', handleDataUpdate);
    return () => window.removeEventListener('dataUpdated', handleDataUpdate);
  }, [refreshData]);

  const getLanguageColor = (proficiency: number) => {
    if (proficiency >= 80) return 'from-green-500 to-emerald-400';
    if (proficiency >= 60) return 'from-blue-500 to-cyan-400';
    if (proficiency >= 40) return 'from-yellow-500 to-orange-400';
    return 'from-red-500 to-pink-400';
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

  const getLanguageRank = (proficiency: number) => {
    if (proficiency >= 90) return { rank: 'NATIVE', color: 'text-green-400' };
    if (proficiency >= 75) return { rank: 'FLUENT', color: 'text-blue-400' };
    if (proficiency >= 60) return { rank: 'ADVANCED', color: 'text-purple-400' };
    if (proficiency >= 40) return { rank: 'INTERMEDIATE', color: 'text-yellow-400' };
    return { rank: 'BEGINNER', color: 'text-gray-400' };
  };

  return (
    <section className="py-12">
      <div className="text-center mb-12">
        <div className="inline-flex items-center space-x-3 bg-green-500/20 border border-green-500/30 rounded-full px-6 py-3 mb-6">
          <Globe className="text-green-400" size={24} />
          <span className="text-green-400 font-bold text-lg">COMMUNICATION</span>
        </div>
        
        <h2 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400 mb-4">
          LANGUAGE SKILLS
        </h2>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Global communication abilities for international game development teams
        </p>
      </div>

      {/* Languages Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {languages.map((language, index) => {
          const languageRank = getLanguageRank(language.proficiency);
          const colorClass = getLanguageColor(language.proficiency);
          
          return (
            <div
              key={language.id}
              className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border-2 border-green-500/20 hover:border-green-500/40 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-green-500/10"
              style={{
                animationDelay: `${index * 0.1}s`,
                animation: 'fadeInUp 0.6s ease-out forwards'
              }}
            >
              {/* Language Header */}
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">{getLanguageFlag(language.name)}</div>
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors">
                  {language.name}
                </h3>
                <div className="flex items-center justify-center space-x-2">
                  <span className={`font-bold ${languageRank.color}`}>{languageRank.rank}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-400">{language.level}</span>
                </div>
              </div>

              {/* Circular Progress */}
              <div className="relative w-32 h-32 mx-auto mb-6">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 128 128">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    className="text-gray-700"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="url(#gradient)"
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 56}`}
                    strokeDashoffset={`${2 * Math.PI * 56 * (1 - language.proficiency / 100)}`}
                    className="transition-all duration-1000 ease-out"
                    style={{
                      animation: `drawCircle 1.5s ease-out ${index * 0.2}s forwards`
                    }}
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" className="stop-color-green-500" />
                      <stop offset="100%" className="stop-color-emerald-400" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl font-bold text-white">{language.proficiency}%</span>
                </div>
              </div>

              {/* Proficiency Bar */}
              <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden mb-4">
                <div
                  className={`h-full bg-gradient-to-r ${colorClass} rounded-full transition-all duration-1000 ease-out relative`}
                  style={{
                    width: `${language.proficiency}%`,
                    animation: `fillBar 1.5s ease-out ${index * 0.2}s forwards`
                  }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                </div>
              </div>

              {/* Skill Indicators */}
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-lg font-bold text-white">
                    {language.proficiency >= 80 ? '✓' : language.proficiency >= 60 ? '~' : '○'}
                  </div>
                  <div className="text-xs text-gray-400">SPEAKING</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-white">
                    {language.proficiency >= 75 ? '✓' : language.proficiency >= 55 ? '~' : '○'}
                  </div>
                  <div className="text-xs text-gray-400">WRITING</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Communication Stats */}
      <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 backdrop-blur-sm rounded-2xl p-8 border border-green-500/20">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="flex items-center justify-center space-x-2 mb-2">
              <MessageCircle className="text-green-400" size={24} />
              <span className="text-3xl font-black text-white">
                {languages.filter(lang => lang.proficiency >= 70).length}
              </span>
            </div>
            <p className="text-green-400 font-bold">FLUENT LANGUAGES</p>
          </div>
          
          <div>
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Globe className="text-green-400" size={24} />
              <span className="text-3xl font-black text-white">{languages.length}</span>
            </div>
            <p className="text-green-400 font-bold">TOTAL LANGUAGES</p>
          </div>
          
          <div>
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Users className="text-green-400" size={24} />
              <span className="text-3xl font-black text-white">GLOBAL</span>
            </div>
            <p className="text-green-400 font-bold">REACH</p>
          </div>
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-gray-300 text-lg leading-relaxed">
            Multilingual communication enables seamless collaboration with international game development teams, 
            publishers, and gaming communities worldwide. Ready to work in diverse, multicultural environments.
          </p>
        </div>
      </div>
    </section>
  );
};

export default LanguagesSection;