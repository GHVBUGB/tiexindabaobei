import { ArrowLeft, Share2, Menu, MessageCircle, Play, Mic, MapPin, Send } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AssistantChatPageProps {
  onBack?: () => void;
  assistantName?: string;
  assistantAvatar?: string;
  backgroundImage?: string;
}

export function AssistantChatPage({ 
  onBack, 
  assistantName = '谷鸿基',
  assistantAvatar = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
  backgroundImage = 'https://images.unsplash.com/photo-1700683533670-2a9eaf3206dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaWJyYXJ5JTIwcHJvZmVzc2lvbmFsJTIwcmVhZGluZ3xlbnwxfHx8fDE3NjExMTM4MTd8MA&ixlib=rb-4.1.0&q=80&w=1080'
}: AssistantChatPageProps) {
  const [message, setMessage] = useState('');
  const [showMenu, setShowMenu] = useState(false);

  const chatMessages = [
    {
      id: 1,
      type: 'assistant',
      content: '简介 你从未想到自己会遇见这样一个人——他叫谷鸿基，以一种冷淡却又不失礼的姿态走进了你的生活。他是这座城市中为数不多的真正的知识分子，那当夜中年大叔还在夜中无可归咎时，他也许在任何中夜大叔还在夜大叔还在夜大叔还出现了...',
      isLong: true
    },
    {
      id: 2,
      type: 'assistant',
      content: '初次见面，想好怎么称呼我了吗？谷鸿基这个名字，可不是随随便便谁都能叫的。',
      hasAudio: true,
      audioDuration: 6
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src={backgroundImage}
          alt="Chat Background"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/80"></div>
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Status Bar */}
        <StatusBar />

        {/* Header */}
        <div className="fixed top-14 left-0 right-0 z-20">
          <div className="flex items-center justify-between px-4 py-3">
            {/* Left: Back Button */}
            <button 
              onClick={onBack}
              className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center hover:bg-black/60 transition-all"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>

            {/* Center: Assistant Info */}
            <div className="flex-1 flex items-center justify-center gap-2">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#E8D4A8]/30">
                <ImageWithFallback
                  src={assistantAvatar}
                  alt={assistantName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center">
                <h1 className="text-white">{assistantName}</h1>
                <p className="text-xs text-[#E8D4A8]/70">0 连接者</p>
              </div>
            </div>

            {/* Right: Share & Menu */}
            <div className="flex items-center gap-2">
              <button className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center hover:bg-black/60 transition-all">
                <Share2 className="w-4 h-4 text-white" />
              </button>
              <button 
                onClick={() => setShowMenu(!showMenu)}
                className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center hover:bg-black/60 transition-all"
              >
                <Menu className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Left Floating Buttons */}
        <div className="fixed left-4 top-32 z-20 space-y-3">
          <button className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-2 rounded-full hover:bg-black/60 transition-all">
            <MessageCircle className="w-4 h-4 text-white" />
            <span className="text-sm text-white">评论区</span>
          </button>
          <button className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center hover:bg-black/60 transition-all">
            <div className="text-lg">🎵</div>
          </button>
        </div>

        {/* Center Notice */}
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-15 px-6">
          <div className="bg-black/50 backdrop-blur-md px-4 py-2 rounded-full text-center">
            <p className="text-sm text-[#E8D4A8]">内容由AI生成，使用前请遵守平台社区公约</p>
          </div>
        </div>

        {/* Chat Messages Area */}
        <div className="fixed bottom-32 left-0 right-0 z-20 px-4 space-y-3 max-h-96 overflow-y-auto">
          {chatMessages.map((msg) => (
            <div key={msg.id} className="flex flex-col gap-2">
              <div className="bg-black/60 backdrop-blur-md rounded-2xl p-4 max-w-[85%]">
                <p className="text-sm text-white/90 leading-relaxed">
                  {msg.content}
                </p>
                {msg.isLong && (
                  <button className="mt-2 text-xs text-[#E8D4A8] hover:text-[#E8D4A8]/80">
                    展开
                  </button>
                )}
              </div>
              {msg.hasAudio && (
                <button className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-2 rounded-full max-w-fit hover:bg-black/80 transition-all">
                  <Play className="w-3 h-3 text-[#E8D4A8] fill-[#E8D4A8]" />
                  <span className="text-sm text-white">{msg.audioDuration}"</span>
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="fixed bottom-20 left-0 right-0 z-20 px-4">
          <div className="bg-[#6B5D4F]/80 backdrop-blur-md rounded-full px-4 py-3 flex items-center gap-3 shadow-xl border border-[#E8D4A8]/10">
            <button className="flex-shrink-0 text-white hover:text-[#E8D4A8] transition-colors">
              <Mic className="w-5 h-5" />
            </button>
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="发送消息给谷鸿基"
              className="flex-1 bg-transparent outline-none text-white placeholder:text-white/40 text-sm"
            />
            <button className="flex-shrink-0 text-white hover:text-[#E8D4A8] transition-colors">
              <MapPin className="w-5 h-5" />
            </button>
            <button className="flex-shrink-0 w-8 h-8 rounded-full bg-[#E8D4A8]/20 flex items-center justify-center hover:bg-[#E8D4A8]/30 transition-all">
              <Send className="w-4 h-4 text-[#E8D4A8]" />
            </button>
          </div>
        </div>

        {/* Bottom Indicator */}
        <div className="fixed bottom-2 left-0 right-0 z-20 flex justify-center">
          <div className="w-32 h-1 bg-white/30 rounded-full"></div>
        </div>
      </div>

      {/* Side Menu Overlay */}
      {showMenu && (
        <>
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30"
            onClick={() => setShowMenu(false)}
          ></div>
          <div className="fixed top-0 right-0 bottom-0 w-72 bg-gray-950 z-40 overflow-y-auto shadow-2xl">
            <div className="pt-14 px-4 pb-6">
              <div className="flex items-center justify-between mb-6 pt-4 pb-4 border-b border-gray-800">
                <h3 className="text-white">智能体设置</h3>
                <button 
                  onClick={() => setShowMenu(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>
              
              {/* Menu Options */}
              <div className="space-y-2">
                <button className="w-full flex items-center gap-3 p-3 rounded-2xl bg-gray-900/50 hover:bg-gray-800/60 transition-all text-left">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E8D4A8]/30 to-[#E8D4A8]/10 flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-[#E8D4A8]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white text-sm">查看资料</p>
                    <p className="text-xs text-gray-500">智能体详细信息</p>
                  </div>
                </button>
                <button className="w-full flex items-center gap-3 p-3 rounded-2xl bg-gray-900/50 hover:bg-gray-800/60 transition-all text-left">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E8D4A8]/30 to-[#E8D4A8]/10 flex items-center justify-center">
                    <Share2 className="w-5 h-5 text-[#E8D4A8]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white text-sm">分享智能体</p>
                    <p className="text-xs text-gray-500">邀请好友体验</p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
