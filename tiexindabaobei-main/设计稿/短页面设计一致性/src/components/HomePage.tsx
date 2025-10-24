import { Search, Menu, MessageCircle, Music2, Share2, Heart, Plus } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { ImageWithFallback } from './figma/ImageWithFallback';
import videoBackground from 'figma:asset/897b0dd26c1fc258c7e446980f9094756bbfc381.png';

export function HomePage() {
  return (
    <div className="relative h-screen overflow-hidden">
      {/* Background Video/Image */}
      <div className="absolute inset-0">
        <ImageWithFallback 
          src={videoBackground}
          alt="Video background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/70"></div>
      </div>

      {/* Status Bar */}
      <StatusBar />

      {/* Top Left - User Info Section */}
      <div className="absolute top-16 left-4 z-20 space-y-2">
        {/* Avatar and Follow Button */}
        <div className="flex items-center gap-2">
          <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-white shadow-xl flex-shrink-0">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop"
              alt="User avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-white drop-shadow-lg text-sm">张元英</span>
            <span className="text-xs text-white/80 drop-shadow-lg">117.57万 连接者</span>
          </div>
          <button className="px-3 py-1 bg-gradient-to-r from-pink-500 to-red-500 rounded-full text-xs shadow-lg hover:from-pink-600 hover:to-red-600 transition-all ml-1">
            关注
          </button>
        </div>

        {/* Story Progress */}
        <div className="px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full text-xs shadow-lg inline-block">
          故事进度：0
        </div>
      </div>

      {/* Top Right Icons */}
      <div className="absolute top-16 right-4 z-20 flex items-center gap-3">
        <button className="p-2.5 bg-black/30 backdrop-blur-sm rounded-full">
          <Search className="w-5 h-5 text-white drop-shadow-lg" />
        </button>
        <button className="p-2.5 bg-black/30 backdrop-blur-sm rounded-full">
          <Menu className="w-5 h-5 text-white drop-shadow-lg" />
        </button>
      </div>

      {/* Bottom Content Cards */}
      <div className="absolute left-4 right-20 z-10 space-y-4" style={{ bottom: '160px' }}>
        {/* Description Card - Dark Gray Background */}
        <div className="bg-gray-700/95 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-xl">
          <p className="text-sm text-gray-100 leading-relaxed line-clamp-3">
            简介 在他八岁的时候差点人们大量捕捉野人，自己的母亲被抓走，从此他对人类深恨至极，故意在水面引诱人类（然后把人类拖进海里），有的人想靠他抓回国家里，还有的人想靠他赚钱，都被他拖下水淹死了，…（
          </p>
        </div>

        {/* Dialogue Card */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-xl space-y-1.5">
          <p className="text-sm text-gray-800 leading-relaxed">
            <span className="text-gray-500">《慢慢浮出水面》</span>那个你好，我的尾巴好像受伤了你可以帮帮我吗？求求你
          </p>
          <p className="text-xs text-gray-500">《慢装自己受伤》</p>
        </div>
      </div>

      {/* Right Side - Interaction Buttons */}
      <div className="absolute right-4 z-20 flex flex-col items-center gap-4" style={{ bottom: '180px' }}>
        <button className="flex flex-col items-center gap-1 group">
          <div className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center group-hover:bg-white/30 transition-all shadow-lg">
            <Heart className="w-5 h-5 text-white" />
          </div>
          <span className="text-[10px] text-white drop-shadow-lg">7万</span>
        </button>

        <button className="flex flex-col items-center gap-1 group">
          <div className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center group-hover:bg-white/30 transition-all shadow-lg">
            <MessageCircle className="w-5 h-5 text-white" />
          </div>
          <span className="text-[10px] text-white drop-shadow-lg">7241</span>
        </button>

        <button className="flex flex-col items-center gap-1 group">
          <div className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center group-hover:bg-white/30 transition-all shadow-lg">
            <Share2 className="w-5 h-5 text-white" />
          </div>
          <span className="text-[10px] text-white drop-shadow-lg">分享</span>
        </button>

        <button className="flex flex-col items-center gap-1 group">
          <div className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center group-hover:bg-white/30 transition-all shadow-lg">
            <Music2 className="w-5 h-5 text-white" />
          </div>
        </button>
      </div>
    </div>
  );
}
