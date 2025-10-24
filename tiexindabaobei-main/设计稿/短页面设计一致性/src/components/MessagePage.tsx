import { Search, MoreHorizontal, Bell, AtSign, MessageCircle, ThumbsUp } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

interface Message {
  id: number;
  avatar: string;
  name: string;
  lastMessage: string;
  time: string;
  unread?: number;
  type?: 'system' | 'user';
}

export function MessagePage() {
  const [messages] = useState<Message[]>([
    {
      id: 1,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
      name: '玥汐官方',
      lastMessage: '欢迎来到玥汐！开始你的创作之旅吧',
      time: '10:30',
      unread: 1,
      type: 'system'
    },
    {
      id: 2,
      avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=100&h=100&fit=crop',
      name: '五条悟',
      lastMessage: '你的视频真的很棒！',
      time: '昨天',
      unread: 2,
    },
    {
      id: 3,
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
      name: '楚琰瑶',
      lastMessage: '谢谢你的关注~',
      time: '昨天',
    },
    {
      id: 4,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      name: '萨缪尔',
      lastMessage: '一起合作拍个视频吧',
      time: '星期一',
    },
    {
      id: 5,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      name: '艾莉娅',
      lastMessage: '收到，晚点回复你',
      time: '星期一',
    },
    {
      id: 6,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      name: '林墨轩',
      lastMessage: '这个智能体设计得很有意思',
      time: '星期日',
    },
    {
      id: 7,
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
      name: '苏清歌',
      lastMessage: '好的好的',
      time: '星期日',
    },
  ]);

  const systemNotices = [
    {
      icon: <Bell className="w-5 h-5" />,
      label: '系统通知',
      count: 3,
      color: 'text-[#E8D4A8]'
    },
    {
      icon: <AtSign className="w-5 h-5" />,
      label: '@我的',
      count: 0,
      color: 'text-gray-400'
    },
    {
      icon: <ThumbsUp className="w-5 h-5" />,
      label: '赞和收藏',
      count: 12,
      color: 'text-[#E8D4A8]'
    },
    {
      icon: <MessageCircle className="w-5 h-5" />,
      label: '评论',
      count: 5,
      color: 'text-[#E8D4A8]'
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      {/* Status Bar */}
      <StatusBar />

      {/* Header */}
      <div className="fixed top-14 left-0 right-0 bg-black/95 backdrop-blur-md z-10 border-b border-gray-900">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-xl text-white">消息</h1>
            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-gray-900 rounded-full transition-colors">
                <Search className="w-5 h-5 text-gray-400" />
              </button>
              <button className="p-2 hover:bg-gray-900 rounded-full transition-colors">
                <MoreHorizontal className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </div>

          {/* System Notices Row */}
          <div className="grid grid-cols-4 gap-2">
            {systemNotices.map((notice, index) => (
              <button
                key={index}
                className="flex flex-col items-center py-3 bg-gray-900/50 rounded-xl hover:bg-gray-800/50 transition-colors relative"
              >
                <div className={`${notice.color} mb-1 relative`}>
                  {notice.icon}
                  {notice.count > 0 && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#E8D4A8] rounded-full flex items-center justify-center">
                      <span className="text-black text-[10px]">{notice.count > 99 ? '99+' : notice.count}</span>
                    </div>
                  )}
                </div>
                <span className="text-xs text-gray-400">{notice.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Messages List */}
      <div className="pt-52">
        {messages.map((message, index) => (
          <button
            key={message.id}
            className="w-full px-4 py-3 flex items-start gap-3 hover:bg-gray-900/50 transition-colors border-b border-gray-900"
          >
            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <div className="w-12 h-12 rounded-full overflow-hidden ring-1 ring-gray-800">
                <ImageWithFallback
                  src={message.avatar}
                  alt={message.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {message.unread && message.unread > 0 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#E8D4A8] rounded-full flex items-center justify-center">
                  <span className="text-black text-xs">{message.unread}</span>
                </div>
              )}
            </div>

            {/* Message Content */}
            <div className="flex-1 min-w-0 pt-1">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-white">{message.name}</h3>
                  {message.type === 'system' && (
                    <span className="px-1.5 py-0.5 bg-[#E8D4A8]/20 text-[#E8D4A8] text-[10px] rounded">
                      官方
                    </span>
                  )}
                </div>
                <span className="text-xs text-gray-500 flex-shrink-0">{message.time}</span>
              </div>
              <p className="text-sm text-gray-400 truncate">{message.lastMessage}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
