import { Search, ChevronRight, Lock, ChevronDown } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { ImageWithFallback } from './figma/ImageWithFallback';
import bannerImage from 'figma:asset/e3582bdf53331b921d323d794018668390af347a.png';
import { useState } from 'react';

export function DiscoverPage() {
  const [activeTab, setActiveTab] = useState('精选');

  const characters = [
    {
      id: 1,
      name: '茉莉娜',
      image: 'https://images.unsplash.com/photo-1697059172415-f1e08f9151bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltZSUyMGNoYXJhY3RlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDY1ODUxOXww&ixlib=rb-4.1.0&q=80&w=400',
    },
    {
      id: 2,
      name: '宋峻纯',
      image: 'https://images.unsplash.com/photo-1760578247202-af5180e23044?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwYXJ0JTIwY2hhcmFjdGVyfGVufDF8fHx8MTc2MDY4NjQ2N3ww&ixlib=rb-4.1.0&q=80&w=400',
    },
    {
      id: 3,
      name: '商池州',
      image: 'https://images.unsplash.com/photo-1700605295478-2478ac29d2ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3RpYyUyMHBvcnRyYWl0JTIwaWxsdXN0cmF0aW9ufGVufDF8fHx8MTc2MDY4NjQ2OHww&ixlib=rb-4.1.0&q=80&w=400',
    },
    {
      id: 4,
      name: '艾琳',
      image: 'https://images.unsplash.com/photo-1697059172415-f1e08f9151bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltZSUyMGNoYXJhY3RlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MDY1ODUxOXww&ixlib=rb-4.1.0&q=80&w=400',
    },
  ];

  const artworks = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1697059172415-f1e08f9151bb?w=400&h=500&fit=crop',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1760578247202-af5180e23044?w=400&h=500&fit=crop',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1700605295478-2478ac29d2ec?w=400&h=500&fit=crop',
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1697059172415-f1e08f9151bb?w=400&h=500&fit=crop',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      {/* Status Bar */}
      <StatusBar />

      <div className="pt-14 px-4">
        {/* Location and Search Bar */}
        <div className="mb-4 flex items-center gap-2">
          <button className="flex items-center gap-1 text-white flex-shrink-0">
            <span>北京</span>
            <ChevronDown className="w-4 h-4" />
          </button>
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="哪吒"
              className="w-full bg-gray-900/50 rounded-full pl-12 pr-4 py-3 text-sm outline-none placeholder:text-gray-500"
            />
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <button className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 rounded-2xl p-4 text-left relative overflow-hidden border border-gray-800">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <span className="text-lg">💎</span>
              </div>
              <span>钻石榜</span>
            </div>
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-7 h-7 rounded-full bg-gray-700 border-2 border-gray-800 overflow-hidden">
                  <ImageWithFallback
                    src={`https://images.unsplash.com/photo-${1535713875002 + i}-d1d0cf377fde?w=50&h=50&fit=crop`}
                    alt={`Avatar ${i}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
            <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          </button>

          <button className="bg-gradient-to-br from-[#3D2F1F] to-[#2A1F14] rounded-2xl p-4 text-left relative overflow-hidden border border-[#E8D4A8]/30">
            <div className="flex items-center gap-2 mb-1">
              <Lock className="w-5 h-5 text-[#E8D4A8]" />
              <span>星野市集</span>
            </div>
            <span className="inline-block px-2 py-0.5 bg-[#E8D4A8]/20 text-[#E8D4A8] rounded text-xs mb-2">Beta</span>
            <p className="text-xs text-gray-400">海量精品星念</p>
            <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-6 mb-4 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('精选')}
            className={`pb-2 whitespace-nowrap flex items-center gap-1 ${
              activeTab === '精选' ? 'text-white border-b-2 border-[#E8D4A8]' : 'text-gray-500'
            }`}
          >
            <span>精选</span>
            <span className="text-red-500">🔥</span>
          </button>
          <button
            onClick={() => setActiveTab('FM专栏')}
            className={`pb-2 whitespace-nowrap flex items-center gap-1 ${
              activeTab === 'FM专栏' ? 'text-white border-b-2 border-[#E8D4A8]' : 'text-gray-500'
            }`}
          >
            <span>FM专栏</span>
            <span className="px-2 py-0.5 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded text-xs">New</span>
          </button>
          <button
            onClick={() => setActiveTab('同人')}
            className={`pb-2 whitespace-nowrap ${
              activeTab === '同人' ? 'text-white border-b-2 border-[#E8D4A8]' : 'text-gray-500'
            }`}
          >
            同人
          </button>
          <button
            onClick={() => setActiveTab('趣味')}
            className={`pb-2 whitespace-nowrap ${
              activeTab === '趣味' ? 'text-white border-b-2 border-[#E8D4A8]' : 'text-gray-500'
            }`}
          >
            趣味
          </button>
          <button
            onClick={() => setActiveTab('工具')}
            className={`pb-2 whitespace-nowrap ${
              activeTab === '工具' ? 'text-white border-b-2 border-[#E8D4A8]' : 'text-gray-500'
            }`}
          >
            工具
          </button>
        </div>

        {/* Featured Banner */}
        <div className="mb-5">
          <h3 className="mb-3 text-sm">星途礼记-实体定制上线</h3>
          <div className="relative rounded-2xl overflow-hidden">
            <ImageWithFallback
              src={bannerImage}
              alt="星途礼记实体定制"
              className="w-full h-48 object-cover"
            />
            <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm rounded-full px-3 py-1">
              <span className="text-xs">⏱️ 697</span>
            </div>
          </div>
        </div>

        {/* Topic Section: Flowers and Teenagers */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-lg">#</span>
              <span>🌺花儿与少年们</span>
              <ChevronRight className="w-4 h-4 text-gray-500" />
            </div>
            <span className="text-xs text-gray-500">241.9万参与</span>
          </div>
          <p className="text-sm text-gray-400 mb-3">出发！我的神仙阵容！</p>
          
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {characters.map((character) => (
              <div key={character.id} className="flex-shrink-0 w-28">
                <div className="relative rounded-2xl overflow-hidden mb-2 aspect-[3/4]">
                  <ImageWithFallback
                    src={character.image}
                    alt={character.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-2 left-2 right-2">
                    <p className="text-sm truncate">{character.name}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Topic Section: New Art Style */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-lg">#</span>
              <span>💥全新画风惊喜上线</span>
              <ChevronRight className="w-4 h-4 text-gray-500" />
            </div>
            <span className="text-xs text-gray-500">69.2万参与</span>
          </div>
          <p className="text-sm text-gray-400 mb-3">「漫画」「原然」画风星念上线！</p>
          
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {artworks.map((artwork) => (
              <div key={artwork.id} className="flex-shrink-0 w-32">
                <div className="relative rounded-2xl overflow-hidden aspect-[3/4]">
                  <ImageWithFallback
                    src={artwork.image}
                    alt="Artwork"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
