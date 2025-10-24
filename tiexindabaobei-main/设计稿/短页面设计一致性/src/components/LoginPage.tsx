import { useState } from 'react';
import { Phone, Lock, Mail, MessageSquare } from 'lucide-react';

interface LoginPageProps {
  onLogin?: () => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [loginMethod, setLoginMethod] = useState<'phone' | 'email'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [verifyCode, setVerifyCode] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [agreed, setAgreed] = useState(false);

  const handleSendCode = () => {
    if (countdown > 0) return;
    // Send verification code logic here
    setCountdown(60);
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleLogin = () => {
    if (!agreed) {
      alert('请先同意用户协议和隐私政策');
      return;
    }
    onLogin?.();
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#E8D4A8]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#E8D4A8]/5 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Top Section - Logo */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 pb-12">
          {/* Logo */}
          <div className="mb-12 text-center">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#E8D4A8] to-[#C4A870] flex items-center justify-center shadow-2xl shadow-[#E8D4A8]/30">
              <div className="w-20 h-20 rounded-full bg-black flex items-center justify-center">
                <span className="text-4xl">✨</span>
              </div>
            </div>
            <h1 className="text-4xl mb-2 bg-gradient-to-r from-[#E8D4A8] via-[#F5E6C8] to-[#E8D4A8] bg-clip-text text-transparent">
              玥汐
            </h1>
            <p className="text-sm text-gray-400">欢迎来到智能体社交世界</p>
          </div>

          {/* Login Form */}
          <div className="w-full max-w-md">
            {/* Login Method Toggle */}
            <div className="flex gap-2 mb-6 bg-gray-900/50 p-1 rounded-full">
              <button
                onClick={() => setLoginMethod('phone')}
                className={`flex-1 py-2.5 rounded-full text-sm transition-all ${
                  loginMethod === 'phone'
                    ? 'bg-[#E8D4A8] text-black'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>手机号登录</span>
                </div>
              </button>
              <button
                onClick={() => setLoginMethod('email')}
                className={`flex-1 py-2.5 rounded-full text-sm transition-all ${
                  loginMethod === 'email'
                    ? 'bg-[#E8D4A8] text-black'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>邮箱登录</span>
                </div>
              </button>
            </div>

            {/* Phone Login Form */}
            {loginMethod === 'phone' && (
              <div className="space-y-4">
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="请输入手机号"
                    className="w-full bg-gray-900/50 border border-gray-800 rounded-2xl px-12 py-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#E8D4A8]/50 transition-colors"
                  />
                </div>
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="text"
                    value={verifyCode}
                    onChange={(e) => setVerifyCode(e.target.value)}
                    placeholder="请输入验证码"
                    className="w-full bg-gray-900/50 border border-gray-800 rounded-2xl px-12 py-4 pr-32 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#E8D4A8]/50 transition-colors"
                  />
                  <button
                    onClick={handleSendCode}
                    disabled={countdown > 0 || !phoneNumber}
                    className={`absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 rounded-xl text-sm transition-colors ${
                      countdown > 0 || !phoneNumber
                        ? 'text-gray-500 bg-gray-800/50'
                        : 'text-black bg-[#E8D4A8] hover:bg-[#E8D4A8]/80'
                    }`}
                  >
                    {countdown > 0 ? `${countdown}s` : '获取验证码'}
                  </button>
                </div>
              </div>
            )}

            {/* Email Login Form */}
            {loginMethod === 'email' && (
              <div className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="请输入邮箱地址"
                    className="w-full bg-gray-900/50 border border-gray-800 rounded-2xl px-12 py-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#E8D4A8]/50 transition-colors"
                  />
                </div>
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="text"
                    value={verifyCode}
                    onChange={(e) => setVerifyCode(e.target.value)}
                    placeholder="请输入验证码"
                    className="w-full bg-gray-900/50 border border-gray-800 rounded-2xl px-12 py-4 pr-32 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#E8D4A8]/50 transition-colors"
                  />
                  <button
                    onClick={handleSendCode}
                    disabled={countdown > 0 || !email}
                    className={`absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 rounded-xl text-sm transition-colors ${
                      countdown > 0 || !email
                        ? 'text-gray-500 bg-gray-800/50'
                        : 'text-black bg-[#E8D4A8] hover:bg-[#E8D4A8]/80'
                    }`}
                  >
                    {countdown > 0 ? `${countdown}s` : '获取验证码'}
                  </button>
                </div>
              </div>
            )}

            {/* Agreement */}
            <div className="mt-6 flex items-start gap-2">
              <button
                onClick={() => setAgreed(!agreed)}
                className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                  agreed
                    ? 'bg-[#E8D4A8] border-[#E8D4A8]'
                    : 'border-gray-600 hover:border-gray-500'
                }`}
              >
                {agreed && (
                  <svg className="w-3 h-3 text-black" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6L5 9L10 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </button>
              <p className="text-xs text-gray-400 leading-relaxed">
                我已阅读并同意
                <button className="text-[#E8D4A8] hover:text-[#E8D4A8]/80 mx-1">《用户协议》</button>
                和
                <button className="text-[#E8D4A8] hover:text-[#E8D4A8]/80 mx-1">《隐私政策》</button>
              </p>
            </div>

            {/* Login Button */}
            <button
              onClick={handleLogin}
              disabled={!verifyCode || !agreed}
              className={`w-full mt-6 py-4 rounded-2xl text-center transition-all ${
                !verifyCode || !agreed
                  ? 'bg-gray-800 text-gray-500'
                  : 'bg-gradient-to-r from-[#E8D4A8] to-[#C4A870] text-black hover:shadow-lg hover:shadow-[#E8D4A8]/30'
              }`}
            >
              登录
            </button>

            {/* Divider */}
            <div className="flex items-center gap-4 my-8">
              <div className="flex-1 h-px bg-gray-800"></div>
              <span className="text-xs text-gray-500">其他登录方式</span>
              <div className="flex-1 h-px bg-gray-800"></div>
            </div>

            {/* Third Party Login */}
            <div className="flex justify-center gap-6">
              <button className="w-12 h-12 rounded-full bg-gray-900/50 border border-gray-800 flex items-center justify-center hover:border-[#E8D4A8]/50 transition-colors">
                <span className="text-xl">📱</span>
              </button>
              <button className="w-12 h-12 rounded-full bg-gray-900/50 border border-gray-800 flex items-center justify-center hover:border-[#E8D4A8]/50 transition-colors">
                <span className="text-xl">💬</span>
              </button>
              <button className="w-12 h-12 rounded-full bg-gray-900/50 border border-gray-800 flex items-center justify-center hover:border-[#E8D4A8]/50 transition-colors">
                <span className="text-xl">🍎</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Notice */}
        <div className="pb-8 px-6 text-center">
          <p className="text-xs text-gray-600">
            玥汐不用于收集个人隐私信息或敏感数据
          </p>
        </div>
      </div>
    </div>
  );
}
