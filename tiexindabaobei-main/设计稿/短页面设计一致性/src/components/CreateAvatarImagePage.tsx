import { ChevronLeft, Plus, Sparkles } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CreateAvatarImagePageProps {
  onBack?: () => void;
}

// Mock style images
const styleImages = [
  { id: 1, name: '漫画 II', url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=200', tag: 'New' },
  { id: 2, name: '主角', url: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=200', tag: '' },
  { id: 3, name: '质然', url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200', tag: 'New' },
  { id: 4, name: '黑童话', url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200', tag: '' },
  { id: 5, name: '经典', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200', tag: '' },
  { id: 6, name: '漫画', url: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=200', tag: '' },
  { id: 7, name: '云梦泽', url: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=200', tag: '' },
  { id: 8, name: '月青', url: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?w=200', tag: '' },
];

export function CreateAvatarImagePage({ onBack }: CreateAvatarImagePageProps) {
  const [selectedTab, setSelectedTab] = useState('精选');
  const [description, setDescription] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<number | null>(null);
  const [referenceType, setReferenceType] = useState<'face' | 'style'>('face');
  const [hasReference, setHasReference] = useState(false);

  const tabs = ['精选', '最近', '动漫', '可爱', '写实', '创意', '国风'];

  return (
    <div className="min-h-screen bg-black text-white pb-32">
      <style>{`
        .hide-scrollbar {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      {/* Status Bar */}
      <StatusBar />

      {/* Header */}
      <div className="fixed top-14 left-0 right-0 bg-black z-20 px-4 py-4 flex items-center">
        <button onClick={onBack} className="mr-4">
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <h1 className="flex-1 text-center">创建智能体形象</h1>
        <div className="w-6"></div>
      </div>

      {/* Main Content */}
      <div className="pt-28 pb-48">
        {/* Style Selection Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-1 px-4">
            <h2 className="text-white">添加画风</h2>
            <button className="text-gray-400 text-sm flex items-center gap-1">
              <span>全部</span>
              <ChevronLeft className="w-4 h-4 rotate-180" />
            </button>
          </div>
          <p className="text-xs text-gray-500 mb-3 px-4 text-[12px]">
            画风适用于所有性别，部分画风不能同时使用
          </p>

          {/* Tabs */}
          <div className="flex gap-2 mb-3 overflow-x-auto px-4 hide-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors flex-shrink-0 ${
                  selectedTab === tab
                    ? 'bg-white text-black'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Style Grid - Horizontal Scroll */}
          <div className="overflow-x-auto pl-4 hide-scrollbar">
            <div className="inline-grid grid-rows-2 grid-flow-col gap-2.5 pr-4">
              {styleImages.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setSelectedStyle(style.id)}
                  className={`relative rounded-xl overflow-hidden w-[88px] h-[88px] flex-shrink-0 ${
                    selectedStyle === style.id ? 'ring-2 ring-amber-500' : ''
                  }`}
                >
                  <ImageWithFallback
                    src={style.url}
                    alt={style.name}
                    className="w-full h-full object-cover"
                  />
                  {style.tag && (
                    <div className="absolute top-1 right-1 bg-orange-500 text-white text-[10px] px-1.5 py-0.5 rounded-md">
                      {style.tag}
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent px-2 py-1">
                    <span className="text-white text-[11px]">{style.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="mb-6 px-4">
          <h2 className="text-white mb-3">形象描述</h2>
          <div className="relative">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="（可选）添加形象的详细描述，如五官、动作、服饰、背景等"
              rows={4}
              className="w-full bg-gray-800 rounded-2xl px-4 py-3 text-[rgb(253,236,236)] placeholder:text-gray-500 outline-none focus:ring-2 focus:ring-gray-700 resize-none"
            />
            <button className="absolute bottom-3 right-3 text-amber-500 flex items-center gap-1 text-sm">
              <Sparkles className="w-4 h-4" />
              <span>自动润色</span>
            </button>
          </div>
        </div>

        {/* Reference Image Section */}
        <div className="mb-6 px-4">
          <h2 className="text-white mb-3">形象参考图</h2>
          
          <div className="space-y-4">
            {/* Reference Image Placeholder */}
            <button 
              className="relative w-full border-2 border-dashed border-amber-700/60 rounded-2xl py-16 flex flex-col items-center justify-center gap-3 hover:border-amber-600/80 transition-colors overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-gray-700 bg-[rgba(147,26,26,0)]"></div>
              <Plus className="w-8 h-8 text-gray-400 relative z-10" />
              <p className="text-sm text-gray-400 text-center relative z-10">
                （可选）将某个人的参考图生成基础形象
              </p>
            </button>

            {/* Reference Type Selection */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setReferenceType('face')}
                className="flex items-center gap-2"
              >
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  referenceType === 'face' 
                    ? 'border-amber-500 bg-amber-500' 
                    : 'border-gray-600'
                }`}>
                  {referenceType === 'face' && (
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  )}
                </div>
                <span className="text-white text-sm">作为脸部参考</span>
              </button>
              <button
                onClick={() => setReferenceType('style')}
                className="flex items-center gap-2"
              >
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  referenceType === 'style' 
                    ? 'border-amber-500 bg-amber-500' 
                    : 'border-gray-600'
                }`}>
                  {referenceType === 'style' && (
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  )}
                </div>
                <span className="text-white text-sm">作为画风参考</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 px-5 pb-8 pt-4 bg-gradient-to-t from-black via-black to-transparent bg-[rgba(235,51,51,0)]">
        <button className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-[rgb(192,118,21)] rounded-full hover:from-purple-500 hover:to-blue-500 transition-colors text-center shadow-lg shadow-purple-500/30">
          生成图片
        </button>
      </div>
    </div>
  );
}
