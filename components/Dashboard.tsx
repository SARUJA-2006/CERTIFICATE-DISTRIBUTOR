import React, { useState, useEffect } from 'react';
import { CertificateData, CertificateTheme } from '../types';
import { generateCertificateTheme, generateCongratulation } from '../services/geminiService';
import { saveCertificate, getCertificates, deleteCertificate } from '../services/storageService';
import { Sparkles, Trash2, Eye, Plus, Loader2 } from 'lucide-react';

interface Props {
  onViewCert: (id: string) => void;
}

export const Dashboard: React.FC<Props> = ({ onViewCert }) => {
  const [issuedCerts, setIssuedCerts] = useState<CertificateData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'list' | 'create'>('list');

  // Form State
  const [recipientName, setRecipientName] = useState('');
  const [courseName, setCourseName] = useState('');
  const [description, setDescription] = useState('');
  const [issuerName, setIssuerName] = useState('');
  const [themePrompt, setThemePrompt] = useState('Professional minimalist academic award, dark blue accents');

  useEffect(() => {
    setIssuedCerts(getCertificates());
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const [generatedTheme, generatedMessage] = await Promise.all([
        generateCertificateTheme(themePrompt),
        generateCongratulation(recipientName, courseName)
      ]);

      const newCert: CertificateData = {
        id: crypto.randomUUID(),
        recipientName,
        courseName,
        issuerName,
        issueDate: new Date().toLocaleDateString(),
        description,
        theme: generatedTheme,
        aiMessage: generatedMessage
      };

      saveCertificate(newCert);
      setIssuedCerts([newCert, ...issuedCerts]);
      setActiveTab('list');
      
      // Reset form
      setRecipientName('');
      setCourseName('');
      setDescription('');
    } catch (error) {
      console.error(error);
      alert('Failed to generate certificate details. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this certificate?')) {
      deleteCertificate(id);
      setIssuedCerts(prev => prev.filter(c => c.id !== id));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Issuer Dashboard</h1>
          <p className="text-slate-500 mt-1">Manage and issue AI-enhanced certificates</p>
        </div>
        <button
          onClick={() => setActiveTab(activeTab === 'list' ? 'create' : 'list')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg flex items-center gap-2 font-medium transition-colors shadow-sm"
        >
          {activeTab === 'list' ? <><Plus size={20} /> New Certificate</> : 'Back to List'}
        </button>
      </div>

      {activeTab === 'create' ? (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 max-w-2xl mx-auto">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Sparkles className="text-indigo-500" /> Generate New Certificate
          </h2>
          <form onSubmit={handleCreate} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Recipient Name</label>
                <input
                  required
                  type="text"
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  placeholder="e.g. Jane Doe"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Course/Event Name</label>
                <input
                  required
                  type="text"
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  placeholder="e.g. Advanced React Patterns"
                  value={courseName}
                  onChange={(e) => setCourseName(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
              <textarea
                required
                rows={2}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                placeholder="Briefly describe the achievement..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Issuer Name (Organization or Person)</label>
              <input
                required
                type="text"
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                placeholder="e.g. Tech Academy Inc."
                value={issuerName}
                onChange={(e) => setIssuerName(e.target.value)}
              />
            </div>

            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <label className="block text-sm font-medium text-indigo-900 mb-2 flex items-center gap-2">
                <Sparkles size={16} className="text-indigo-500" /> AI Style Prompt
              </label>
              <p className="text-xs text-slate-500 mb-3">Describe how you want the certificate to look. Gemini will generate a unique design theme for you.</p>
              <textarea
                required
                rows={2}
                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                value={themePrompt}
                onChange={(e) => setThemePrompt(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 rounded-lg text-white font-medium flex items-center justify-center gap-2 transition-all ${
                isLoading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:shadow-xl'
              }`}
            >
              {isLoading ? (
                <><Loader2 className="animate-spin" /> Generating Certificate & Theme...</>
              ) : (
                'Generate & Issue Certificate'
              )}
            </button>
          </form>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          {issuedCerts.length === 0 ? (
            <div className="text-center py-20">
              <div className="bg-slate-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Award size={32} className="text-slate-400" />
              </div>
              <h3 className="text-lg font-medium text-slate-900">No certificates issued yet</h3>
              <p className="text-slate-500 mt-1">Create your first certificate to get started.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4 font-semibold text-slate-900">Recipient</th>
                    <th className="px-6 py-4 font-semibold text-slate-900">Course</th>
                    <th className="px-6 py-4 font-semibold text-slate-900">Date Issued</th>
                    <th className="px-6 py-4 font-semibold text-slate-900">Theme</th>
                    <th className="px-6 py-4 font-semibold text-slate-900 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {issuedCerts.map((cert) => (
                    <tr key={cert.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-slate-900">{cert.recipientName}</td>
                      <td className="px-6 py-4">{cert.courseName}</td>
                      <td className="px-6 py-4">{cert.issueDate}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                          {cert.theme.name}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right flex justify-end gap-2">
                        <button
                          onClick={() => onViewCert(cert.id)}
                          className="text-indigo-600 hover:text-indigo-900 p-2 hover:bg-indigo-50 rounded-lg transition-colors"
                          title="View Certificate"
                        >
                          <Eye size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(cert.id)}
                          className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// Simple Icon fallback
const Award = ({ size, className }: { size: number, className?: string }) => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <circle cx="12" cy="8" r="7" />
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </svg>
);
