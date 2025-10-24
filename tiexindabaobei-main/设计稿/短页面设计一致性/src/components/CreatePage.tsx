import { X, Video, Image, Mic, Edit3, Radio, Users, MessageSquare, BookOpen, Share2 } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { ImageWithFallback } from './figma/ImageWithFallback';
import bannerImage from 'figma:asset/a24e841cbec52088e6a370ae70a9e1c7d6f2679f.png';

interface CreatePageProps {
  onClose?: () => void;
  onOpenDrafts?: () => void;
  onOpenInspiration?: () => void;
  onCreateAssistant?: () => void;
  onCreateVideo?: () => void;
  onCreateVoice?: () => void;
  onCreateImage?: () => void;
  onCreateStory?: () => void;
  onCreateGroup?: () => void;
}

export function CreatePage({ onClose, onOpenDrafts, onOpenInspiration, onCreateAssistant, onCreateVideo, onCreateVoice, onCreateImage, onCreateStory, onCreateGroup }: CreatePageProps) {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Status Bar */}
      <StatusBar />

      <div className="pt-14">
        {/* Header Banner */}
        <div className="relative h-64 overflow-hidden">
          <ImageWithFallback
            src={bannerImage}
            alt="星途礼记定制"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black"></div>
          
          {/* Close and Gift buttons */}
          <button 
            onClick={onClose}
            className="absolute top-4 left-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center"
          >
            <X className="w-5 h-5 text-white" />
          </button>
          <button 
            onClick={onOpenDrafts}
            className="absolute top-4 right-4 px-4 py-2 bg-black/50 backdrop-blur-sm rounded-full flex items-center gap-2 text-sm"
          >
            <span>🎁</span>
            <span>草稿箱</span>
          </button>
        </div>

        <div className="px-4 -mt-32 relative z-10">
          {/* Main Create Button */}
          <button 
            onClick={onCreateAssistant}
            className="w-full bg-gradient-to-br from-amber-100 to-amber-50 rounded-3xl p-8 text-center mb-6 hover:from-amber-200 hover:to-amber-100 transition-colors"
          >
            <div className="w-16 h-16 mx-auto mb-4 bg-black rounded-2xl flex items-center justify-center">
              <span className="text-3xl">✨</span>
            </div>
            <h2 className="text-black mb-2">创建智能体</h2>
            <p className="text-gray-600 text-sm">本周剩余 (20/20)</p>
          </button>

          {/* Primary Create Options */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            <button 
              onClick={onCreateVideo}
              className="bg-gray-900 rounded-2xl p-4 flex flex-col items-center gap-3 hover:bg-gray-800 transition-colors relative"
            >
              <span className="absolute top-2 right-2 px-2 py-0.5 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full text-xs">
                新理想
              </span>
              <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center">
                <Video className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm">创建视频</span>
            </button>

            <button 
              onClick={onCreateImage}
              className="bg-gray-900 rounded-2xl p-4 flex flex-col items-center gap-3 hover:bg-gray-800 transition-colors"
            >
              <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center">
                <Image className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm">创建图片</span>
            </button>

            <button 
              onClick={onCreateVoice}
              className="bg-gray-900 rounded-2xl p-4 flex flex-col items-center gap-3 hover:bg-gray-800 transition-colors"
            >
              <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center">
                <Mic className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm">创建声音</span>
            </button>
          </div>

          {/* More Creation Options */}
          <div>
            <h3 className="mb-4 text-gray-400">更多创建</h3>
            
            <div className="grid grid-cols-4 gap-4 mb-8">
              <button className="flex flex-col items-center gap-2 hover:opacity-80 transition-opacity">
                <div className="w-14 h-14 bg-gray-900 rounded-2xl flex items-center justify-center">
                  <Edit3 className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs">创建动态</span>
              </button>

              <button className="flex flex-col items-center gap-2 hover:opacity-80 transition-opacity">
                <div className="w-14 h-14 bg-gray-900 rounded-2xl flex items-center justify-center">
                  <Radio className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs">创建FM</span>
              </button>

              <button className="flex flex-col items-center gap-2 hover:opacity-80 transition-opacity">
                <div className="w-14 h-14 bg-gray-900 rounded-2xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs">复制角色</span>
              </button>

              <button className="flex flex-col items-center gap-2 hover:opacity-80 transition-opacity">
                <div className="w-14 h-14 bg-gray-900 rounded-2xl flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs">创建星念</span>
              </button>

              <button 
                onClick={onCreateStory}
                className="flex flex-col items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <div className="w-14 h-14 bg-gray-900 rounded-2xl flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs">创建故事</span>
              </button>

              <button 
                onClick={onCreateGroup}
                className="flex flex-col items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <div className="w-14 h-14 bg-gray-900 rounded-2xl flex items-center justify-center">
                  <Share2 className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs">创建群聊</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Tabs */}
      <div className="fixed bottom-28 left-0 right-0 flex items-center justify-center gap-12 pb-4">
        <button 
          onClick={onOpenInspiration}
          className="text-gray-500 hover:text-white transition-colors"
        >
          灵感
        </button>
        <button className="border-b-2 border-yellow-500 pb-1">创作</button>
        <button className="text-gray-500 hover:text-white transition-colors">素材库</button>
      </div>
    </div>
  );
}
