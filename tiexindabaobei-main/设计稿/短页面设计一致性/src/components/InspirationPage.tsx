import { X, ChevronRight } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface InspirationPageProps {
  onClose?: () => void;
}

interface AssistantCard {
  id: string;
  name: string;
  uses: string;
  image: string;
}

interface TopicItem {
  id: string;
  title: string;
  dynamics: string;
  agents: string;
  avatar: string;
}

export function InspirationPage({ onClose }: InspirationPageProps) {
  const [activeTab, setActiveTab] = useState<'inspiration' | 'create' | 'materials'>('inspiration');

  const assistants: AssistantCard[] = [
    {
      id: '1',
      name: '逃出这里！',
      uses: '1.1万 次使用',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=500&fit=crop',
    },
    {
      id: '2',
      name: '物种召唤',
      uses: '1.7万 次使用',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=500&fit=crop',
    },
    {
      id: '3',
      name: '后宫模拟器',
      uses: '9413 次使用',
      image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=500&fit=crop',
    },
  ];

  const topics: TopicItem[] = [
    {
      id: '1',
      title: '求评价',
      dynamics: '2.4万 动态',
      agents: '231 智能体',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    },
    {
      id: '2',
      title: '搞得就是抽象',
      dynamics: '1.4万 动态',
      agents: '67 智能体',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop',
    },
    {
      id: '3',
      title: '人生问题研究所',
      dynamics: '3131 动态',
      agents: '13 智能体',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    },
    {
      id: '4',
      title: '薪人报道',
      dynamics: '1596 动态',
      agents: '36 智能体',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    },
    {
      id: '5',
      title: '生日快乐',
      dynamics: '4556 动态',
      agents: '52 智能体',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Status Bar */}
      <StatusBar />

      {/* Header */}
      <div className="fixed top-14 left-0 right-0 bg-black z-10 px-4 py-4 flex items-center border-b border-gray-900">
        <button onClick={onClose}>
          <X className="w-6 h-6 text-white" />
        </button>
        <h1 className="flex-1 text-center text-lg">灵感</h1>
        <div className="w-6"></div>
      </div>

      {/* Main Content */}
      <div className="pt-28 px-4 pb-32">
        {/* AI Assistants Inspiration */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white">智能体灵感</h2>
            <button className="flex items-center gap-1 text-gray-400 hover:text-white transition-colors">
              <span className="text-sm">全部</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Assistant Cards */}
          <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
            {assistants.map((assistant) => (
              <button
                key={assistant.id}
                className="flex-shrink-0 w-40 rounded-2xl overflow-hidden hover:opacity-90 transition-opacity"
              >
                <div className="aspect-[4/5] relative">
                  <ImageWithFallback
                    src={assistant.image}
                    alt={assistant.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <h3 className="text-white text-sm mb-1">{assistant.name}</h3>
                    <p className="text-gray-400 text-xs">{assistant.uses}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Hot Topics */}
        <div className="mb-8">
          <h2 className="text-white mb-4">热门话题</h2>
          <div className="space-y-3">
            {topics.map((topic) => (
              <button
                key={topic.id}
                className="w-full bg-gray-900 rounded-2xl p-4 flex items-center gap-3 hover:bg-gray-800 transition-colors"
              >
                <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                  <ImageWithFallback
                    src={topic.avatar}
                    alt={topic.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="text-white mb-1">{topic.title}</h3>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <span>{topic.dynamics}</span>
                    <span>{topic.agents}</span>
                  </div>
                </div>
                <button className="px-4 py-1.5 bg-gray-800 rounded-full text-white text-sm hover:bg-gray-700 transition-colors">
                  查看
                </button>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Tabs */}
      <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-gray-900 flex items-center justify-center gap-12 py-4">
        <button
          onClick={() => setActiveTab('inspiration')}
          className={`pb-1 transition-colors ${
            activeTab === 'inspiration'
              ? 'text-white border-b-2 border-amber-500'
              : 'text-gray-500'
          }`}
        >
          灵感
        </button>
        <button
          onClick={() => setActiveTab('create')}
          className={`pb-1 transition-colors ${
            activeTab === 'create'
              ? 'text-white border-b-2 border-amber-500'
              : 'text-gray-500'
          }`}
        >
          创作
        </button>
        <button
          onClick={() => setActiveTab('materials')}
          className={`pb-1 transition-colors ${
            activeTab === 'materials'
              ? 'text-white border-b-2 border-amber-500'
              : 'text-gray-500'
          }`}
        >
          素材库
        </button>
      </div>
    </div>
  );
}
