import { ChevronLeft, Plus, Sparkles } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CreateImagePageProps {
  onBack?: () => void;
}

interface StyleOption {
  id: string;
  name: string;
  image: string;
}

export function CreateImagePage({ onBack }: CreateImagePageProps) {
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [referenceType, setReferenceType] = useState<'face' | 'style'>('face');

  const styles: StyleOption[] = [
    { id: '1', name: '漫画 II', image: 'https://images.unsplash.com/photo-1578632292335-df3abbb0d586?w=300&h=400&fit=crop' },
    { id: '2', name: '主角', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=400&fit=crop' },
    { id: '3', name: '原然', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=400&fit=crop' },
    { id: '4', name: '黑童话', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=400&fit=crop' },
    { id: '5', name: '经典', image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=300&h=400&fit=crop' },
    { id: '6', name: '漫画', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop' },
    { id: '7', name: '云梦泽', image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&h=400&fit=crop' },
    { id: '8', name: '丹青', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&h=400&fit=crop' },
  ];

  return (
    <div className="min-h-screen bg-black text-white pb-32">
      {/* Status Bar */}
      <StatusBar />

      {/* Header */}
      <div className="fixed top-14 left-0 right-0 bg-black z-10 px-4 py-4 flex items-center border-b border-gray-900">
        <button onClick={onBack} className="mr-4">
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <h1 className="flex-1 text-center text-lg">创建形象</h1>
        <div className="w-6"></div>
      </div>

      {/* Main Content */}
      <div className="pt-28 px-4">
        {/* Style Selection */}
        <div className="mb-6">
          <div className="grid grid-cols-4 gap-3">
            {styles.map((style) => (
              <button
                key={style.id}
                onClick={() => setSelectedStyle(style.id)}
                className={`relative rounded-2xl overflow-hidden ${
                  selectedStyle === style.id ? 'ring-2 ring-amber-500' : ''
                }`}
              >
                <div className="aspect-[3/4] bg-gray-900">
                  <ImageWithFallback
                    src={style.image}
                    alt={style.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2">
                  <p className="text-white text-xs text-center">{style.name}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Description Section */}
        <div className="mb-6">
          <h3 className="text-white mb-3">形象描述</h3>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="（可选）添加形象的详细描述，如五官、动作、服饰、背景等"
            rows={4}
            className="w-full bg-gray-900 rounded-2xl px-5 py-4 text-white placeholder:text-gray-600 outline-none focus:ring-2 focus:ring-gray-700 resize-none"
          />
          <button className="flex items-center gap-1 text-amber-500 text-sm mt-2">
            <Sparkles className="w-4 h-4" />
            <span>自动润色</span>
          </button>
        </div>

        {/* Reference Image Section */}
        <div className="mb-6">
          <h3 className="text-white mb-3">形象参考图</h3>
          <button className="w-full border-2 border-dashed border-gray-700 rounded-2xl py-20 flex flex-col items-center justify-center gap-3 hover:border-gray-600 transition-colors">
            <Plus className="w-8 h-8 text-gray-600" />
            <p className="text-gray-500 text-sm">（可选）将基于上传的参考图生成基础形象</p>
          </button>

          {/* Reference Type Selection */}
          <div className="flex items-center gap-4 mt-4">
            <button
              onClick={() => setReferenceType('face')}
              className="flex items-center gap-2"
            >
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                referenceType === 'face' ? 'border-amber-500' : 'border-gray-600'
              }`}>
                {referenceType === 'face' && (
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                )}
              </div>
              <span className="text-white text-sm">作为脸部参考</span>
            </button>

            <button
              onClick={() => setReferenceType('style')}
              className="flex items-center gap-2"
            >
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                referenceType === 'style' ? 'border-amber-500' : 'border-gray-600'
              }`}>
                {referenceType === 'style' && (
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                )}
              </div>
              <span className="text-white text-sm">作为画风参考</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Button */}
      <div className="fixed bottom-6 left-0 right-0 px-4">
        <button className="w-full bg-gradient-to-r from-amber-700 to-amber-600 text-black py-4 rounded-full hover:from-amber-600 hover:to-amber-500 transition-colors text-center">
          生成图片
        </button>
      </div>
    </div>
  );
}
