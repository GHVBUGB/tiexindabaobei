import { Home, MessageSquare, PlusCircle, Compass, User } from 'lucide-react';

interface BottomNavProps {
  currentPage: 'home' | 'message' | 'discover' | 'profile' | 'create';
  onPageChange: (page: 'home' | 'message' | 'discover' | 'profile' | 'create') => void;
}

export function BottomNav({ currentPage, onPageChange }: BottomNavProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black/40 backdrop-blur-md border-t border-white/10 px-6 py-2">
      <div className="flex items-center justify-between max-w-md mx-auto">
        <button
          onClick={() => onPageChange('home')}
          className="flex flex-col items-center gap-1"
        >
          <Home className={`w-6 h-6 ${currentPage === 'home' ? 'text-white' : 'text-gray-400'}`} />
          <span className={`text-xs ${currentPage === 'home' ? 'text-white' : 'text-gray-400'}`}>
            首页
          </span>
        </button>

        <button
          onClick={() => onPageChange('message')}
          className="flex flex-col items-center gap-1"
        >
          <MessageSquare className={`w-6 h-6 ${currentPage === 'message' ? 'text-white' : 'text-gray-400'}`} />
          <span className={`text-xs ${currentPage === 'message' ? 'text-white' : 'text-gray-400'}`}>
            消息
          </span>
        </button>

        <button 
          onClick={() => onPageChange('create')}
          className="flex flex-col items-center gap-1"
        >
          <div className="w-12 h-12 -mt-6 bg-gradient-to-br from-gray-600 to-gray-700 rounded-full flex items-center justify-center border-2 border-black/50">
            <PlusCircle className="w-7 h-7 text-white" />
          </div>
        </button>

        <button
          onClick={() => onPageChange('discover')}
          className="flex flex-col items-center gap-1"
        >
          <Compass className={`w-6 h-6 ${currentPage === 'discover' ? 'text-white' : 'text-gray-400'}`} />
          <span className={`text-xs ${currentPage === 'discover' ? 'text-white' : 'text-gray-400'}`}>
            发现
          </span>
        </button>

        <button
          onClick={() => onPageChange('profile')}
          className="flex flex-col items-center gap-1"
        >
          <User className={`w-6 h-6 ${currentPage === 'profile' ? 'text-white' : 'text-gray-400'}`} />
          <span className={`text-xs ${currentPage === 'profile' ? 'text-white' : 'text-gray-400'}`}>
            我的
          </span>
        </button>
      </div>
      
      {/* Home indicator */}
      <div className="flex justify-center mt-2">
        <div className="w-32 h-1 bg-white/80 rounded-full"></div>
      </div>
    </div>
  );
}
