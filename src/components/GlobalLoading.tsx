'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function GlobalLoading() {
  const [isLoading, setIsLoading] = useState(true);
  const [isClosing, setIsClosing] = useState(false);
  const [isProgressHidden, setIsProgressHidden] = useState(false);
  const [progress, setProgress] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    // 페이지 로드 시 로딩 시작
    setIsLoading(true);
    setIsClosing(false);
    setIsProgressHidden(false);
    setProgress(0);
    
    // 프로그래스 애니메이션
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 100);
    
    // 2초 후 프로그래스 바 사라지기 시작
    const progressTimer = setTimeout(() => {
      setIsProgressHidden(true);
      // 프로그래스 바 사라지는 효과 완료 후 상단/하단 섹션 움직이기 시작
      setTimeout(() => {
        setIsClosing(true);
        // 애니메이션 완료 후 완전히 숨김
        setTimeout(() => {
          setIsLoading(false);
        }, 1000);
      }, 200); // 프로그래스 바 사라지는 효과가 200ms 후에 상단/하단 섹션 시작
    }, 2000);

    return () => {
      clearTimeout(progressTimer);
      clearInterval(progressInterval);
    };
  }, [pathname]);

  if (!isLoading) return null;

  return (
    <>
      <style jsx>{`
        @keyframes blur-text {
          0% { filter: blur(0px); }
          100% { filter: blur(4px); }
        }
      `}</style>
      <div className="fixed inset-0 z-[9999]">
      {/* 상단 섹션 */}
      <div 
        className={`fixed top-0 left-0 w-full h-1/2 transition-transform duration-1000 ease-in-out z-[10000] bg-brand-dark ${
          isClosing ? '-translate-y-full' : 'translate-y-0'
        }`}
        style={{ 
          minHeight: '50vh'
        }}
      >
      </div>

      {/* 중앙 Progress Bar */}
      <div 
        className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ease-in-out z-[10001] ${
          isProgressHidden ? 'scale-x-[5] scale-y-0 opacity-0' : 'scale-x-100 scale-y-100 opacity-100'
        }`}
      >
        <div className="w-[600px] h-0.5 bg-brand/30 rounded-full relative overflow-visible">
          {/* 메인 프로그래스 바 */}
          <div 
            className="relative h-full rounded-full transition-all duration-300 ease-out bg-gradient-to-r from-brand to-brand-glow shadow-[0_0_30px_rgba(255,8,8,0.8)]"
            style={{ width: `${Math.min(progress, 100)}%` }}
          ></div>
        </div>
        
        {/* LOADING 텍스트 */}
        {!isProgressHidden && (
          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 text-white text-lg font-bold overflow-visible font-montserrat">
            {['L', 'O', 'A', 'D', 'I', 'N', 'G'].map((letter, index) => (
              <span
                key={index}
                style={{
                  display: 'inline-block',
                  margin: '0 5px',
                  color: '#f3f7fb',
                  animation: 'blur-text 1.5s infinite linear alternate',
                  animationDelay: `${index / 5}s`
                }}
              >
                {letter}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* 하단 섹션 */}
      <div 
        className={`fixed bottom-0 left-0 w-full h-1/2 transition-transform duration-1000 ease-in-out z-[10000] bg-brand-dark ${
          isClosing ? 'translate-y-full' : 'translate-y-0'
        }`}
        style={{ 
          minHeight: '50vh'
        }}
      >
      </div>
      </div>
    </>
  );
}
