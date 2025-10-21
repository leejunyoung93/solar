'use client';

import { 
  ChevronDown,
  Sun,
  Languages,
  LogIn,
  User,
  UserCheck,
  Shield
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import CornerCutButton from '@/components/ui/CornerCutButton';

export default function Header() {
  const pathname = usePathname();
  const isMainPage = pathname === '/';
  
  return (
    <header className={`w-full z-50 transition-all duration-300 shadow-lg ${
      isMainPage 
        ? 'fixed top-0 left-0 bg-black/30 backdrop-blur-md' 
        : 'relative bg-brand-dark'
    }`}>
      <div className="px-4 py-2">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-1 text-white">
            <Languages size={14} />
            <select className="bg-transparent text-white text-sm font-orbitron border-none outline-none cursor-pointer">
              <option value="ko" className="bg-brand-dark text-white">한국어</option>
              <option value="en" className="bg-brand-dark text-white">English</option>
            </select>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1 text-white text-sm font-sans cursor-pointer hover:text-brand transition-colors opacity-60 hover:opacity-100">
              <LogIn className="w-4 h-4" />
              <span>로그인</span>
            </div>
            <div className="flex items-center space-x-1 text-white text-sm font-sans cursor-pointer hover:text-brand transition-colors opacity-60 hover:opacity-100">
              <User className="w-4 h-4" />
              <span>회원가입</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-2 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-6 lg:space-x-8">
            <Link href="/" className={`font-sans cursor-pointer transition-colors ${
              pathname === '/' ? 'text-brand hover:text-white' : 'text-white/60 hover:text-white'
            }`}>
              카지노
            </Link>
            <Link href="/slot" className={`font-sans cursor-pointer transition-colors ${
              pathname === '/slot' ? 'text-brand hover:text-white' : 'text-white hover:text-brand'
            }`}>
              슬롯
            </Link>
            <Link 
              href="/auto"
              className={`font-sans cursor-pointer transition-colors ${
                pathname === '/auto' ? 'text-brand hover:text-white' : 'text-white hover:text-brand'
              }`}
            >
              오토
            </Link>
            <div className="flex items-center space-x-1">
              <Link href="/sports" className={`font-sans cursor-pointer transition-colors ${
                pathname === '/sports' ? 'text-brand hover:text-white' : 'text-white hover:text-brand'
              }`}>
                스포츠
              </Link>
              <ChevronDown size={14} className={`${
                pathname === '/sports' ? 'text-brand' : 'text-white'
              }`} />
            </div>
          </div>

          <div className="flex items-center space-x-6 lg:space-x-8">
            <span className="text-white font-sans cursor-pointer hover:text-brand transition-colors">공지</span>
            <span className="text-white font-sans cursor-pointer hover:text-brand transition-colors">이벤트</span>
            <span className="text-white font-sans cursor-pointer hover:text-brand transition-colors">베팅규정</span>
            <CornerCutButton size="sm">
              비회원 문의
            </CornerCutButton>
          </div>
        </div>
      </div>
      {/* 중앙정렬로고 */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 text-white text-lg">
        LOGO IMAGE
      </div>
    </header>
  );
}
