import { ChevronLeft, ChevronRight, ChevronDown, Info } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { useState } from 'react';

interface CreateStoryPageProps {
  onBack?: () => void;
}

export function CreateStoryPage({ onBack }: CreateStoryPageProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [opening, setOpening] = useState('');

  return (
    <div className="min-h-screen bg-black text-white pb-32">
      {/* Status Bar */}
      <StatusBar />

      {/* Header */}
      <div className="fixed top-14 left-0 right-0 bg-black z-10 px-4 py-4 flex items-center border-b border-gray-900">
        <button onClick={onBack} className="mr-4">
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <h1 className="flex-1 text-center text-lg">创建故事</h1>
        <div className="w-6"></div>
      </div>

      {/* Main Content */}
      <div className="pt-28 px-4">
        {/* Story Script Section */}
        <div className="mb-6">
          <h3 className="text-white mb-4">故事剧情</h3>

          {/* Story Title */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <label className="text-white text-sm">故事标题</label>
              <span className="text-red-500">*</span>
            </div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="添加副情标题吧，最多十五个字"
              maxLength={15}
              className="w-full bg-gray-900 rounded-2xl px-5 py-4 text-white placeholder:text-gray-600 outline-none focus:ring-2 focus:ring-gray-700"
            />
          </div>

          {/* Story Description */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <label className="text-white text-sm">剧情描述</label>
              <span className="text-red-500">*</span>
            </div>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="添加你想象中的故事内容～"
              rows={5}
              className="w-full bg-gray-900 rounded-2xl px-5 py-4 text-white placeholder:text-gray-600 outline-none focus:ring-2 focus:ring-gray-700 resize-none"
            />
          </div>

          {/* Story Opening */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <label className="text-white text-sm">剧情开场白</label>
              <span className="text-red-500">*</span>
            </div>
            <textarea
              value={opening}
              onChange={(e) => setOpening(e.target.value)}
              placeholder="添加剧情开场白"
              rows={3}
              className="w-full bg-gray-900 rounded-2xl px-5 py-4 text-white placeholder:text-gray-600 outline-none focus:ring-2 focus:ring-gray-700 resize-none"
            />
          </div>
        </div>

        {/* Select Agent */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <label className="text-white text-sm">选择智能体</label>
            <span className="text-red-500">*</span>
          </div>
          <button className="w-full bg-gray-900 rounded-2xl px-5 py-4 flex items-center justify-between hover:bg-gray-800 transition-colors">
            <span className="text-gray-600 text-sm">添加</span>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Story Task */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <label className="text-white text-sm">剧情任务（选填）</label>
            <button className="w-4 h-4">
              <Info className="w-4 h-4 text-gray-500" />
            </button>
          </div>
          <button className="w-full bg-gray-900 rounded-2xl px-5 py-4 flex items-center justify-between hover:bg-gray-800 transition-colors">
            <span className="text-white text-sm">展开</span>
            <ChevronDown className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Bottom Button */}
      <div className="fixed bottom-6 left-0 right-0 px-4">
        <button className="w-full bg-gradient-to-r from-amber-700 to-amber-600 text-black py-4 rounded-full hover:from-amber-600 hover:to-amber-500 transition-colors text-center">
          下一步 创建故事图片
        </button>
      </div>
    </div>
  );
}
