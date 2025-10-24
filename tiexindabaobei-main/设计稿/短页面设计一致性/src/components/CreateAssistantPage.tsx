import { ChevronLeft, ChevronRight, Plus, HelpCircle } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { useState } from 'react';

interface CreateAssistantPageProps {
  onBack?: () => void;
  onCreateAvatar?: () => void;
}

export function CreateAssistantPage({ onBack, onCreateAvatar }: CreateAssistantPageProps) {
  const [nickname, setNickname] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | 'other'>('male');
  const [personality, setPersonality] = useState('');
  const [introduction, setIntroduction] = useState('');
  const [opening, setOpening] = useState('');
  const [showVoiceSection, setShowVoiceSection] = useState(true);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showAvatarSheet, setShowAvatarSheet] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white pb-32">
      {/* Status Bar */}
      <StatusBar />

      {/* Header */}
      <div className="fixed top-14 left-0 right-0 bg-black z-10 px-4 py-4 flex items-center border-b border-gray-900">
        <button onClick={onBack} className="mr-4">
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <h1 className="flex-1 text-center">创建智能体</h1>
        <div className="w-6"></div>
      </div>

      {/* Main Content */}
      <div className="pt-28 px-5 pb-48 space-y-6">
        {/* Avatar Upload Area */}
        <button 
          onClick={() => setShowAvatarSheet(true)}
          className="w-full border-2 border-dashed border-gray-700 rounded-3xl py-20 flex flex-col items-center justify-center gap-3 hover:border-gray-600 transition-colors"
        >
          <Plus className="w-8 h-8 text-gray-500" />
          <span className="text-sm text-gray-500">点击设定Ta的容貌、<br/>形象</span>
        </button>

        {/* Divider */}
        <div className="h-px bg-gray-800"></div>

        {/* Voice Section - Collapsible */}
        <div>
          <button 
            onClick={() => setShowVoiceSection(!showVoiceSection)}
            className="flex items-center gap-2 mb-4"
          >
            <Plus className="w-4 h-4 text-white" />
            <span className="text-white">智能体声音</span>
          </button>
          
          {showVoiceSection && (
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between px-5 py-4 bg-gray-900/80 rounded-2xl hover:bg-gray-800/80 transition-colors">
                <div className="flex items-center gap-2">
                  <span className="text-white">智能体声音</span>
                  <span className="text-red-500">*</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <span className="text-sm">添加声音</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </button>

              <button className="w-full flex items-center justify-between px-5 py-4 bg-gray-900/80 rounded-2xl hover:bg-gray-800/80 transition-colors">
                <span className="text-white">聊天背景音乐</span>
                <div className="flex items-center gap-2 text-gray-400">
                  <span className="text-sm">选择音乐</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </button>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-800"></div>

        {/* AI Character Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Plus className="w-4 h-4 text-white" />
              <span className="text-white">智能体人设</span>
            </div>
            <button className="flex items-center gap-1 text-amber-600 text-sm">
              <span>✏️</span>
              <span>自动生成</span>
            </button>
          </div>

          <div className="space-y-5">
            {/* Nickname */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <label className="text-white">昵称</label>
                <span className="text-red-500">*</span>
              </div>
              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="给你的智能体命名"
                className="w-full bg-gray-900/80 rounded-2xl px-5 py-4 text-white placeholder:text-gray-600 outline-none focus:ring-2 focus:ring-gray-700"
              />
            </div>

            {/* Gender */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <label className="text-white">性别（不可二次更改）</label>
                <span className="text-red-500">*</span>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setGender('male')}
                  className={`flex-1 py-3 rounded-2xl transition-colors ${
                    gender === 'male' 
                      ? 'bg-gray-700 text-white' 
                      : 'bg-gray-900/50 text-gray-500'
                  }`}
                >
                  男
                </button>
                <button
                  onClick={() => setGender('female')}
                  className={`flex-1 py-3 rounded-2xl transition-colors ${
                    gender === 'female' 
                      ? 'bg-gray-700 text-white' 
                      : 'bg-gray-900/50 text-gray-500'
                  }`}
                >
                  女
                </button>
                <button
                  onClick={() => setGender('other')}
                  className={`flex-1 py-3 rounded-2xl transition-colors ${
                    gender === 'other' 
                      ? 'bg-gray-700 text-white' 
                      : 'bg-gray-900/50 text-gray-500'
                  }`}
                >
                  其他
                </button>
              </div>
            </div>

            {/* Story Plot */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <label className="text-white">故事剧情</label>
                  <span className="text-red-500">*</span>
                </div>
                <button className="text-amber-600 text-sm">更新</button>
              </div>
              <p className="text-xs text-gray-500 mb-2">
                描述智能体所处的故事背景、世界观、剧情走向等
              </p>
              <textarea
                value={personality}
                onChange={(e) => setPersonality(e.target.value)}
                placeholder="描述智能体的故事背景、世界观、情节发展等信息..."
                rows={5}
                className="w-full bg-gray-900/80 rounded-2xl px-5 py-4 text-white placeholder:text-gray-600 outline-none focus:ring-2 focus:ring-gray-700 resize-none"
              />
            </div>

            {/* AI Character Setting */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <label className="text-white">智能体人设设定</label>
                  <span className="text-red-500">*</span>
                </div>
                <button className="text-amber-600 text-sm">更新</button>
              </div>
              <p className="text-xs text-gray-500 mb-2">
                详细描述智能体的性格、身份、���景、经历、聊天风格等
              </p>
              <textarea
                value={introduction}
                onChange={(e) => setIntroduction(e.target.value)}
                placeholder="此处填写智能体的人设信息。包括但不限于：性格、身份、背景、经历、聊天风格、与用户的关系等。"
                rows={5}
                className="w-full bg-gray-900/80 rounded-2xl px-5 py-4 text-white placeholder:text-gray-600 outline-none focus:ring-2 focus:ring-gray-700 resize-none"
              />
            </div>

            {/* Opening Message */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <label className="text-white">开场白</label>
                <span className="text-red-500">*</span>
              </div>
              <textarea
                value={opening}
                onChange={(e) => setOpening(e.target.value)}
                placeholder="会作为TA的第一句话开启聊天"
                rows={3}
                className="w-full bg-gray-900/80 rounded-2xl px-5 py-4 text-white placeholder:text-gray-600 outline-none focus:ring-2 focus:ring-gray-700 resize-none"
              />
            </div>

            {/* Knowledge Base */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <label className="text-white">知识</label>
                <HelpCircle className="w-4 h-4 text-gray-500" />
              </div>
              <div className="flex items-center gap-3 px-5 py-4 bg-gray-900/80 rounded-2xl hover:bg-gray-800/80 transition-colors cursor-pointer">
                <span className="flex-1 text-sm text-gray-500">
                  添加文件，供你的 Gem 在对话中参考。
                </span>
                <button className="flex-shrink-0">
                  <Plus className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                支持上传文档、图片等文件，为智能体提供上下文知识库
              </p>
            </div>

            {/* Advanced Settings Toggle */}
            <div className="flex justify-center pt-2">
              <button 
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="px-8 py-3 border-2 border-amber-600 rounded-full text-amber-600 hover:bg-amber-600/10 transition-colors"
              >
                高级设置 ▼
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Buttons */}
      <div className="fixed bottom-0 left-0 right-0 px-5 pb-8 pt-4 bg-gradient-to-t from-black via-black to-transparent">
        <div className="flex gap-3">
          <button className="px-8 py-4 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors">
            预览
          </button>
          <button className="flex-1 py-4 bg-gradient-to-r from-amber-700 to-amber-600 text-white rounded-full hover:from-amber-600 hover:to-amber-500 transition-colors">
            创建智能体
          </button>
        </div>
      </div>

      {/* Avatar Options Bottom Sheet */}
      {showAvatarSheet && (
        <>
          <div 
            className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
            onClick={() => setShowAvatarSheet(false)}
          />
          <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#1a1a1a] rounded-t-3xl pb-8">
            <div className="pt-6 pb-4">
              <button
                onClick={() => {
                  setShowAvatarSheet(false);
                  onCreateAvatar?.();
                }}
                className="w-full px-6 py-4 text-center hover:bg-gray-800/50 transition-colors"
              >
                <span className="text-amber-500">Ai 生成形象</span>
              </button>
              <button
                onClick={() => setShowAvatarSheet(false)}
                className="w-full px-6 py-4 text-center hover:bg-gray-800/50 transition-colors"
              >
                <span className="text-white">从相册选取</span>
              </button>
            </div>
            <div className="h-2 bg-gray-900/50"></div>
            <button
              onClick={() => setShowAvatarSheet(false)}
              className="w-full px-6 py-4 text-center hover:bg-gray-800/50 transition-colors"
            >
              <span className="text-white">取消</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
