import { ChevronLeft, ChevronRight } from 'lucide-react';
import { StatusBar } from './StatusBar';

interface MyDraftsPageProps {
  onBack?: () => void;
}

export function MyDraftsPage({ onBack }: MyDraftsPageProps) {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Status Bar */}
      <StatusBar />

      {/* Header */}
      <div className="fixed top-14 left-0 right-0 bg-black z-10 px-4 py-4 flex items-center">
        <button onClick={onBack} className="mr-4">
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <h1 className="flex-1 text-center text-lg">我的草稿 0/20</h1>
        <div className="w-6"></div>
      </div>

      {/* Main Content */}
      <div className="pt-32 px-4 flex flex-col items-center justify-center min-h-[calc(100vh-200px)]">
        {/* Empty State */}
        <div className="flex flex-col items-center">
          {/* Empty Box Icon */}
          <div className="relative w-32 h-32 mb-6">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-20 bg-gradient-to-b from-amber-700 to-amber-800 rounded-lg relative">
                {/* Box lid */}
                <div className="absolute -top-2 left-0 right-0 h-4 bg-gradient-to-b from-amber-600 to-amber-700 rounded-t-lg"></div>
                {/* Box shadow */}
                <div className="absolute inset-0 bg-black/20 rounded-lg"></div>
              </div>
            </div>
            {/* Rotating circle animation */}
            <div className="absolute inset-0 flex items-center justify-center animate-spin" style={{ animationDuration: '3s' }}>
              <div className="w-36 h-36 border-2 border-dashed border-amber-700/30 rounded-full"></div>
            </div>
          </div>

          <p className="text-gray-400 text-sm">没有可用的内容</p>
        </div>
      </div>

      {/* Bottom Notice */}
      <div className="fixed bottom-28 left-0 right-0 px-6 pb-4">
        <div className="text-gray-500 text-xs space-y-1">
          <p>• 目前草稿上限为 20，卸载或更换设备草稿将丢失。</p>
          <p>• 开通星月卡可存至 30 个草稿。</p>
          <button className="text-white flex items-center gap-1 mt-2">
            <span>立即升通！</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
