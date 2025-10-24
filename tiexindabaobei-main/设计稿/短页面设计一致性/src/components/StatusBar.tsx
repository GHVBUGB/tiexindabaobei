import { Wifi, Battery, Signal } from 'lucide-react';

export function StatusBar() {
  return (
    <div className="absolute top-0 left-0 right-0 px-4 py-2 flex items-center justify-between text-white z-20">
      <div className="text-sm">15:12</div>
      
      <div className="flex items-center gap-2 px-3 py-1 bg-black/30 backdrop-blur-sm rounded-full">
        <div className="text-xs">😊 鲸鲫</div>
      </div>
      
      <div className="flex items-center gap-1">
        <Signal className="w-4 h-4" />
        <Wifi className="w-4 h-4" />
        <div className="flex items-center gap-1">
          <Battery className="w-5 h-5" />
          <span className="text-xs">43</span>
        </div>
      </div>
    </div>
  );
}
