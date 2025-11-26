import React, { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { CertificateViewer } from './components/CertificateViewer';
import { Award, ArrowRight } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'dashboard' | 'viewer'>('landing');
  const [currentCertId, setCurrentCertId] = useState<string | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/cert/')) {
        const id = hash.replace('#/cert/', '');
        setCurrentCertId(id);
        setView('viewer');
      } else if (hash === '#/dashboard') {
        setView('dashboard');
      } else {
        setView('landing');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Init

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (path: string) => {
    window.location.hash = path;
  };

  const handleViewCert = (id: string) => {
    navigateTo(`/cert/${id}`);
  };

  // Render Logic
  if (view === 'viewer' && currentCertId) {
    return <CertificateViewer certId={currentCertId} onBack={() => navigateTo('/dashboard')} />;
  }

  if (view === 'dashboard') {
    return (
      <div className="min-h-screen bg-slate-50">
        <nav className="bg-white border-b border-slate-200 sticky top-0 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center cursor-pointer" onClick={() => navigateTo('/')}>
                <Award className="h-8 w-8 text-indigo-600 mr-3" />
                <span className="text-xl font-bold text-slate-900 tracking-tight">CertifyAI</span>
              </div>
              <div className="flex items-center">
                 <button onClick={() => navigateTo('/')} className="text-slate-500 hover:text-slate-900 font-medium">Log Out</button>
              </div>
            </div>
          </div>
        </nav>
        <Dashboard onViewCert={handleViewCert} />
      </div>
    );
  }

  // Landing Page
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-30 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <div className="flex items-center gap-2">
                <Award className="h-8 w-8 text-indigo-600" />
                <span className="text-xl font-bold text-slate-900">CertifyAI</span>
              </div>
              <button 
                onClick={() => navigateTo('/dashboard')}
                className="bg-indigo-600 text-white px-5 py-2 rounded-full font-medium hover:bg-indigo-700 transition-colors"
              >
                Go to Dashboard
              </button>
            </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero Section */}
        <div className="relative overflow-hidden pt-16 pb-32">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
              <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                </span>
                Powered by Gemini 2.5 Flash
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-8 tracking-tight">
                 Smart Certificates <br/>
                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                    Designed by AI
                 </span>
              </h1>
              <p className="max-w-2xl mx-auto text-xl text-slate-600 mb-10 leading-relaxed">
                Generate beautifully themed, verified certificates in seconds. Simply describe the vibe, and let our AI handle the design and messaging.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                 <button 
                   onClick={() => navigateTo('/dashboard')}
                   className="group px-8 py-4 bg-slate-900 text-white rounded-xl text-lg font-semibold hover:bg-slate-800 transition-all flex items-center gap-2 shadow-xl hover:shadow-2xl hover:-translate-y-1"
                  >
                   Start Issuing Now <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                 </button>
              </div>
           </div>
           
           {/* Abstract Background Decoration */}
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-gradient-to-tr from-indigo-100 to-purple-100 rounded-full blur-3xl opacity-50 -z-0 pointer-events-none"></div>
        </div>

        {/* Feature Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-200">
           <div className="grid md:grid-cols-3 gap-12">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                 <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-6">
                    <Award className="text-indigo-600" size={24} />
                 </div>
                 <h3 className="text-xl font-bold text-slate-900 mb-3">AI Theming</h3>
                 <p className="text-slate-600">Describe your event (e.g., "Cybersecurity Bootcamp"), and the AI instantly generates a matching visual theme.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                 <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                    <ArrowRight className="text-purple-600" size={24} />
                 </div>
                 <h3 className="text-xl font-bold text-slate-900 mb-3">Smart Messaging</h3>
                 <p className="text-slate-600">Don't write generic text. The AI crafts personalized, professional congratulatory messages for every recipient.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                 <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                    <Award className="text-green-600" size={24} />
                 </div>
                 <h3 className="text-xl font-bold text-slate-900 mb-3">Instant Distribution</h3>
                 <p className="text-slate-600">Generate a unique link for every certificate. Recipients can view, verify, and download high-quality PDFs instantly.</p>
              </div>
           </div>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500">
          <p>© {new Date().getFullYear()} CertifyAI. Built with Gemini 2.5 Flash.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;