'use client';

import { useState, useEffect } from 'react';

interface LogoData {
  id: number;
  name: string;
  image: string;
  isHighlighted?: boolean;
}

interface LogoSliderProps {
  logos?: LogoData[];
  autoPlay?: boolean;
  speed?: number;
  direction?: 'left' | 'right';
}

const defaultLogos: LogoData[] = [
  {
    id: 1,
    name: 'Partner 1',
    image: '/assets/partner/partner_1.png'
  },
  {
    id: 2,
    name: 'Partner 2',
    image: '/assets/partner/partner_1.png'
  },
  {
    id: 3,
    name: 'Partner 3',
    image: '/assets/partner/partner_1.png'
  },
  {
    id: 4,
    name: 'Partner 4',
    image: '/assets/partner/partner_1.png'
  },
  {
    id: 5,
    name: 'Partner 5',
    image: '/assets/partner/partner_1.png'
  },
  {
    id: 6,
    name: 'Partner 6',
    image: '/assets/partner/partner_1.png'
  },
  {
    id: 7,
    name: 'Partner 7',
    image: '/assets/partner/partner_1.png'
  },
  {
    id: 8,
    name: 'Partner 8',
    image: '/assets/partner/partner_1.png'
  },
  {
    id: 9,
    name: 'Partner 9',
    image: '/assets/partner/partner_1.png'
  }
];

export default function LogoSlider({ 
  logos = defaultLogos, 
  autoPlay = true, 
  speed = 30,
  direction = 'left'
}: LogoSliderProps) {
  const [currentPosition, setCurrentPosition] = useState(0);

  useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      setCurrentPosition(prev => {
        const newPosition = direction === 'left' 
          ? prev - 1 
          : prev + 1;
        
        // 무한 루프를 위해 위치 리셋
        if (Math.abs(newPosition) >= logos.length * 200) {
          return 0;
        }
        return newPosition;
      });
    }, speed);

    return () => clearInterval(interval);
  }, [autoPlay, speed, direction, logos.length]);

  return (
    <div className="relative w-full overflow-hidden" style={{ height: '200px' }}>
      
      <div 
        className="flex items-center whitespace-nowrap"
        style={{ 
          transform: `translateX(${currentPosition}px)`,
          transition: 'transform 0.1s linear'
        }}
      >
        {/* 첫 번째 세트 */}
        {logos.map((logo) => (
          <div
            key={`first-${logo.id}`}
            className="flex-shrink-0 flex items-center justify-center px-8 py-4 transition-all duration-300 hover:scale-110"
            style={{
              height: '240px'
            }}
          >
            <img
              src={logo.image}
              alt={logo.name}
              className="max-w-full max-h-full object-contain filter grayscale opacity-40 hover:opacity-100 hover:grayscale-0 hover:brightness-110 hover:hue-rotate-[0deg] hover:saturate-200 transition-all duration-300"
          
            />
          </div>
        ))}
        
        {/* 두 번째 세트 (무한 루프용) */}
        {logos.map((logo) => (
          <div
            key={`second-${logo.id}`}
            className={`flex-shrink-0 flex items-center justify-center px-8 py-4 transition-all duration-300 hover:scale-110 ${
              logo.isHighlighted ? 'bg-lime-400/10 border border-lime-400/30' : 'hover:bg-white/5'
            }`}
            style={{
              minWidth: '200px',
              height: '120px'
            }}
          >
            <img
              src={logo.image}
              alt={logo.name}
              className="max-w-full max-h-full object-contain filter grayscale opacity-40 hover:opacity-100 hover:grayscale-0 hover:brightness-110 hover:hue-rotate-[0deg] hover:saturate-200 transition-all duration-300"
              style={{
                maxWidth: '240px',
                maxHeight: '120px'
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
