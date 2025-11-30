import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  neonColor?: 'cyan' | 'purple' | 'pink' | 'green' | 'yellow' | 'blue' | 'none';
  title?: string;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', neonColor = 'none', title }) => {
  const neonStyles = {
    cyan: 'border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.15)]',
    purple: 'border-purple-500/30 shadow-[0_0_15px_rgba(139,92,246,0.15)]',
    pink: 'border-pink-500/30 shadow-[0_0_15px_rgba(236,72,153,0.15)]',
    green: 'border-green-500/30 shadow-[0_0_15px_rgba(34,197,94,0.15)]',
    yellow: 'border-yellow-500/30 shadow-[0_0_15px_rgba(234,179,8,0.15)]',
    blue: 'border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.15)]',
    none: 'border-white/10'
  };

  return (
    <div className={`relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border ${neonStyles[neonColor]} transition-all duration-300 hover:bg-white/[0.07] ${className}`}>
      {/* Decorative gradient blob */}
      <div className="absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br from-white/10 to-transparent rounded-full blur-2xl pointer-events-none" />
      
      {title && (
        <div className="border-b border-white/10 px-6 py-4">
          <h3 className="text-lg font-mono font-bold tracking-wider text-white/90 uppercase flex items-center gap-2">
            {neonColor !== 'none' && (
              <span className={`w-2 h-2 rounded-full ${
                neonColor === 'cyan' ? 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]' :
                neonColor === 'purple' ? 'bg-purple-400 shadow-[0_0_8px_#c084fc]' :
                neonColor === 'green' ? 'bg-green-400 shadow-[0_0_8px_#4ade80]' :
                neonColor === 'yellow' ? 'bg-yellow-400 shadow-[0_0_8px_#facc15]' :
                neonColor === 'blue' ? 'bg-blue-400 shadow-[0_0_8px_#60a5fa]' :
                'bg-pink-400 shadow-[0_0_8px_#f472b6]'
              }`} />
            )}
            {title}
          </h3>
        </div>
      )}
      <div className="p-6 h-full">
        {children}
      </div>
    </div>
  );
};

export default GlassCard;