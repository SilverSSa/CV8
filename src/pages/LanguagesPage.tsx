import React from 'react';
import { Globe } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import StarField from '../components/StarField';

const LanguagesPage: React.FC = () => {
  const { data } = useData();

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

  return (
    <div className="relative min-h-screen">
      <StarField />
      
      <div className="relative z-10 pt-20 px-4">
        <div className="max-w-7xl mx-auto py-12">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-white mb-6">
              <span className="text-blue-400">Languages</span> I Speak
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Multilingual communication capabilities that enable global collaboration and cultural understanding.
            </p>
          </div>

          {/* Languages Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {data.languages.map((language, index) => (
              <div
                key={language.id}
                className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/10"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  animation: 'fadeInUp 0.6s ease-out forwards'
                }}
              >
                <div className="text-center mb-6">
                  <div className="text-6xl mb-4">{getLanguageFlag(language.name)}</div>
                  <h3 className="text-2xl font-bold text-white mb-2">{language.name}</h3>
                  <p className="text-blue-400 font-semibold">{language.level}</p>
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
                        <stop offset="0%" className={`stop-color-blue-500`} />
                        <stop offset="100%" className={`stop-color-cyan-400`} />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold text-white">{language.proficiency}%</span>
                  </div>
                </div>

                {/* Proficiency Bar */}
                <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${getLanguageColor(language.proficiency)} rounded-full transition-all duration-1000 ease-out`}
                    style={{
                      width: `${language.proficiency}%`,
                      animation: `fillBar 1.5s ease-out ${index * 0.2}s forwards`
                    }}
                  />
                </div>

                <div className="mt-4 text-center">
                  <div className="flex justify-center space-x-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                          i < Math.floor(language.proficiency / 20)
                            ? 'bg-blue-400'
                            : 'bg-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-gray-400 text-sm">
                    {language.proficiency >= 90 ? 'Native/Fluent' :
                     language.proficiency >= 70 ? 'Advanced' :
                     language.proficiency >= 50 ? 'Intermediate' :
                     language.proficiency >= 30 ? 'Basic' : 'Beginner'}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Language Skills Summary */}
          <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-8 border border-blue-500/20">
            <div className="flex items-center space-x-4 mb-6">
              <div className="p-3 bg-blue-500/20 rounded-xl">
                <Globe className="text-blue-400" size={32} />
              </div>
              <h2 className="text-3xl font-bold text-white">Communication Skills</h2>
            </div>
            
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              My multilingual abilities enable effective communication across diverse cultures and markets. 
              With native Arabic proficiency and intermediate English skills, I can seamlessly work in 
              international environments while continuously expanding my linguistic repertoire.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-gray-900/50 rounded-xl">
                <h4 className="text-xl font-semibold text-blue-400 mb-2">Primary Languages</h4>
                <p className="text-gray-300">Arabic (Native)<br />English (Advanced)</p>
              </div>
              <div className="text-center p-4 bg-gray-900/50 rounded-xl">
                <h4 className="text-xl font-semibold text-blue-400 mb-2">Learning</h4>
                <p className="text-gray-300">Japanese, Turkish<br />Spanish</p>
              </div>
              <div className="text-center p-4 bg-gray-900/50 rounded-xl">
                <h4 className="text-xl font-semibold text-blue-400 mb-2">Global Reach</h4>
                <p className="text-gray-300">Cross-cultural<br />Communication</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LanguagesPage;