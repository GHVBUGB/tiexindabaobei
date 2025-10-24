import { ChevronLeft, Volume2, Plus } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { useState } from 'react';

interface VoiceSettingsPageProps {
  onBack: () => void;
}

export function VoiceSettingsPage({ onBack }: VoiceSettingsPageProps) {
  const [activeTab, setActiveTab] = useState<'official' | 'my'>('official');
  const [genderFilter, setGenderFilter] = useState('全部性别');
  const [ageFilter, setAgeFilter] = useState('全部年龄');

  const voices = [
    {
      id: 1,
      name: '少年英言',
      gender: '男',
      tags: ['少年', '英气'],
    },
    {
      id: 2,
      name: '科技学者',
      gender: '男',
      tags: ['成年', '沉稳'],
    },
    {
      id: 3,
      name: '娇俏甜心',
      gender: '女',
      tags: ['少年', '灵萌'],
    },
    {
      id: 4,
      name: '元气少女',
      gender: '女',
      tags: ['青年', '元气'],
    },
    {
      id: 5,
      name: '知性学姐',
      gender: '女',
      tags: ['青年', '知性'],
    },
    {
      id: 6,
      name: '霸张小姐',
      gender: '女',
      tags: ['青年', '自信'],
    },
  ];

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
          <h1 className="absolute left-1/2 -translate-x-1/2">设置智能体声音</h1>
          <div className="w-6"></div>
        </div>
      </div>

      <div className="pt-28 px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-white">智能体声音</span>
          <span className="text-[#E8D4A8] text-sm">生成定制音色</span>
        </div>

        <p className="text-gray-500 text-sm mb-6">从音色库添加音色背景吧</p>

        {/* Tabs */}
        <div className="flex items-center mb-4 border-b border-gray-800">
          <button
            onClick={() => setActiveTab('official')}
            className={`flex-1 pb-3 relative ${
              activeTab === 'official' ? 'text-white' : 'text-gray-500'
            }`}
          >
            官方音色库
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
            我的素材
            {activeTab === 'my' && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-0.5 bg-[#E8D4A8]"></div>
            )}
          </button>
        </div>

        {/* Official Library Tab */}
        {activeTab === 'official' && (
          <>
            {/* Filters */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setGenderFilter('全部性别')}
                  className={`px-3 py-1 rounded-full text-sm ${
                    genderFilter === '全部性别' ? 'text-[#E8D4A8]' : 'text-gray-500'
                  }`}
                >
                  全部性别
                </button>
                <button
                  onClick={() => setGenderFilter('男')}
                  className={`px-3 py-1 rounded-full text-sm ${
                    genderFilter === '男' ? 'text-[#E8D4A8]' : 'text-gray-500'
                  }`}
                >
                  男
                </button>
                <button
                  onClick={() => setGenderFilter('女')}
                  className={`px-3 py-1 rounded-full text-sm ${
                    genderFilter === '女' ? 'text-[#E8D4A8]' : 'text-gray-500'
                  }`}
                >
                  女
                </button>
              </div>
              <button className="flex items-center gap-1 text-sm text-gray-400">
                <span>{ageFilter}</span>
                <span>▼</span>
              </button>
            </div>

            {/* Voice List */}
            <div className="space-y-4 pb-32">
              {voices.map((voice) => (
                <div
                  key={voice.id}
                  className="flex items-center gap-4 bg-gray-900/30 rounded-xl p-4"
                >
                  <Volume2 className="w-5 h-5 text-[#E8D4A8]" />
                  <div className="flex-1">
                    <div className="mb-2">{voice.name}</div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-gray-800 rounded text-xs text-gray-400">
                        {voice.gender}
                      </span>
                      {voice.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-0.5 bg-gray-800 rounded text-xs text-gray-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button className="p-2">
                    <Plus className="w-5 h-5 text-white" />
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {/* My Materials Tab */}
        {activeTab === 'my' && (
          <div className="pb-32">
            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              <button className="bg-gray-900/50 rounded-xl p-6 text-center border border-gray-800">
                <Plus className="w-6 h-6 text-[#E8D4A8] mx-auto mb-2" />
                <span className="text-[#E8D4A8] text-sm">生成音色</span>
              </button>
              <button className="bg-gray-900/50 rounded-xl p-6 text-center border border-gray-800">
                <Plus className="w-6 h-6 text-[#E8D4A8] mx-auto mb-2" />
                <span className="text-[#E8D4A8] text-sm">复刻音色</span>
              </button>
            </div>

            {/* Empty State */}
            <div className="flex flex-col items-center justify-center py-24">
              <div className="w-24 h-24 mb-4 relative">
                <div className="w-full h-full rounded-2xl bg-gradient-to-br from-[#E8D4A8]/20 to-[#E8D4A8]/10 flex items-center justify-center relative">
                  <div className="absolute inset-0 rounded-2xl border-2 border-[#E8D4A8]/30"></div>
                  <div className="w-12 h-8 bg-[#E8D4A8]/50 rounded"></div>
                  <div className="absolute -top-2 -right-2 w-8 h-8">
                    <div className="w-full h-full rounded-full border-2 border-[#E8D4A8]/30 relative">
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#E8D4A8]/20 to-transparent animate-spin" style={{ animationDuration: '3s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-gray-500 text-sm">这里空空的</p>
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
