import { ChevronLeft, Music, Play, Plus, Search } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { useState } from 'react';

interface ChatBackgroundMusicPageProps {
  onBack: () => void;
}

export function ChatBackgroundMusicPage({ onBack }: ChatBackgroundMusicPageProps) {
  const [activeTab, setActiveTab] = useState<'official' | 'my'>('official');
  const [categoryFilter, setCategoryFilter] = useState('全部分类');

  const musicTracks = [
    {
      id: 1,
      name: '星河漫步',
      category: '氛围',
      duration: '3:25',
      tags: ['放松', '治愈'],
    },
    {
      id: 2,
      name: '午后时光',
      category: '轻音乐',
      duration: '2:48',
      tags: ['温馨', '舒缓'],
    },
    {
      id: 3,
      name: '城市夜景',
      category: '电子',
      duration: '4:12',
      tags: ['现代', '都市'],
    },
    {
      id: 4,
      name: '梦境旅程',
      category: '氛围',
      duration: '5:30',
      tags: ['梦幻', '空灵'],
    },
    {
      id: 5,
      name: '晨曦微光',
      category: '古风',
      duration: '3:56',
      tags: ['清新', '唯美'],
    },
    {
      id: 6,
      name: '星野物语',
      category: '钢琴',
      duration: '4:05',
      tags: ['纯音乐', '优雅'],
    },
  ];

  const categories = ['全部分类', '氛围', '轻音乐', '电子', '古风', '钢琴'];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Status Bar */}
      <StatusBar />

      {/* Header */}
      <div className="fixed top-0 left-0 right-0 bg-black z-30 pt-14 pb-4 px-4 border-b border-gray-800">
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="p-2 -ml-2">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="absolute left-1/2 -translate-x-1/2">聊天背景音乐</h1>
          <div className="w-6"></div>
        </div>
      </div>

      <div className="pt-28 px-4">
        {/* Search Bar */}
        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="搜索背景音乐"
              className="w-full bg-gray-900/50 rounded-full pl-12 pr-4 py-3 text-sm outline-none placeholder:text-gray-500"
            />
          </div>
        </div>

        {/* Section Header */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-white">背景音乐</span>
          <span className="text-[#E8D4A8] text-sm">上传音乐</span>
        </div>

        <p className="text-gray-500 text-sm mb-6">为聊天添加氛围背景音乐</p>

        {/* Tabs */}
        <div className="flex items-center mb-4 border-b border-gray-800">
          <button
            onClick={() => setActiveTab('official')}
            className={`flex-1 pb-3 relative ${
              activeTab === 'official' ? 'text-white' : 'text-gray-500'
            }`}
          >
            官方音乐库
            {activeTab === 'official' && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-0.5 bg-[#E8D4A8]"></div>
            )}
          </button>
          <button
            onClick={() => setActiveTab('my')}
            className={`flex-1 pb-3 relative ${
              activeTab === 'my' ? 'text-white' : 'text-gray-500'
            }`}
          >
            我的音乐
            {activeTab === 'my' && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-0.5 bg-[#E8D4A8]"></div>
            )}
          </button>
        </div>

        {/* Official Library Tab */}
        {activeTab === 'official' && (
          <>
            {/* Category Filters */}
            <div className="flex items-center gap-3 mb-6 overflow-x-auto no-scrollbar pb-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setCategoryFilter(category)}
                  className={`px-4 py-1.5 rounded-full text-sm whitespace-nowrap ${
                    categoryFilter === category
                      ? 'bg-[#E8D4A8]/20 text-[#E8D4A8] border border-[#E8D4A8]'
                      : 'bg-gray-900/50 text-gray-400 border border-gray-800'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Music List */}
            <div className="space-y-3 pb-32">
              {musicTracks.map((track) => (
                <div
                  key={track.id}
                  className="flex items-center gap-4 bg-gray-900/30 rounded-xl p-4"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#E8D4A8]/30 to-[#E8D4A8]/10 flex items-center justify-center flex-shrink-0">
                    <Music className="w-6 h-6 text-[#E8D4A8]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="truncate">{track.name}</span>
                      <span className="text-xs text-gray-500">{track.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-gray-800 rounded text-xs text-gray-400">
                        {track.category}
                      </span>
                      {track.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-0.5 bg-gray-800 rounded text-xs text-gray-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button className="p-2 flex-shrink-0">
                    <Play className="w-5 h-5 text-white" />
                  </button>
                  <button className="p-2 flex-shrink-0">
                    <Plus className="w-5 h-5 text-white" />
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {/* My Music Tab */}
        {activeTab === 'my' && (
          <div className="pb-32">
            {/* Upload Button */}
            <div className="mb-8">
              <button className="w-full bg-gray-900/50 rounded-xl p-6 text-center border border-gray-800 border-dashed">
                <Plus className="w-8 h-8 text-[#E8D4A8] mx-auto mb-2" />
                <span className="text-[#E8D4A8] text-sm">上传我的音乐</span>
                <p className="text-xs text-gray-500 mt-2">支持 MP3、WAV 格式，最大 10MB</p>
              </button>
            </div>

            {/* Empty State */}
            <div className="flex flex-col items-center justify-center py-24">
              <div className="w-24 h-24 mb-4 relative">
                <div className="w-full h-full rounded-2xl bg-gradient-to-br from-[#E8D4A8]/20 to-[#E8D4A8]/10 flex items-center justify-center relative">
                  <Music className="w-12 h-12 text-[#E8D4A8]/50" />
                  <div className="absolute -top-2 -right-2 w-8 h-8">
                    <div className="w-full h-full rounded-full border-2 border-[#E8D4A8]/30 relative">
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#E8D4A8]/20 to-transparent"></div>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-gray-500 text-sm">暂无音乐</p>
              <p className="text-gray-600 text-xs mt-2">上传你喜欢的背景音乐吧</p>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Button */}
      <div className="fixed bottom-8 left-4 right-4">
        <button
          onClick={onBack}
          className="w-full bg-gradient-to-r from-[#8B7355] to-[#6B5644] text-white py-4 rounded-full"
        >
          完成
        </button>
      </div>
    </div>
  );
}
