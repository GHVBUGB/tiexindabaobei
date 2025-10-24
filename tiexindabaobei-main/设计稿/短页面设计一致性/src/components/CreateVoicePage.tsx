import { ChevronLeft, ChevronDown, BarChart3, Plus } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { useState } from 'react';

interface CreateVoicePageProps {
  onBack?: () => void;
}

interface VoiceItem {
  id: string;
  name: string;
  gender: string;
  age: string;
  tone: string;
}

export function CreateVoicePage({ onBack }: CreateVoicePageProps) {
  const [activeTab, setActiveTab] = useState<'official' | 'my'>('official');
  const [selectedGender, setSelectedGender] = useState<'all' | 'male' | 'female'>('all');

  const voices: VoiceItem[] = [
    { id: '1', name: '少年英音', gender: '男', age: '少年', tone: '英气' },
    { id: '2', name: '科技学者', gender: '男', age: '成年', tone: '沉稳' },
    { id: '3', name: '娇俏甜心', gender: '女', age: '少年', tone: '灵萌' },
    { id: '4', name: '元气少女', gender: '女', age: '青年', tone: '元气' },
    { id: '5', name: '知性学姐', gender: '女', age: '青年', tone: '知性' },
    { id: '6', name: '霸张小姐', gender: '女', age: '青年', tone: '自信' },
  ];

  const filteredVoices = voices.filter(voice => {
    if (selectedGender === 'all') return true;
    if (selectedGender === 'male') return voice.gender === '男';
    if (selectedGender === 'female') return voice.gender === '女';
    return true;
  });

  return (
    <div className="min-h-screen bg-black text-white pb-32">
      {/* Status Bar */}
      <StatusBar />

      {/* Header */}
      <div className="fixed top-14 left-0 right-0 bg-black z-10 px-4 py-4 flex items-center border-b border-gray-900">
        <button onClick={onBack} className="mr-4">
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <h1 className="flex-1 text-center text-lg">创建声音素材</h1>
        <div className="w-6"></div>
      </div>

      {/* Main Content */}
      <div className="pt-28 px-4">
        {/* Voice Input Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white">智能体声音</h3>
            <button className="text-amber-500 text-sm">编辑文本</button>
          </div>
          <div className="bg-gray-900 rounded-2xl px-5 py-4">
            <p className="text-gray-600 text-sm">从音色库添加音色试音吧</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center justify-center gap-8 mb-6">
          <button
            onClick={() => setActiveTab('official')}
            className={`pb-2 transition-colors ${
              activeTab === 'official'
                ? 'text-white border-b-2 border-amber-500'
                : 'text-gray-500'
            }`}
          >
            官方音色库
          </button>
          <button
            onClick={() => setActiveTab('my')}
            className={`pb-2 transition-colors ${
              activeTab === 'my'
                ? 'text-white border-b-2 border-amber-500'
                : 'text-gray-500'
            }`}
          >
            我的素材
          </button>
        </div>

        {activeTab === 'official' ? (
          <>
            {/* Filters */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSelectedGender('all')}
                  className={`px-4 py-2 rounded-full text-sm transition-colors ${
                    selectedGender === 'all'
                      ? 'bg-amber-600 text-white'
                      : 'bg-gray-900 text-gray-400'
                  }`}
                >
                  全部性别
                </button>
                <button
                  onClick={() => setSelectedGender('male')}
                  className={`px-4 py-2 rounded-full text-sm transition-colors ${
                    selectedGender === 'male'
                      ? 'bg-amber-600 text-white'
                      : 'bg-gray-900 text-gray-400'
                  }`}
                >
                  男
                </button>
                <button
                  onClick={() => setSelectedGender('female')}
                  className={`px-4 py-2 rounded-full text-sm transition-colors ${
                    selectedGender === 'female'
                      ? 'bg-amber-600 text-white'
                      : 'bg-gray-900 text-gray-400'
                  }`}
                >
                  女
                </button>
              </div>
              <button className="flex items-center gap-1 text-gray-400">
                <span className="text-sm">全部年龄</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {/* Voice List */}
            <div className="space-y-3 mb-24">
              {filteredVoices.map((voice) => (
                <div
                  key={voice.id}
                  className="bg-gray-900 rounded-2xl p-4 flex items-center gap-4"
                >
                  <BarChart3 className="w-10 h-10 text-amber-500 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white mb-1">{voice.name}</h4>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-0.5 bg-gray-800 rounded text-xs text-gray-400">
                        {voice.gender}
                      </span>
                      <span className="px-2 py-0.5 bg-gray-800 rounded text-xs text-gray-400">
                        {voice.age}
                      </span>
                      <span className="px-2 py-0.5 bg-gray-800 rounded text-xs text-gray-400">
                        {voice.tone}
                      </span>
                    </div>
                  </div>
                  <button className="flex-shrink-0 w-8 h-8 flex items-center justify-center">
                    <Plus className="w-5 h-5 text-white" />
                  </button>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* My Materials Tab */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              <button className="bg-gray-900 rounded-2xl px-6 py-4 flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors">
                <Plus className="w-5 h-5 text-amber-500" />
                <span className="text-white">生成音色</span>
              </button>
              <button className="bg-gray-900 rounded-2xl px-6 py-4 flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors">
                <Plus className="w-5 h-5 text-amber-500" />
                <span className="text-white">复刻音色</span>
              </button>
            </div>

            {/* Empty State */}
            <div className="flex flex-col items-center justify-center py-32">
              <div className="w-24 h-24 mb-6 opacity-30">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="35" y="35" width="30" height="30" rx="4" fill="#8B7355" />
                  <circle cx="50" cy="50" r="45" stroke="#8B7355" strokeWidth="2" strokeDasharray="4 4" />
                </svg>
              </div>
              <p className="text-gray-500 text-sm">这里空空的</p>
            </div>
          </>
        )}
      </div>

      {/* Bottom Button */}
      <div className="fixed bottom-6 left-0 right-0 px-4">
        <button className="w-full bg-gradient-to-r from-amber-700 to-amber-600 text-black py-4 rounded-full hover:from-amber-600 hover:to-amber-500 transition-colors text-center">
          完成
        </button>
      </div>
    </div>
  );
}
