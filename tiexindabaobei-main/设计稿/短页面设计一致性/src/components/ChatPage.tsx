import { Menu, BellOff, Phone, Search, Mic, Plus, Send, MessageCircle, Volume2, Music } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ChatPageProps {
  onBack?: () => void;
  assistantName?: string;
  assistantAvatar?: string;
  onOpenVoiceSettings?: () => void;
  onOpenChatMusic?: () => void;
}

export function ChatPage({ onBack, assistantName = '带罗', assistantAvatar, onOpenVoiceSettings, onOpenChatMusic }: ChatPageProps) {
  const [showSidebar, setShowSidebar] = useState(false);
  const [message, setMessage] = useState('');
  const [selectedAssistant, setSelectedAssistant] = useState(assistantName);
  const [selectedPeriod, setSelectedPeriod] = useState<'today' | 'yesterday' | 'week' | 'earlier'>('today');

  const chatHistory = {
    today: [
      { id: 1, title: '英语学习计划', time: '10:30', preview: '我想学习日常英语对话...', assistantName: '英语情感大师' },
      { id: 2, title: '情感咨询', time: '14:20', preview: '最近感觉有点焦虑...', assistantName: '英语情感大师' },
    ],
    yesterday: [
      { id: 7, title: '工作压力缓解', time: '昨天 19:30', preview: '如何应对工作压力...', assistantName: '商务英语助手' },
      { id: 8, title: '英语口语练习', time: '昨天 15:45', preview: '练习日常对话...', assistantName: '学习伙伴' },
    ],
    week: [
      { id: 3, title: '职场交流技巧', time: '3天前', preview: '如何提升职场沟通能力...', assistantName: '商务英语助手' },
      { id: 4, title: '旅游英语', time: '5天前', preview: '下个月要去美国出差...', assistantName: '旅游向导' },
    ],
    earlier: [
      { id: 5, title: '商务写作', time: '2周前', preview: '需要写一封商务邮件...', assistantName: '商务英语助手' },
      { id: 6, title: '面试准备', time: '1个月前', preview: '准备英语面试...', assistantName: '学习伙伴' },
    ],
  };

  const myAssistants = [
    { id: 1, name: '英语情感大师', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', specialty: '情感咨询', chats: 12 },
    { id: 2, name: '商务英语助手', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', specialty: '商务交流', chats: 8 },
    { id: 3, name: '旅游向导', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', specialty: '旅游助手', chats: 5 },
    { id: 4, name: '学习伙伴', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', specialty: '学习辅导', chats: 15 },
  ];

  const messages = [
    { id: 1, type: 'ai', content: 'Hi，今天从哪里开始？', time: '刚刚' },
  ];

  return (
    <div className="min-h-screen bg-black text-white relative">
      {/* Status Bar */}
      <StatusBar />

      {/* Header */}
      <div className="fixed top-14 left-0 right-0 bg-black/95 backdrop-blur-md z-20 border-b border-gray-900">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setShowSidebar(!showSidebar)}
              className="text-white hover:text-gray-300 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-white">{selectedAssistant}</h1>
              <p className="text-xs text-gray-500">Deeplost</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-white hover:text-gray-300 transition-colors">
              <BellOff className="w-5 h-5" />
            </button>
            <button className="text-white hover:text-gray-300 transition-colors">
              <Phone className="w-5 h-5" />
            </button>
            <button className="text-white hover:text-gray-300 transition-colors">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      {showSidebar && (
        <>
          {/* Overlay */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30"
            onClick={() => setShowSidebar(false)}
          ></div>

          {/* Sidebar Content */}
          <div className="fixed top-0 left-0 bottom-0 w-80 bg-gray-950 z-40 overflow-y-auto shadow-2xl">
            <div className="pt-14 px-4 pb-6">
              {/* Sidebar Header */}
              <div className="flex items-center justify-between mb-6 pt-4 pb-4 border-b border-gray-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-lg">
                    <Menu className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white">对话记录</h3>
                    <p className="text-xs text-gray-500">浏览历史对话</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowSidebar(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* My Assistants Section */}
              <div className="mb-6">
                <h4 className="text-sm text-gray-400 mb-3 px-2">我创建的智能体</h4>
                <div className="space-y-2">
                  {myAssistants.map((assistant) => (
                    <button
                      key={assistant.id}
                      onClick={() => {
                        setSelectedAssistant(assistant.name);
                        setShowSidebar(false);
                      }}
                      className={`w-full flex items-center gap-3 p-3 rounded-2xl transition-all ${
                        selectedAssistant === assistant.name
                          ? 'bg-amber-600/20 border-2 border-amber-500/50'
                          : 'bg-gray-900/50 hover:bg-gray-800/60 border-2 border-transparent'
                      }`}
                    >
                      <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border-2 border-gray-700/50">
                        <ImageWithFallback
                          src={assistant.avatar}
                          alt={assistant.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-white">{assistant.name}</p>
                        <p className="text-xs text-gray-500">{assistant.specialty} · {assistant.chats} 条对话</p>
                      </div>
                      {selectedAssistant === assistant.name && (
                        <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-gray-800 my-5"></div>

              {/* Settings Section */}
              <div className="mb-6">
                <h4 className="text-sm text-gray-400 mb-3 px-2">聊天设置</h4>
                <div className="space-y-2">
                  <button
                    onClick={() => {
                      onOpenVoiceSettings?.();
                      setShowSidebar(false);
                    }}
                    className="w-full flex items-center gap-3 p-3 rounded-2xl bg-gray-900/50 hover:bg-gray-800/60 border-2 border-transparent hover:border-[#E8D4A8]/30 transition-all"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E8D4A8]/30 to-[#E8D4A8]/10 flex items-center justify-center">
                      <Volume2 className="w-5 h-5 text-[#E8D4A8]" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-white text-sm">智能体声音</p>
                      <p className="text-xs text-gray-500">设置AI对话语音</p>
                    </div>
                  </button>
                  <button
                    onClick={() => {
                      onOpenChatMusic?.();
                      setShowSidebar(false);
                    }}
                    className="w-full flex items-center gap-3 p-3 rounded-2xl bg-gray-900/50 hover:bg-gray-800/60 border-2 border-transparent hover:border-[#E8D4A8]/30 transition-all"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E8D4A8]/30 to-[#E8D4A8]/10 flex items-center justify-center">
                      <Music className="w-5 h-5 text-[#E8D4A8]" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-white text-sm">聊天背景音乐</p>
                      <p className="text-xs text-gray-500">添加氛围背景音乐</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-gray-800 my-5"></div>

              {/* History Section Header */}
              <h4 className="text-sm text-gray-400 mb-3 px-2">聊天记录</h4>

              {/* History Period Tabs */}
              <div className="grid grid-cols-4 gap-2 mb-4 bg-gray-900/50 p-1 rounded-xl">
                <button
                  onClick={() => setSelectedPeriod('today')}
                  className={`py-2 rounded-lg text-xs transition-all ${
                    selectedPeriod === 'today'
                      ? 'bg-amber-600 text-white shadow-lg'
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                >
                  今天
                </button>
                <button
                  onClick={() => setSelectedPeriod('yesterday')}
                  className={`py-2 rounded-lg text-xs transition-all ${
                    selectedPeriod === 'yesterday'
                      ? 'bg-amber-600 text-white shadow-lg'
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                >
                  昨天
                </button>
                <button
                  onClick={() => setSelectedPeriod('week')}
                  className={`py-2 rounded-lg text-xs transition-all ${
                    selectedPeriod === 'week'
                      ? 'bg-amber-600 text-white shadow-lg'
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                >
                  一星期
                </button>
                <button
                  onClick={() => setSelectedPeriod('earlier')}
                  className={`py-2 rounded-lg text-xs transition-all ${
                    selectedPeriod === 'earlier'
                      ? 'bg-amber-600 text-white shadow-lg'
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                >
                  更早
                </button>
              </div>

              {/* History List */}
              <div className="space-y-2">
                {chatHistory[selectedPeriod].map((chat) => (
                  <button
                    key={chat.id}
                    className="w-full p-3 bg-gray-900/50 hover:bg-gray-800/60 rounded-2xl transition-all text-left border border-transparent hover:border-gray-700/50"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <h5 className="text-white text-sm">{chat.title}</h5>
                      <span className="text-xs text-gray-500">{chat.time}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-gray-500 truncate flex-1">{chat.preview}</p>
                      <span className="text-xs text-amber-600 ml-2 flex-shrink-0">@{chat.assistantName}</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Empty State */}
              {chatHistory[selectedPeriod].length === 0 && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-gray-900/50 flex items-center justify-center mx-auto mb-3">
                    <MessageCircle className="w-8 h-8 text-gray-600" />
                  </div>
                  <p className="text-sm text-gray-500">暂无聊天记录</p>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Chat Messages */}
      <div className="pt-28 pb-32 px-4">
        {messages.map((msg) => (
          <div key={msg.id} className="mb-4">
            {msg.type === 'ai' && (
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                  <span className="text-lg">🤖</span>
                </div>
                <div>
                  <p className="text-white mb-1">{msg.content}</p>
                  <span className="text-xs text-gray-500">{msg.time}</span>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Create AI Assistant Card */}
        <div className="mt-8">
          <button className="w-full bg-gradient-to-br from-purple-600/20 to-purple-700/20 border border-purple-500/30 rounded-3xl p-4 hover:border-purple-500/50 transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                <Plus className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="text-white">创建 AI 智能体</h3>
                <p className="text-sm text-gray-400">打造属于你的智能助手</p>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Input Area */}
      <div className="fixed bottom-20 left-0 right-0 px-4 z-20">
        <div className="bg-[#2a2a2a]/95 backdrop-blur-md rounded-full px-4 py-2.5 flex items-center gap-3 shadow-xl">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="发送消息给智慧体"
            className="flex-1 bg-transparent outline-none text-white placeholder:text-gray-500 text-sm"
          />
          <button className="flex-shrink-0">
            <div className="text-xl">😊</div>
          </button>
          <button className="flex-shrink-0">
            <Plus className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-black/95 backdrop-blur-md border-t border-gray-900 z-10">
        <div className="flex items-center justify-around py-3">
          <button className="flex flex-col items-center gap-1">
            <div className="w-6 h-6 text-gray-500">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
              </svg>
            </div>
            <span className="text-[10px] text-gray-500">首页</span>
          </button>
          <button className="flex flex-col items-center gap-1">
            <div className="w-6 h-6 text-gray-500">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
              </svg>
            </div>
            <span className="text-[10px] text-gray-500">消息</span>
          </button>
          <button className="flex flex-col items-center gap-1 -mt-6">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
              <Plus className="w-7 h-7 text-white" />
            </div>
          </button>
          <button className="flex flex-col items-center gap-1">
            <div className="w-6 h-6 text-gray-500">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
            </div>
            <span className="text-[10px] text-gray-500">发现</span>
          </button>
          <button className="flex flex-col items-center gap-1">
            <div className="w-6 h-6 text-purple-500">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </div>
            <span className="text-[10px] text-purple-500">我</span>
          </button>
        </div>
      </div>
    </div>
  );
}
