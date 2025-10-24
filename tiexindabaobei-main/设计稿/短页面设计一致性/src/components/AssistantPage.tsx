import { Menu, BellOff, Phone, MessageCircle, Plus, ChevronDown, Camera, Mic, Search, RefreshCw, Bookmark, Heart, Star, Share2 } from 'lucide-react';
import { StatusBar } from './StatusBar';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import backgroundImage from 'figma:asset/adc4f9ca669903fa7b82d734205c5de738358385.png';

interface AssistantPageProps {
  onAddAssistant?: () => void;
  onOpenChat?: () => void;
  onOpenAssistantChat?: () => void;
}

export function AssistantPage({ onAddAssistant, onOpenChat, onOpenAssistantChat }: AssistantPageProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedAssistant, setSelectedAssistant] = useState<number | null>(null);
  const [isMyAssistantsExpanded, setIsMyAssistantsExpanded] = useState(true);
  const [selectedTimeFilter, setSelectedTimeFilter] = useState<'today' | 'week' | 'earlier'>('today');
  const [isInputFocused, setIsInputFocused] = useState(false);

  // Mock data for user-created assistants
  const userAssistants = [
    {
      id: 1,
      name: 'SWOT分析师',
      avatar: '🤖',
      color: 'from-purple-500 to-blue-500',
      description: '专业的SWOT分析专家',
      conversationCount: 15
    },
    {
      id: 2,
      name: '写作助手',
      avatar: '✍️',
      color: 'from-pink-500 to-rose-500',
      description: '帮助你完成各种写作任务',
      conversationCount: 23
    },
    {
      id: 3,
      name: '代码专家',
      avatar: '💻',
      color: 'from-green-500 to-emerald-500',
      description: '编程和代码优化助手',
      conversationCount: 8
    },
    {
      id: 4,
      name: '翻译助手',
      avatar: '🌐',
      color: 'from-blue-500 to-cyan-500',
      description: '多语言翻译专家',
      conversationCount: 12
    }
  ];

  // Mock conversation history for each assistant with background images
  const assistantConversations: Record<number, Array<{ id: number; title: string; date: string; preview: string; bgImage: string; likes: number; comments: number }>> = {
    1: [
      { id: 1, title: '公司战略SWOT分析', date: '2小时前', preview: '帮我分析一下我们公司在市场中的优势和劣势，特别是在当前竞争环境下如何保持竞争力...', bgImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzYxMDMzODI1fDA&ixlib=rb-4.1.0&q=80&w=1080', likes: 234, comments: 45 },
      { id: 2, title: '新产品市场分析', date: '昨天', preview: '这个新产品的市场机会在哪里？我需要全面了解市场定位和目标客户群体...', bgImage: 'https://images.unsplash.com/photo-1596624105785-1a6bdabbdba7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwY2FzdWFsfGVufDF8fHx8MTc2MTAzMzgyNXww&ixlib=rb-4.1.0&q=80&w=1080', likes: 189, comments: 32 },
      { id: 3, title: '竞争对手分析', date: '3天前', preview: '主要竞争对手的优势是什么？我们应该如何应对他们的市场策略...', bgImage: 'https://images.unsplash.com/photo-1510172330117-9e614c6f5737?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBsaWZlc3R5bGV8ZW58MXx8fHwxNzYxMDMzODI1fDA&ixlib=rb-4.1.0&q=80&w=1080', likes: 156, comments: 28 },
    ],
    2: [
      { id: 4, title: '年终总结报告', date: '1小时前', preview: '帮我写一份2024年的年终总结，需要包含工作成果和未来规划...', bgImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzYxMDMzODI1fDA&ixlib=rb-4.1.0&q=80&w=1080', likes: 201, comments: 38 },
      { id: 5, title: '产品文案优化', date: '昨天', preview: '这段产品介绍文案需要优化一下，让它更吸引人更有说服力...', bgImage: 'https://images.unsplash.com/photo-1596624105785-1a6bdabbdba7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwY2FzdWFsfGVufDF8fHx8MTc2MTAzMzgyNXww&ixlib=rb-4.1.0&q=80&w=1080', likes: 178, comments: 29 },
      { id: 6, title: '邮件写作', date: '2天前', preview: '帮我写一封商务邮件给客户，需要正式但又不失亲切...', bgImage: 'https://images.unsplash.com/photo-1510172330117-9e614c6f5737?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBsaWZlc3R5bGV8ZW58MXx8fHwxNzYxMDMzODI1fDA&ixlib=rb-4.1.0&q=80&w=1080', likes: 145, comments: 21 },
    ],
    3: [
      { id: 7, title: 'React组件优化', date: '30分钟前', preview: '这个组件的性能怎么优化？渲染速度有点慢需要改进...', bgImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzYxMDMzODI1fDA&ixlib=rb-4.1.0&q=80&w=1080', likes: 167, comments: 25 },
      { id: 8, title: 'Bug修复方案', date: '昨天', preview: '代码出现了一个奇怪的bug，用户点击按钮后没有反应...', bgImage: 'https://images.unsplash.com/photo-1596624105785-1a6bdabbdba7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwY2FzdWFsfGVufDF8fHx8MTc2MTAzMzgyNXww&ixlib=rb-4.1.0&q=80&w=1080', likes: 192, comments: 34 },
      { id: 9, title: 'API设计建议', date: '3天前', preview: 'RESTful API应该怎么设计？需要考虑哪些最佳实践...', bgImage: 'https://images.unsplash.com/photo-1510172330117-9e614c6f5737?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBsaWZlc3R5bGV8ZW58MXx8fHwxNzYxMDMzODI1fDA&ixlib=rb-4.1.0&q=80&w=1080', likes: 211, comments: 41 },
    ],
    4: [
      { id: 10, title: '英文论文翻译', date: '2小时前', preview: '帮我翻译这段学术论文，保持专业性和准确性...', bgImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzYxMDMzODI1fDA&ixlib=rb-4.1.0&q=80&w=1080', likes: 145, comments: 22 },
      { id: 11, title: '中译英文档', date: '昨天', preview: '需要把产品文档翻译成英文，面向国际用户...', bgImage: 'https://images.unsplash.com/photo-1596624105785-1a6bdabbdba7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwY2FzdWFsfGVufDF8fHx8MTc2MTAzMzgyNXww&ixlib=rb-4.1.0&q=80&w=1080', likes: 178, comments: 31 },
      { id: 12, title: '日语邮件翻译', date: '4天前', preview: '这封日语邮件什么意思？帮我翻译并回复...', bgImage: 'https://images.unsplash.com/photo-1510172330117-9e614c6f5737?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBsaWZlc3R5bGV8ZW58MXx8fHwxNzYxMDMzODI1fDA&ixlib=rb-4.1.0&q=80&w=1080', likes: 203, comments: 37 },
    ],
  };

  // Mock chat history grouped by time
  const chatHistory = {
    today: [
      { 
        id: 1, 
        title: '缅因猫与狗的智商比较',
        content: '《深度分析》缅因猫和狗狗在智力测试中的表现差异主要体现在社交能力和独立思考能力上，缅因猫更注重观察环境...',
        timestamp: '2小时前'
      },
      { 
        id: 2, 
        title: '厕所马桶讲解的处理方法',
        content: '《家居维修》马桶堵塞的主要原因是异物堆积，建议使用专业工具进行疏通，必要时联系专业维修人员...',
        timestamp: '5小时前'
      },
      { 
        id: 3, 
        title: '缅因猫与蓝猫相处情况',
        content: '《宠物相处》两种猫咪性格差异较大，需要循序渐进地引导它们熟悉彼此，建议先隔离观察再逐步接触...',
        timestamp: '8小时前'
      },
      { 
        id: 4, 
        title: '缅因猫是否需要遛',
        content: '《养宠指南》缅因猫作为大型猫咪，适当的户外活动对其身心健康有益，但需要注意安全防护措施...',
        timestamp: '昨天'
      }
    ],
    week: [
      { 
        id: 5, 
        title: '如何提高工作效率',
        content: '《效率提升》采用番茄工作法可以有效提升专注力，配合合理的任务规划和时间管理工具...',
        timestamp: '3天前'
      },
      { 
        id: 6, 
        title: '学习新技能的方法',
        content: '《学习方法》掌握新技能需要系统化的学习计划，建议采用刻意练习和反馈迭代的方式...',
        timestamp: '5天前'
      },
      { 
        id: 7, 
        title: '健康饮食建议',
        content: '《营养指南》均衡饮食应包含蛋白质、碳水化合物和健康脂肪，多摄入新鲜蔬果和全谷物...',
        timestamp: '6天前'
      }
    ],
    earlier: [
      { 
        id: 8, 
        title: 'Python编程入门',
        content: '《编程学习》Python作为入门语言具有简洁的语法和丰富的库支持，适合初学者快速上手...',
        timestamp: '2周前'
      },
      { 
        id: 9, 
        title: '旅行攻略规划',
        content: '《旅行建议》制定旅行计划时要考虑预算、时间、景点和住宿，提前做好攻略能让旅程更加顺利...',
        timestamp: '3周前'
      }
    ]
  };

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      {/* Status Bar */}
      <StatusBar />

      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-20 pt-14 bg-black">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <button onClick={() => setIsSidebarOpen(true)}>
              <Menu className="w-6 h-6 text-white" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span>带子</span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
              <span className="text-xs text-gray-500">DeepSeek</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button>
              <BellOff className="w-6 h-6 text-white" />
            </button>
            <button>
              <Phone className="w-6 h-6 text-white" />
            </button>
            <button>
              <Search className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
            onClick={() => setIsSidebarOpen(false)}
          />
          
          {/* Sidebar */}
          <div className="fixed top-0 left-0 bottom-0 w-80 bg-[#1a1a1a] z-50 overflow-y-auto">
            {/* Sidebar Header */}
            <div className="pt-14 px-5 pb-4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg">玥汐</h2>
                <button>
                  <Search className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              {/* New Chat Button */}
              <button className="w-full bg-[#2a2a2a] hover:bg-[#333333] rounded-lg px-4 py-3 flex items-center justify-center gap-2 mb-4 transition-colors">
                <RefreshCw className="w-4 h-4 text-white" />
                <span className="text-white">新建对话</span>
              </button>
            </div>

            {/* Menu Items */}
            <div className="px-5 mb-6">
              <button className="w-full flex items-center justify-between px-4 py-3 hover:bg-[#2a2a2a] rounded-lg transition-colors group mb-1">
                <div className="flex items-center gap-3">
                  <Bookmark className="w-5 h-5 text-gray-400" />
                  <span className="text-white">我的收藏</span>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400 -rotate-90" />
              </button>

              {/* My Assistants Section */}
              <div className="mt-1">
                <button 
                  onClick={() => setIsMyAssistantsExpanded(!isMyAssistantsExpanded)}
                  className="w-full flex items-center justify-between px-4 py-3 hover:bg-[#2a2a2a] rounded-lg transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <MessageCircle className="w-5 h-5 text-gray-400" />
                    <span className="text-white">我的智能体</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isMyAssistantsExpanded ? '' : '-rotate-90'}`} />
                </button>

                {/* User Created Assistants List */}
                {isMyAssistantsExpanded && (
                  <div className="mt-1 space-y-0.5">
                    {userAssistants.map((assistant) => (
                      <button
                        key={assistant.id}
                        onClick={() => {
                          setSelectedAssistant(assistant.id);
                          setIsSidebarOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                          selectedAssistant === assistant.id ? 'bg-[#2a2a2a]' : 'hover:bg-[#2a2a2a]'
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${assistant.color} flex items-center justify-center text-lg flex-shrink-0`}>
                          {assistant.avatar}
                        </div>
                        <div className="flex-1 text-left">
                          <span className="text-white text-sm">{assistant.name}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Group Section */}
            <div className="px-5 mb-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-gray-500">分组</span>
                <button className="text-gray-400 hover:text-white">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-[#2a2a2a] rounded-lg transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 text-gray-400">📁</div>
                  <span className="text-white text-sm">分组示例</span>
                </div>
                <div className="w-4 h-4 text-gray-400">📌</div>
              </button>
            </div>

            {/* Chat History */}
            <div className="px-5 pb-6">
              {/* Horizontal Time Filter Tabs */}
              <div className="flex gap-2 mb-4 overflow-x-auto scrollbar-hide">
                <button
                  onClick={() => setSelectedTimeFilter('today')}
                  className={`px-4 py-2 rounded-full text-xs whitespace-nowrap transition-all flex-shrink-0 ${
                    selectedTimeFilter === 'today'
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  今天
                </button>
                <button
                  onClick={() => setSelectedTimeFilter('week')}
                  className={`px-4 py-2 rounded-full text-xs whitespace-nowrap transition-all flex-shrink-0 ${
                    selectedTimeFilter === 'week'
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  一星期
                </button>
                <button
                  onClick={() => setSelectedTimeFilter('earlier')}
                  className={`px-4 py-2 rounded-full text-xs whitespace-nowrap transition-all flex-shrink-0 ${
                    selectedTimeFilter === 'earlier'
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  更早
                </button>
              </div>

              {/* Chat Cards - HomePage Style */}
              <div className="space-y-3">
                {chatHistory[selectedTimeFilter].map((chat) => (
                  <button
                    key={chat.id}
                    onClick={() => {
                      setIsSidebarOpen(false);
                      onOpenChat?.();
                    }}
                    className="w-full text-left bg-white/95 hover:bg-white rounded-2xl px-4 py-3 shadow-lg transition-all"
                  >
                    <h4 className="text-sm text-gray-800 mb-1.5">{chat.title}</h4>
                    <p className="text-xs text-gray-600 leading-relaxed line-clamp-2 mb-2">
                      {chat.content}
                    </p>
                    <span className="text-[10px] text-gray-400">{chat.timestamp}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Main Content */}
      {selectedAssistant ? (
        // Show Assistant Conversations - Full Screen Card Flow
        <div className="fixed inset-0 bg-black z-30">
          {(() => {
            const assistant = userAssistants.find(a => a.id === selectedAssistant);
            const conversations = assistantConversations[selectedAssistant] || [];
            
            return (
              <>
                {/* Status Bar */}
                <StatusBar />

                {/* Header */}
                <div className="fixed top-14 left-0 right-0 bg-black/95 backdrop-blur-md z-40 border-b border-gray-900">
                  <div className="flex items-center justify-between px-4 py-3">
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => setSelectedAssistant(null)}
                        className="text-white hover:text-gray-300 transition-colors"
                      >
                        <ChevronDown className="w-6 h-6 rotate-90" />
                      </button>
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${assistant?.color} flex items-center justify-center text-xl shadow-lg`}>
                          {assistant?.avatar}
                        </div>
                        <div>
                          <h2 className="text-white">{assistant?.name}</h2>
                          <p className="text-xs text-gray-500">共 {assistant?.conversationCount} 条对话</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <button className="text-white hover:text-gray-300 transition-colors">
                        <Search className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Chat Interface with Background */}
                <div className="relative h-screen overflow-hidden">
                  {/* Background Image with Blur */}
                  <div className="absolute inset-0">
                    <img
                      src={backgroundImage}
                      alt={assistant?.name || ''}
                      className="w-full h-full object-cover blur-sm"
                    />
                    {/* Dark Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/70"></div>
                  </div>

                  {/* Bottom Content Cards - Same position as HomePage */}
                  <div className="absolute left-4 right-16 z-10 space-y-2.5" style={{ bottom: '150px' }}>
                    {/* Description Card - Dark Gray Background */}
                    <div className="bg-gray-700/95 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-xl">
          <p className="text-sm text-gray-100 leading-relaxed line-clamp-3">
            简介 在他八岁的时候差点人们大量捕捉野人，自己的母亲被抓走，从此他对人类深恨至极，故意在水面引诱人类（然后把人类拖进海里），有的人想靠他抓回国家里，还有的人想靠他赚钱，都被他拖下水淹死了，…（
          </p>
        </div>

                    {/* Dialogue Card - White Background */}
                    <div className="bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-xl space-y-1.5">
          <p className="text-sm text-gray-800 leading-relaxed">
            <span className="text-gray-500">《慢慢浮出水面》</span>那个你好，我的尾巴好像受伤了你可以帮帮我吗？求求你
          </p>
          <p className="text-xs text-gray-500">《慢装自己受伤》</p>
        </div>
                  </div>

                  {/* Bottom Input Area */}
                  <div className="absolute left-4 right-4 z-10" style={{ bottom: '96px' }}>
                    <button 
                      onClick={onOpenAssistantChat}
                      className="w-full bg-[#2a2a2a]/95 backdrop-blur-md rounded-full px-4 py-2.5 flex items-center gap-3 shadow-xl hover:bg-[#333333]/95 transition-colors"
                    >
            <input
              type="text"
              placeholder="发送消息给智慧体"
              className="flex-1 bg-transparent outline-none text-white placeholder:text-gray-500 text-sm pointer-events-none"
              readOnly
            />
            <button className="flex-shrink-0 pointer-events-none">
              <div className="text-xl">😊</div>
            </button>
            <button className="flex-shrink-0 pointer-events-none">
              <Plus className="w-5 h-5 text-gray-400" />
            </button>
          </button>
                  </div>
                </div>
              </>
            );
          })()}
        </div>
      ) : (
        <div className="pt-32 px-4 pb-44 min-h-[calc(100vh-12rem)]">
          // Show Default Welcome Screen
          <div className="flex flex-col items-center justify-center">
            <div className="w-full max-w-2xl">
              <div className="p-8 mb-8 flex flex-col items-center justify-center">
                {/* Greeting */}
                <div className="text-center mb-12">
                  <h1 className="text-2xl bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                    Hi，今天从哪里开始?
                  </h1>
                </div>

                {/* Create AI Assistant Card */}
                <div className="w-full max-w-md">
                  <button 
                    onClick={onAddAssistant}
                    className="w-full bg-gradient-to-r from-purple-600/20 to-blue-600/20 hover:from-purple-600/30 hover:to-blue-600/30 border border-purple-500/30 hover:border-purple-500/50 rounded-3xl p-6 transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-purple-500/30">
                        <Plus className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1 text-left">
                        <h3 className="text-lg text-white mb-1">创建 AI 智能体</h3>
                        <p className="text-sm text-gray-400">打造属于你的专属智能助手</p>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {!selectedAssistant && (
        // Bottom Input Area - Only show when no assistant is selected
        <div className="fixed bottom-24 left-0 right-0 px-4 z-20">
          {/* Chat Input Box */}
          <div className="bg-[#2a2a2a]/95 backdrop-blur-md rounded-full px-4 py-2.5 flex items-center gap-3 shadow-xl">
            <input
              type="text"
              placeholder="发送消息给智慧体"
              className="flex-1 bg-transparent outline-none text-white placeholder:text-gray-500 text-sm"
              onFocus={() => setIsInputFocused(true)}
              onBlur={() => setIsInputFocused(false)}
            />
            <button className="flex-shrink-0">
              <div className="text-xl">😊</div>
            </button>
            <button className="flex-shrink-0">
              <Plus className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}