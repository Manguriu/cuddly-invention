import React from 'react';

const HypersonicLoader = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-yellow-100 to-yellow-200">
      <div className="relative flex items-center">
        <div className="relative w-20 h-20">
          <div className="absolute w-full h-full bg-red-600 rounded-full animate-pulse"></div>
          <div className="absolute top-0 left-0 w-full h-full border-4 border-teal-600 rounded-full animate-spin-slow"></div>
          <div className="absolute top-2 left-2 w-16 h-16 bg-yellow-300 rounded-full"></div>
          <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[24px] border-l-transparent border-r-[24px] border-r-transparent border-t-[36px] border-t-teal-600 animate-flame"></div>
        </div>
        <div className="ml-6">
          <h2 className="text-3xl font-bold text-teal-800 animate-pulse-slow">Hypersonic</h2>
          <p className="text-xl text-teal-600">Launching Speed...</p>
        </div>
      </div>
    </div>
  );
};

// Custom animations
const style = `
  @keyframes spin-slow {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes flame {
    0%, 100% { border-t-opacity: 0.6; }
    50% { border-t-opacity: 1; }
  }
  @keyframes pulse-slow {
    0%, 100% { opacity: 0.8; }
    50% { opacity: 1; }
  }
  .animate-spin-slow { animation: spin-slow 2s linear infinite; }
  .animate-flame { animation: flame 1s ease-in-out infinite; }
  .animate-pulse-slow { animation: pulse-slow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
`;

const StyleTag = () => <style>{style}</style>;

export default HypersonicLoader;