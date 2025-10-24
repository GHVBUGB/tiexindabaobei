import { Settings, Award, Edit2 } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProfilePageProps {
  onOpenChat?: () => void;
}

export function ProfilePage({ onOpenChat }: ProfilePageProps) {
  const posts = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=400&fit=crop',
      views: 217,
      title: '谷雨夏',
      subtitle: '《从天堂坠到自己回来见这样一个…'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Status Bar */}
      <StatusBar />

      {/* Header Icons */}
      <div className="absolute top-14 right-4 flex items-center gap-4 z-20">
        <button className="p-2">
          <Award className="w-6 h-6 text-white" />
        </button>
        <button className="p-2">
          <Settings className="w-6 h-6 text-white" />
        </button>
      </div>

      <div className="pt-20 px-4">
        {/* Profile Header */}
        <div className="flex items-start gap-4 mb-6">
          <div className="w-20 h-20 rounded-2xl bg-gray-800 overflow-hidden flex-shrink-0">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex-1">
            <h2 className="mb-1">小星星4RuMzX5z</h2>
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <span>UID: 111638217</span>
              <button className="text-gray-500">📋</button>
            </div>
          </div>
        </div>

        {/* Bio Section */}
        <div className="mb-6">
          <button className="text-sm text-gray-400 mb-2">点击填写你的简介吧</button>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span>+ 补充个人资料</span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs text-gray-500">❤️ 我的都市</span>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex gap-8">
            <div className="text-center">
              <div className="mb-1">0</div>
              <div className="text-xs text-gray-400">订阅者</div>
            </div>
            <div className="text-center">
              <div className="mb-1">0</div>
              <div className="text-xs text-gray-400">订阅</div>
            </div>
            <div className="text-center">
              <div className="mb-1">0</div>
              <div className="text-xs text-gray-400">被连接</div>
            </div>
            <div className="text-center">
              <div className="mb-1">0</div>
              <div className="text-xs text-gray-400">被关注</div>
            </div>
          </div>
          
          <button className="p-2">
            <Edit2 className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Membership Card */}
        <div className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 rounded-xl p-4 mb-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10"></div>
          <div className="relative">
            <h3 className="mb-2">开通星月卡</h3>
            <div className="flex items-center gap-2 text-xs text-gray-300 mb-3">
              <span>无限聊天</span>
              <span>•</span>
              <span>更多高级回复</span>
              <span>•</span>
              <span>增强记忆</span>
              <span>•</span>
              <span>免广告</span>
            </div>
            <button className="px-6 py-2 bg-white/90 text-indigo-900 rounded-full text-sm">
              立即开通
            </button>
          </div>
        </div>

        {/* Feature Buttons */}
        <div className="flex gap-3 mb-6">
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-full text-sm">
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              🌙
            </div>
            <span>星穹笔记计划</span>
            <span className="px-2 py-0.5 bg-red-500 rounded-full text-xs">New</span>
          </button>

          <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-full text-sm">
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              📅
            </div>
            <span>星野周边</span>
            <span className="px-2 py-0.5 bg-red-500 rounded-full text-xs">New</span>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-8 mb-6 border-b border-gray-800">
          <button className="pb-3 border-b-2 border-white">橱窗</button>
          <button className="pb-3 text-gray-500">动态</button>
          <button className="pb-3 text-gray-500">橱窗</button>
        </div>

        {/* Stats Bar */}
        <div className="flex gap-6 mb-4 text-xs text-gray-400">
          <span>智能体 1</span>
          <span>故事 0</span>
          <span>时刻 0</span>
          <span>鲜聊 0</span>
          <span>记忆簿 0</span>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-3 gap-1 pb-8">
          {posts.map((post) => (
            <button
              key={post.id}
              onClick={onOpenChat}
              className="relative aspect-square bg-gray-900 rounded-lg overflow-hidden group"
            >
              <ImageWithFallback
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute bottom-2 left-2 flex items-center gap-1 text-white text-xs">
                <span>👁️</span>
                <span>{post.views}</span>
              </div>
              <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="text-xs mb-1">{post.title}</div>
                <div className="text-xs text-gray-300 truncate">{post.subtitle}</div>
              </div>
              <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <span className="text-xs">🎵</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
