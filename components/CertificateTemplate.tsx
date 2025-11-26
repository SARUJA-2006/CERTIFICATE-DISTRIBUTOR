import React from 'react';
import { CertificateData } from '../types';
import { Award, ShieldCheck } from 'lucide-react';

interface Props {
  data: CertificateData;
  scale?: number;
}

export const CertificateTemplate: React.FC<Props> = ({ data, scale = 1 }) => {
  const { theme, recipientName, courseName, issuerName, issueDate, description, aiMessage } = data;

  // Ornate border SVG path helper
  const renderCorner = (rotation: number) => (
    <svg 
      width="100" 
      height="100" 
      viewBox="0 0 100 100" 
      className="absolute pointer-events-none"
      style={{ 
        transform: `rotate(${rotation}deg)`,
        fill: theme.accentColor,
        opacity: 0.2,
        ...getPosition(rotation)
      }}
    >
      <path d="M10,10 L90,10 L90,20 L20,20 L20,90 L10,90 Z" />
      <path d="M30,30 L70,30 L70,40 L40,40 L40,70 L30,70 Z" opacity="0.6" />
    </svg>
  );

  const getPosition = (rotation: number) => {
    switch (rotation) {
      case 0: return { top: 0, left: 0 };
      case 90: return { top: 0, right: 0 };
      case 180: return { bottom: 0, right: 0 };
      case 270: return { bottom: 0, left: 0 };
      default: return {};
    }
  };

  return (
    <div 
      className={`certificate-frame relative w-[1123px] h-[794px] overflow-hidden shadow-2xl transition-all duration-500 ${theme.containerClass}`}
      style={{ 
        transform: `scale(${scale})`, 
        transformOrigin: 'top center',
      }}
    >
      {/* Decorative Corners if ornate */}
      {theme.borderPattern === 'ornate' && (
        <>
          {renderCorner(0)}
          {renderCorner(90)}
          {renderCorner(180)}
          {renderCorner(270)}
        </>
      )}

      <div className="absolute inset-8 border-2 border-dashed border-opacity-20 pointer-events-none" style={{ borderColor: theme.accentColor }}></div>

      <div className="h-full flex flex-col items-center justify-center p-16 text-center z-10 relative">
        
        {/* Header Icon */}
        <div className="mb-8 p-4 rounded-full bg-opacity-10" style={{ backgroundColor: theme.accentColor }}>
          <Award size={64} color={theme.accentColor} />
        </div>

        {/* Title */}
        <h1 className={`text-5xl mb-4 ${theme.titleClass}`}>
          Certificate of Completion
        </h1>
        
        <p className={`text-xl mb-12 opacity-80 ${theme.textClass}`}>
          This is to certify that
        </p>

        {/* Recipient */}
        <h2 className={`text-6xl mb-8 pb-4 border-b-2 inline-block px-12 ${theme.recipientClass}`} style={{ borderColor: theme.accentColor }}>
          {recipientName}
        </h2>

        {/* Course Info */}
        <p className={`text-2xl mb-4 ${theme.textClass}`}>
          has successfully completed the course
        </p>
        <h3 className={`text-4xl font-bold mb-6 ${theme.textClass}`}>
          {courseName}
        </h3>
        
        {/* Description & AI Message */}
        <div className="max-w-2xl mx-auto mb-12">
           <p className={`text-lg mb-2 opacity-90 ${theme.textClass}`}>{description}</p>
           {aiMessage && <p className={`text-lg italic opacity-75 font-serif ${theme.textClass}`}>"{aiMessage}"</p>}
        </div>

        {/* Footer: Date & Signature */}
        <div className="flex justify-between w-full max-w-4xl mt-auto items-end">
          <div className="text-center">
             <div className={`text-xl font-bold mb-2 border-t pt-4 px-8 ${theme.textClass}`} style={{ borderColor: theme.accentColor }}>
               {issueDate}
             </div>
             <p className={`text-sm uppercase tracking-wider opacity-60 ${theme.textClass}`}>Date Issued</p>
          </div>

          <div className="flex flex-col items-center opacity-80">
            <ShieldCheck size={48} color={theme.accentColor} className="mb-2" />
            <span className={`text-xs uppercase tracking-widest ${theme.textClass}`}>Verified by CertifyAI</span>
            <span className="text-[10px] opacity-50 mt-1 font-mono">{data.id}</span>
          </div>

          <div className="text-center">
             <div className={`text-2xl font-serif italic mb-2 border-t pt-4 px-8 ${theme.textClass}`} style={{ borderColor: theme.accentColor }}>
               {issuerName}
             </div>
             <p className={`text-sm uppercase tracking-wider opacity-60 ${theme.textClass}`}>Issuer Signature</p>
          </div>
        </div>
      </div>
    </div>
  );
};