import { MessageCircle, Plus, Home, MessageSquare, PlusCircle, Compass, User, Sparkles, Bot } from 'lucide-react';
import { useState } from 'react';

interface BottomSectionProps {
  currentPage: 'home' | 'message' | 'discover' | 'profile' | 'create' | 'assistant' | 'chat';
  onPageChange: (page: 'home' | 'message' | 'discover' | 'profile' | 'create' | 'assistant' | 'chat') => void;
  showInput?: boolean;
  hideNav?: boolean;
}

export function BottomSection({ currentPage, onPageChange, showInput = false, hideNav = false }: BottomSectionProps) {
  const [isInputFocused, setIsInputFocused] = useState(false);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30">
      {/* Comment Input Box - Only show on home page */}
      {showInput && (
        <div className="px-4 pb-3">
          <div className="bg-[#2a2a2a]/95 backdrop-blur-md rounded-full px-4 py-2.5 flex items-center gap-3 shadow-xl">
            <input
              type="text"
              placeholder="发送消息给智慧体"
              className="flex-1 bg-transparent outline-none text-white placeholder:text-gray-500 text-sm"
              onFocus={() => setIsInputFocused(true)}
              onBlur={() => setIsInputFocused(false)}
            />
            <button className="flex-shrink-0">
              <div className="text-xl">😊</div>
            </button>
            <button className="flex-shrink-0">
              <Plus className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      {!hideNav && (
        <div className="bg-transparent px-6 py-2">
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
              onClick={() => onPageChange('assistant')}
              className="flex flex-col items-center gap-1"
            >
              <div className={`w-12 h-12 -mt-6 rounded-full flex items-center justify-center border-2 border-black/50 ${
                currentPage === 'assistant' 
                  ? 'bg-gradient-to-br from-purple-600 to-blue-600' 
                  : 'bg-gradient-to-br from-gray-600 to-gray-700'
              }`}>
                <Sparkles className="w-7 h-7 text-white" />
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
      )}
    </div>
  );
}
