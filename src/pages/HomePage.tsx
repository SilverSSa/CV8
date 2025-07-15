import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, MapPin, Phone, Mail, Linkedin, Globe } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import StarField from '../components/StarField';

const HomePage: React.FC = () => {
  const { data } = useData();
  const { personalInfo } = data;

  return (
    <div className="relative min-h-screen overflow-hidden">
      <StarField />
      
      {/* Dark overlay to improve text readability */}
      <div className="absolute inset-0 bg-black/40 z-5"></div>
      
      <div className="relative z-10 pt-20">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-4">
          <div className="text-center max-w-4xl mx-auto">
            {/* Content container with background for better readability */}
            <div className="bg-gray-900/60 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-blue-500/20 shadow-2xl">
              <div className="animate-fade-in-up">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-2xl">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                    {personalInfo.name}
                  </span>
                </h1>
                <h2 className="text-xl md:text-2xl lg:text-3xl text-blue-300 mb-8 font-light drop-shadow-lg">
                  {personalInfo.title}
                </h2>
                <p className="text-base md:text-lg text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
                  {personalInfo.summary}
                </p>
                
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                  <Link
                    to="/projects"
                    className="px-6 md:px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full font-semibold hover:from-blue-600 hover:to-cyan-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-blue-500/25"
                  >
                    View My Work
                  </Link>
                  <Link
                    to="/certifications"
                    className="px-6 md:px-8 py-3 border-2 border-blue-500 text-blue-400 rounded-full font-semibold hover:bg-blue-500 hover:text-white transform hover:scale-105 transition-all duration-300"
                  >
                    My Certifications
                  </Link>
                </div>
              </div>
              
              <div className="animate-bounce">
                <ArrowDown className="mx-auto text-blue-400" size={32} />
              </div>
            </div>
          </div>
        </section>

        {/* Contact Info Section */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-white mb-16 drop-shadow-lg">
              Get In <span className="text-blue-400">Touch</span>
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-gray-800/70 backdrop-blur-sm p-6 rounded-xl border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 hover:transform hover:scale-105">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 bg-blue-500/20 rounded-lg">
                    <MapPin className="text-blue-400" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Location</h3>
                    <p className="text-gray-300">{personalInfo.location}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800/70 backdrop-blur-sm p-6 rounded-xl border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 hover:transform hover:scale-105">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 bg-blue-500/20 rounded-lg">
                    <Phone className="text-blue-400" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Phone</h3>
                    <p className="text-gray-300">{personalInfo.phone}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800/70 backdrop-blur-sm p-6 rounded-xl border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 hover:transform hover:scale-105">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 bg-blue-500/20 rounded-lg">
                    <Mail className="text-blue-400" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Email</h3>
                    <p className="text-gray-300">{personalInfo.email}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800/70 backdrop-blur-sm p-6 rounded-xl border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 hover:transform hover:scale-105">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 bg-blue-500/20 rounded-lg">
                    <Linkedin className="text-blue-400" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">LinkedIn</h3>
                    <p className="text-gray-300">{personalInfo.linkedin}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800/70 backdrop-blur-sm p-6 rounded-xl border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 hover:transform hover:scale-105">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 bg-blue-500/20 rounded-lg">
                    <Globe className="text-blue-400" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Website</h3>
                    <p className="text-gray-300">{personalInfo.website}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800/70 backdrop-blur-sm p-6 rounded-xl border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 hover:transform hover:scale-105">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 bg-blue-500/20 rounded-lg">
                    <Globe className="text-blue-400" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Itch.io</h3>
                    <p className="text-gray-300">{personalInfo.itch}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;