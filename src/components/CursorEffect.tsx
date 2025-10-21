'use client';

import { useEffect } from 'react';

export default function CursorEffect() {
  useEffect(() => {
    // 커서 요소 생성
    const cursor = document.createElement('div');
    const bigCircle = document.createElement('div');
    
    // 기본 클래스 설정
    const baseClasses = 'fixed pointer-events-none z-[9999] rounded-full -translate-x-1/2 -translate-y-1/2';
    const cursorClasses = `${baseClasses} w-[8px] h-[8px] transition-all duration-100 ease-out bg-brand`;
    const bigCircleClasses = `${baseClasses} w-10 h-10 transition-all duration-[400ms] ease-out bg-brand/20`;
    
    cursor.className = cursorClasses;
    bigCircle.className = bigCircleClasses;
    
    document.body.appendChild(cursor);
    document.body.appendChild(bigCircle);

    // 마우스 이동 처리
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e;
      
      cursor.style.left = `${x}px`;
      cursor.style.top = `${y}px`;
      bigCircle.style.left = `${x}px`;
      bigCircle.style.top = `${y}px`;
    };

    // 호버 가능한 요소 확인
    const isInteractiveElement = (target: HTMLElement): boolean => {
      return target.tagName === 'BUTTON' || 
             target.tagName === 'A' || 
             target.classList.contains('cursor-pointer');
    };

    // 커서 상태 업데이트
    const updateCursorState = (isHover: boolean, isInteractive: boolean = false) => {
      if (isInteractive) {
        cursor.className = `${baseClasses} ${isHover ? 'w-[14px] h-[14px]' : 'w-[8px] h-[8px]'} transition-all duration-100 ease-out bg-brand ${isHover ? 'shadow-[0_0_15px_rgba(255,8,8,1)]' : ''} -translate-x-1/2 -translate-y-1/2`;
        bigCircle.className = `${baseClasses} ${isHover ? 'w-12 h-12 bg-brand/30' : 'w-10 h-10 bg-brand/20'} transition-all duration-[500ms] ease-out -translate-x-1/2 -translate-y-1/2`;
      } else {
        cursor.className = `${baseClasses} w-[8px] h-[8px] transition-all duration-100 ease-out bg-brand ${isHover ? 'shadow-[0_0_10px_rgba(255,8,8,0.8)]' : ''} -translate-x-1/2 -translate-y-1/2`;
        bigCircle.className = bigCircleClasses;
      }
    };

    // 이벤트 핸들러
    const handleMouseEnter = () => updateCursorState(true);
    const handleMouseLeave = () => updateCursorState(false);
    
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      updateCursorState(true, isInteractiveElement(target));
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      updateCursorState(false, isInteractiveElement(target));
    };

    // 이벤트 리스너 등록
    const events = [
      ['mousemove', handleMouseMove],
      ['mouseenter', handleMouseEnter],
      ['mouseleave', handleMouseLeave],
      ['mouseover', handleMouseOver],
      ['mouseout', handleMouseOut]
    ] as const;

    events.forEach(([event, handler]) => {
      document.addEventListener(event, handler);
    });

    // 정리 함수
    return () => {
      events.forEach(([event, handler]) => {
        document.removeEventListener(event, handler);
      });
      
      if (cursor.parentNode) document.body.removeChild(cursor);
      if (bigCircle.parentNode) document.body.removeChild(bigCircle);
    };
  }, []);

  return null;
}
