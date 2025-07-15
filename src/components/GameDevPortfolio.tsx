import React, { useState, useEffect } from 'react';
import { Gamepad2, Trophy, Code, Globe, User, Settings, LogOut, Zap, Star, Target, Loader } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import GameStarField from './GameStarField';
import ProjectsSection from './sections/ProjectsSection';
import SkillsSection from './sections/SkillsSection';
import CertificationsSection from './sections/CertificationsSection';
import LanguagesSection from './sections/LanguagesSection';
import AdminPanel from './AdminPanel';
import LoginModal from './LoginModal';

const GameDevPortfolio: React.FC = () => {
  const { personalInfo, isLoading } = useData();
  const { isAuthenticated, logout } = useAuth();
  const [activeSection, setActiveSection] = useState('projects');
  const [showAdmin, setShowAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const sections = [
    { id: 'projects', label: 'My Games', icon: Gamepad2, color: 'from-purple-500 to-pink-500' },
    { id: 'skills', label: 'Skills', icon: Code, color: 'from-blue-500 to-cyan-500' },
    { id: 'certifications', label: 'Achievements', icon: Trophy, color: 'from-yellow-500 to-orange-500' },
    { id: 'languages', label: 'Languages', icon: Globe, color: 'from-green-500 to-emerald-500' }
  ];

  const handleAdminClick = () => {
    if (isAuthenticated) {
      setShowAdmin(true);
    } else {
      setShowLogin(true);
    }
  };

  if (isLoading) {
    return (
      <div className="relative min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center">
        <GameStarField />
        <div className="relative z-10 text-center">
          <Loader className="animate-spin text-purple-400 mx-auto mb-4" size={48} />
          <h2 className="text-2xl font-bold text-white mb-2">Loading Portfolio...</h2>
          <p className="text-gray-400">Connecting to database and loading your data</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 overflow-hidden">
      <GameStarField />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-purple-500/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-cyan-500/10 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-40 left-1/4 w-40 h-40 bg-pink-500/10 rounded-full blur-xl animate-pulse delay-2000"></div>
        <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-yellow-500/10 rounded-full blur-xl animate-pulse delay-3000"></div>
      </div>

      {/* Gaming HUD Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-md border-b-2 border-purple-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo/Brand */}
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <Gamepad2 className="text-white" size={24} />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">
                  {personalInfo.name.split(' ')[0]}
                  <span className="text-purple-400">.dev</span>
                </h1>
                <p className="text-xs text-gray-400">Unity Developer</p>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="hidden md:flex space-x-1">
              {sections.map(({ id, label, icon: Icon, color }) => (
                <button
                  key={id}
                  onClick={() => setActiveSection(id)}
                  className={`relative flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 group ${
                    activeSection === id
                      ? `bg-gradient-to-r ${color} text-white shadow-lg`
                      : 'text-gray-300 hover:text-white hover:bg-gray-800/50'
                  }`}
                >
                  <Icon size={18} />
                  <span className="font-medium">{label}</span>
                  {activeSection === id && (
                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  )}
                </button>
              ))}
            </div>

            {/* Admin Controls */}
            <div className="flex items-center space-x-3">
              <button
                onClick={handleAdminClick}
                className="p-2 text-gray-400 hover:text-purple-400 transition-colors relative group"
              >
                <Settings size={20} />
                {isAuthenticated && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                )}
              </button>
              {isAuthenticated && (
                <button
                  onClick={logout}
                  className="p-2 text-gray-400 hover:text-red-400 transition-colors"
                >
                  <LogOut size={20} />
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Gaming Status Indicator */}
            <div className="inline-flex items-center space-x-2 bg-green-500/20 border border-green-500/30 rounded-full px-4 py-2 mb-6">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-400 text-sm font-medium">ONLINE • READY TO CREATE</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 mb-6 leading-tight">
              UNITY
              <br />
              <span className="text-white">DEVELOPER</span>
            </h1>
            
            <div className="flex items-center justify-center space-x-4 mb-8">
              <div className="flex items-center space-x-2 bg-purple-500/20 rounded-full px-4 py-2">
                <Zap className="text-yellow-400" size={16} />
                <span className="text-white font-medium">DigiPen Trainee</span>
              </div>
              <div className="flex items-center space-x-2 bg-blue-500/20 rounded-full px-4 py-2">
                <Star className="text-blue-400" size={16} />
                <span className="text-white font-medium">Gameplay Programmer</span>
              </div>
              <div className="flex items-center space-x-2 bg-pink-500/20 rounded-full px-4 py-2">
                <Target className="text-pink-400" size={16} />
                <span className="text-white font-medium">Team Leader</span>
              </div>
            </div>

            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
              Passionate Unity Gameplay Developer currently training at DigiPen Institute. 
              Specialized in <span className="text-purple-400 font-semibold">C# Programming</span>, 
              <span className="text-cyan-400 font-semibold"> Game Mechanics</span>, and 
              <span className="text-pink-400 font-semibold"> Rapid Prototyping</span>.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => setActiveSection('projects')}
                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold text-lg hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-purple-500/25"
              >
                🎮 PLAY MY GAMES
              </button>
              <button
                onClick={() => setActiveSection('skills')}
                className="px-8 py-4 border-2 border-purple-500 text-purple-400 rounded-xl font-bold text-lg hover:bg-purple-500 hover:text-white transform hover:scale-105 transition-all duration-300"
              >
                ⚡ VIEW SKILLS
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <main className="relative z-10 px-4">
        <div className="max-w-7xl mx-auto">
          {activeSection === 'projects' && <ProjectsSection />}
          {activeSection === 'skills' && <SkillsSection />}
          {activeSection === 'certifications' && <CertificationsSection />}
          {activeSection === 'languages' && <LanguagesSection />}
        </div>
      </main>

      {/* Mobile Navigation */}
      <div className="fixed bottom-0 left-0 right-0 md:hidden bg-gray-900/90 backdrop-blur-md border-t-2 border-purple-500/30 z-50">
        <div className="flex justify-around py-2">
          {sections.map(({ id, label, icon: Icon, color }) => (
            <button
              key={id}
              onClick={() => setActiveSection(id)}
              className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-all duration-300 ${
                activeSection === id
                  ? 'text-purple-400'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span className="text-xs font-medium">{label}</span>
              {activeSection === id && (
                <div className="w-1 h-1 bg-purple-400 rounded-full"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Modals */}
      {showAdmin && <AdminPanel onClose={() => setShowAdmin(false)} />}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </div>
  );
};

export default GameDevPortfolio;