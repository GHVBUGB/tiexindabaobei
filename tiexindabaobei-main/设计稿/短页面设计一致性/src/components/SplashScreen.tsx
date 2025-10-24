import { useEffect } from 'react';

interface SplashScreenProps {
  onFinish?: () => void;
}

export function SplashScreen({ onFinish }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish?.();
    }, 2500);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden flex items-center justify-center">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="absolute inset-0 bg-gradient-radial from-[#E8D4A8]/10 via-transparent to-transparent animate-pulse"></div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-[#E8D4A8]/5 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-32 right-10 w-40 h-40 bg-[#E8D4A8]/5 rounded-full blur-3xl animate-float-delayed"></div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center animate-fade-in">
        {/* Logo Circle */}
        <div className="mb-8 relative">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#E8D4A8] to-[#C4A870] flex items-center justify-center shadow-2xl shadow-[#E8D4A8]/30 animate-scale-in">
            <div className="w-28 h-28 rounded-full bg-black flex items-center justify-center">
              <span className="text-5xl">✨</span>
            </div>
          </div>
          {/* Orbiting Ring */}
          <div className="absolute inset-0 rounded-full border-2 border-[#E8D4A8]/30 animate-spin-slow"></div>
          <div className="absolute inset-0 rounded-full border-2 border-[#E8D4A8]/20 animate-spin-reverse" style={{ animationDelay: '0.5s' }}></div>
        </div>

        {/* App Name */}
        <div className="text-center mb-4">
          <h1 className="text-5xl mb-2 bg-gradient-to-r from-[#E8D4A8] via-[#F5E6C8] to-[#E8D4A8] bg-clip-text text-transparent animate-shimmer">
            玥汐
          </h1>
          <p className="text-sm text-gray-400 tracking-widest animate-fade-in-delayed">
            AI 智能体社交平台
          </p>
        </div>

        {/* Loading Indicator */}
        <div className="mt-12 flex gap-2">
          <div className="w-2 h-2 rounded-full bg-[#E8D4A8]/80 animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-2 h-2 rounded-full bg-[#E8D4A8]/80 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 rounded-full bg-[#E8D4A8]/80 animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="absolute bottom-12 left-0 right-0 text-center animate-fade-in-slow">
        <p className="text-xs text-gray-500">探索无限可能的智能对话</p>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }
        @keyframes scale-in {
          0% { transform: scale(0); opacity: 0; }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes fade-in {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-delayed {
          0%, 30% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-slow {
          0%, 60% { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }
        .animate-scale-in {
          animation: scale-in 0.8s ease-out forwards;
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
          animation-delay: 0.5s;
          opacity: 0;
        }
        .animate-fade-in-delayed {
          animation: fade-in-delayed 1.5s ease-out forwards;
          opacity: 0;
        }
        .animate-fade-in-slow {
          animation: fade-in-slow 2s ease-out forwards;
          opacity: 0;
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-spin-reverse {
          animation: spin-reverse 15s linear infinite;
        }
        .animate-shimmer {
          background-size: 200% auto;
          animation: shimmer 3s linear infinite;
        }
      `}</style>
    </div>
  );
}
