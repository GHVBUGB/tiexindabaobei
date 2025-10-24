import { ChevronLeft, ChevronRight, Video, Heart, ImageIcon } from 'lucide-react';
import { StatusBar } from './StatusBar';

interface CreateVideoPageProps {
  onBack?: () => void;
}

export function CreateVideoPage({ onBack }: CreateVideoPageProps) {
  return (
    <div className="min-h-screen bg-black text-white pb-32">
      {/* Status Bar */}
      <StatusBar />

      {/* Header */}
      <div className="fixed top-14 left-0 right-0 bg-black z-10 px-4 py-4 flex items-center border-b border-gray-900">
        <button onClick={onBack} className="mr-4">
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <h1 className="flex-1 text-center text-lg">创建视频</h1>
        <div className="w-6"></div>
      </div>

      {/* Main Content */}
      <div className="pt-28 px-4">
        {/* Usage Info */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-gray-400 text-sm">剩余次数</p>
            <p className="text-white text-xl">0</p>
          </div>
          <button className="flex items-center gap-1 text-gray-400 hover:text-white transition-colors">
            <span className="text-sm">创建历史</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Video Creation Options */}
        <div className="space-y-4">
          {/* Dynamic Background */}
          <button className="w-full bg-gray-900 rounded-3xl p-6 hover:bg-gray-800 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-white text-lg">动态背景</h3>
              <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center">
                <Video className="w-6 h-6 text-amber-500" />
              </div>
            </div>
            <p className="text-gray-400 text-sm text-left">
              给你和你聊天的智能体创建动态聊天背景
            </p>
          </button>

          {/* Moment */}
          <button className="w-full bg-gray-900 rounded-3xl p-6 hover:bg-gray-800 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-white text-lg">时刻</h3>
              <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-amber-500" />
              </div>
            </div>
            <p className="text-gray-400 text-sm text-left">
              让你的智能体动起来
            </p>
          </button>

          {/* Dynamic Wall */}
          <button className="w-full bg-gray-900 rounded-3xl p-6 hover:bg-gray-800 transition-colors relative">
            <div className="absolute top-4 right-4 w-2 h-2 bg-red-500 rounded-full"></div>
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-white text-lg">动态壁念</h3>
              <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center">
                <ImageIcon className="w-6 h-6 text-amber-500" />
              </div>
            </div>
            <p className="text-gray-400 text-sm text-left">
              创作更具动感、可被多人围观的壁念
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}
