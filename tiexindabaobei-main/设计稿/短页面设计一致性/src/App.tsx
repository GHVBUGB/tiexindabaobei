import { useState } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { LoginPage } from './components/LoginPage';
import { HomePage } from './components/HomePage';
import { MessagePage } from './components/MessagePage';
import { ProfilePage } from './components/ProfilePage';
import { DiscoverPage } from './components/DiscoverPage';
import { CreatePage } from './components/CreatePage';
import { AssistantPage } from './components/AssistantPage';
import { ChatPage } from './components/ChatPage';
import { AssistantChatPage } from './components/AssistantChatPage';
import { CreateAssistantPage } from './components/CreateAssistantPage';
import { CreateAvatarImagePage } from './components/CreateAvatarImagePage';
import { CreateVideoPage } from './components/CreateVideoPage';
import { CreateVoicePage } from './components/CreateVoicePage';
import { CreateImagePage } from './components/CreateImagePage';
import { CreateStoryPage } from './components/CreateStoryPage';
import { CreateGroupPage } from './components/CreateGroupPage';
import { InspirationPage } from './components/InspirationPage';
import { MyDraftsPage } from './components/MyDraftsPage';
import { VoiceSettingsPage } from './components/VoiceSettingsPage';
import { ChatBackgroundMusicPage } from './components/ChatBackgroundMusicPage';
import { BottomSection } from './components/BottomSection';

type PageType = 'splash' | 'login' | 'home' | 'message' | 'discover' | 'profile' | 'create' | 'assistant' | 'chat' | 'assistantChat' | 'createAssistant' | 'createAvatarImage' | 'createVideo' | 'createVoice' | 'createImage' | 'createStory' | 'createGroup' | 'inspiration' | 'drafts' | 'voiceSettings' | 'chatMusic';

export default function App() {
  const [pageHistory, setPageHistory] = useState<PageType[]>(['home']); // 直接进入主页
  const [isLoggedIn, setIsLoggedIn] = useState(true); // 设置为已登录
  
  const currentPage = pageHistory[pageHistory.length - 1];

  const handleSplashFinish = () => {
    setPageHistory(['login']);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setPageHistory(['home']);
  };
  
  const handlePageChange = (page: PageType) => {
    setPageHistory([...pageHistory, page]);
  };

  const handleCloseCreate = () => {
    if (pageHistory.length > 1) {
      setPageHistory(pageHistory.slice(0, -1));
    }
  };

  const handleAddAssistant = () => {
    setPageHistory([...pageHistory, 'create']);
  };

  const handleCreateAssistant = () => {
    setPageHistory([...pageHistory, 'createAssistant']);
  };

  const handleCreateVideo = () => {
    setPageHistory([...pageHistory, 'createVideo']);
  };

  const handleCreateVoice = () => {
    setPageHistory([...pageHistory, 'createVoice']);
  };

  const handleCreateImage = () => {
    setPageHistory([...pageHistory, 'createImage']);
  };

  const handleCreateStory = () => {
    setPageHistory([...pageHistory, 'createStory']);
  };

  const handleCreateGroup = () => {
    setPageHistory([...pageHistory, 'createGroup']);
  };

  const handleOpenInspiration = () => {
    setPageHistory([...pageHistory, 'inspiration']);
  };

  const handleOpenDrafts = () => {
    setPageHistory([...pageHistory, 'drafts']);
  };

  const handleOpenChat = () => {
    setPageHistory([...pageHistory, 'chat']);
  };

  const handleOpenVoiceSettings = () => {
    setPageHistory([...pageHistory, 'voiceSettings']);
  };

  const handleOpenChatMusic = () => {
    setPageHistory([...pageHistory, 'chatMusic']);
  };

  const handleOpenAssistantChat = () => {
    setPageHistory([...pageHistory, 'assistantChat']);
  };

  const handleCreateAvatarImage = () => {
    setPageHistory([...pageHistory, 'createAvatarImage']);
  };

  const handleBack = () => {
    if (pageHistory.length > 1) {
      setPageHistory(pageHistory.slice(0, -1));
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Pages */}
      <div className={
        currentPage === 'splash' || currentPage === 'login' 
          ? '' 
          : currentPage === 'home' 
            ? 'pb-48' 
            : 'pb-24'
      }>
        {currentPage === 'splash' && <SplashScreen onFinish={handleSplashFinish} />}
        {currentPage === 'login' && <LoginPage onLogin={handleLogin} />}
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'message' && <MessagePage />}
        {currentPage === 'profile' && <ProfilePage onOpenChat={handleOpenChat} />}
        {currentPage === 'discover' && <DiscoverPage />}
        {currentPage === 'assistant' && <AssistantPage onAddAssistant={handleAddAssistant} onOpenChat={handleOpenChat} onOpenAssistantChat={handleOpenAssistantChat} />}
        {currentPage === 'chat' && <ChatPage onBack={handleBack} onOpenVoiceSettings={handleOpenVoiceSettings} onOpenChatMusic={handleOpenChatMusic} />}
        {currentPage === 'assistantChat' && <AssistantChatPage onBack={handleBack} />}
        {currentPage === 'create' && <CreatePage onClose={handleCloseCreate} onOpenDrafts={handleOpenDrafts} onOpenInspiration={handleOpenInspiration} onCreateAssistant={handleCreateAssistant} onCreateVideo={handleCreateVideo} onCreateVoice={handleCreateVoice} onCreateImage={handleCreateImage} onCreateStory={handleCreateStory} onCreateGroup={handleCreateGroup} />}
        {currentPage === 'createAssistant' && <CreateAssistantPage onBack={handleBack} onCreateAvatar={handleCreateAvatarImage} />}
        {currentPage === 'createAvatarImage' && <CreateAvatarImagePage onBack={handleBack} />}
        {currentPage === 'createVideo' && <CreateVideoPage onBack={handleBack} />}
        {currentPage === 'createVoice' && <CreateVoicePage onBack={handleBack} />}
        {currentPage === 'createImage' && <CreateImagePage onBack={handleBack} />}
        {currentPage === 'createStory' && <CreateStoryPage onBack={handleBack} />}
        {currentPage === 'createGroup' && <CreateGroupPage onBack={handleBack} />}
        {currentPage === 'inspiration' && <InspirationPage onClose={handleCloseCreate} />}
        {currentPage === 'drafts' && <MyDraftsPage onBack={handleBack} />}
        {currentPage === 'voiceSettings' && <VoiceSettingsPage onBack={handleBack} />}
        {currentPage === 'chatMusic' && <ChatBackgroundMusicPage onBack={handleBack} />}
      </div>

      {/* Bottom Section - Input + Navigation on Home, Navigation only on other pages, Hidden on specific pages */}
      <BottomSection 
        currentPage={currentPage} 
        onPageChange={handlePageChange} 
        showInput={currentPage === 'home'} 
        hideNav={currentPage === 'splash' || currentPage === 'login' || currentPage === 'create' || currentPage === 'chat' || currentPage === 'assistantChat' || currentPage === 'createAssistant' || currentPage === 'createAvatarImage' || currentPage === 'createVideo' || currentPage === 'createVoice' || currentPage === 'createImage' || currentPage === 'createStory' || currentPage === 'createGroup' || currentPage === 'inspiration' || currentPage === 'drafts' || currentPage === 'voiceSettings' || currentPage === 'chatMusic'}
      />
    </div>
  );
}