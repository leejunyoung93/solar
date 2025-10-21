'use client';

import { useEffect, useRef, useState } from 'react';

interface SectionTitleProps {
  title: string;
  className?: string;
  align?: 'left' | 'center' | 'right';
}

export default function SectionTitle({ title, className = '', align = 'center' }: SectionTitleProps) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          console.log('섹션 진입 - 효과 시작');
          setIsVisible(true);
        } else {
          console.log('섹션 이탈');
          setIsVisible(false);
        }
      },
      { 
        threshold: 0.3,
        rootMargin: '0px 0px 0px 0px'
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={`flex items-center ${className}`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className={`mb-12 ${
          align === 'left' ? 'text-left' : 
          align === 'right' ? 'text-right' : 
          'text-center'
        }`}>
          <h2 className="text-5xl font-bold mb-4 uppercase font-montserrat">
            {title.split('').map((char, index) => {
              return (
                <span
                  key={index}
                  className="inline-block transition-all duration-300 ease-out"
                  style={{ 
                    opacity: isVisible ? 1 : 0.3,
                    color: isVisible ? '#ffffff' : '#6b7280',
                    transform: isVisible ? 'translateY(0px)' : 'translateY(-15px)',
                    transitionDelay: `${index * 100}ms`
                  }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              );
            })}
          </h2>
        </div>
      </div>
    </section>
  );
}