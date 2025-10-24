import { ChevronLeft, Plus, MessageSquare } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { useState } from 'react';

interface CreateGroupPageProps {
  onBack?: () => void;
}

export function CreateGroupPage({ onBack }: CreateGroupPageProps) {
  const [groupStatus, setGroupStatus] = useState<'public' | 'private'>('private');
  const [groupName, setGroupName] = useState('');
  const [groupDesc, setGroupDesc] = useState('');

  return (
    <div className="min-h-screen bg-black text-white pb-32">
      {/* Status Bar */}
      <StatusBar />

      {/* Header */}
      <div className="fixed top-14 left-0 right-0 bg-black z-10 px-4 py-4 flex items-center border-b border-gray-900">
        <button onClick={onBack} className="mr-4">
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <h1 className="flex-1 text-center text-lg">创建群聊</h1>
        <div className="w-6"></div>
      </div>

      {/* Main Content */}
      <div className="pt-28 px-4">
        {/* Group Status */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <label className="text-white">群聊状态</label>
            <span className="text-red-500">*</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setGroupStatus('public')}
              className={`py-4 rounded-2xl transition-colors ${
                groupStatus === 'public'
                  ? 'bg-gray-700 text-white'
                  : 'bg-gray-900 text-gray-400'
              }`}
            >
              公开
            </button>
            <button
              onClick={() => setGroupStatus('private')}
              className={`py-4 rounded-2xl transition-colors flex items-center justify-center gap-2 ${
                groupStatus === 'private'
                  ? 'bg-gray-700 text-white'
                  : 'bg-gray-900 text-gray-400'
              }`}
            >
              <div className={`w-4 h-4 rounded-full ${groupStatus === 'private' ? 'bg-amber-500' : ''}`}></div>
              <span>隐身</span>
            </button>
          </div>
        </div>

        {/* Group Name */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <label className="text-white">群聊名称</label>
            <span className="text-red-500">*</span>
          </div>
          <input
            type="text"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            placeholder="请输入群聊昵称"
            className="w-full bg-gray-900 rounded-2xl px-5 py-4 text-white placeholder:text-gray-600 outline-none focus:ring-2 focus:ring-gray-700"
          />
        </div>

        {/* Group Description */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <label className="text-white">群聊描述</label>
            <span className="text-red-500">*</span>
          </div>
          <textarea
            value={groupDesc}
            onChange={(e) => setGroupDesc(e.target.value)}
            placeholder="请输入群聊描述，最多500字"
            rows={5}
            maxLength={500}
            className="w-full bg-gray-900 rounded-2xl px-5 py-4 text-white placeholder:text-gray-600 outline-none focus:ring-2 focus:ring-gray-700 resize-none"
          />
        </div>

        {/* Group Partners */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <label className="text-white">群聊伙伴</label>
            <span className="text-red-500">*</span>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 bg-gray-800 rounded-xl flex items-center justify-center">
                <span className="text-2xl">⭐</span>
              </div>
              <span className="text-white text-xs">我</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <button className="w-16 h-16 bg-gray-900 rounded-xl flex items-center justify-center hover:bg-gray-800 transition-colors">
                <Plus className="w-8 h-8 text-amber-500" />
              </button>
              <span className="text-white text-xs">添加</span>
            </div>
          </div>
        </div>

        {/* Group Tags */}
        <div className="mb-6">
          <h3 className="text-white mb-3">群聊标签</h3>
          <p className="text-gray-500 text-sm mb-3">标签可增加公开群聊曝光</p>
          <button className="flex items-center gap-2 text-amber-500">
            <Plus className="w-4 h-4" />
            <span className="text-sm">添加标签</span>
          </button>
        </div>

        {/* Partner Relationship */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <label className="text-white">伙伴关系</label>
            <span className="text-red-500">*</span>
          </div>
          <p className="text-gray-500 text-sm mb-3">用于设定群成员之间的关系</p>
          <button className="w-full bg-gray-900 rounded-2xl px-5 py-4 flex items-center justify-center gap-2 text-gray-400 hover:bg-gray-800 transition-colors">
            <Plus className="w-4 h-4" />
            <span className="text-sm">添加关系</span>
          </button>
        </div>

        {/* Opening Message */}
        <div className="mb-6">
          <h3 className="text-white mb-3">开场白</h3>
          <p className="text-gray-500 text-sm mb-4">
            可长按后移动顺序，群聊开启时会按顺序展示开场白
          </p>
          <div className="bg-gray-900 rounded-2xl p-8 flex flex-col items-center justify-center gap-3">
            <MessageSquare className="w-12 h-12 text-gray-700" />
            <p className="text-gray-600 text-sm">添加群聊伙伴后</p>
            <p className="text-gray-600 text-sm">可设定智能体的开场白和出场顺序~</p>
          </div>
        </div>
      </div>

      {/* Bottom Button */}
      <div className="fixed bottom-6 left-0 right-0 px-4">
        <button className="w-full bg-gradient-to-r from-amber-700 to-amber-600 text-black py-4 rounded-full hover:from-amber-600 hover:to-amber-500 transition-colors text-center">
          确认创建
        </button>
      </div>
    </div>
  );
}
