'use client';

import { useState, useEffect } from 'react';
import { Square } from 'lucide-react';

interface SlideData {
  id: number;
  image: string;
  title: string;
  description: string;
}

interface ImageSliderProps {
  slides: SlideData[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
}

export default function ImageSlider({ 
  slides, 
  autoPlay = true, 
  autoPlayInterval = 5000 
}: ImageSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!autoPlay || isHovered) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [autoPlay, autoPlayInterval, slides.length, isHovered]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div 
      className="relative w-full h-[210px] overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute inset-0 bg-black/50 z-10"></div>
      <div className="absolute inset-0 bg-gradient-to-br from-brand/20 via-brand/60 to-black z-10"></div>
      
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-brand via-black to-brand z-20"></div>
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-brand via-black to-brand z-20"></div>
      <div 
        className="flex transition-transform duration-[1500ms] ease-in-out h-full"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="w-full h-full flex-shrink-0 relative">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover grayscale"
            />
          </div>
        ))}
      </div>
      
      <div 
        className="flex transition-transform duration-[1500ms] ease-in-out h-full absolute inset-0 z-30"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="w-full h-full flex-shrink-0 flex items-center justify-start p-8">
            <div className="text-white w-[1280px] mx-auto">
              <h3 className="text-4xl font-bold font-montserrat uppercase mb-2">
                {slide.title}
              </h3>
              <p className="text-lg opacity-90 max-w-lg leading-relaxed">
                {slide.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-1 z-40">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-4 h-4 flex items-center justify-center ${
              index === currentSlide 
                ? 'border border-brand' 
                : 'border border-transparent'
            }`}
            aria-label={`슬라이드 ${index + 1}로 이동`}
          >
            <Square className={`w-2 h-2 flex-shrink-0 ${
              index === currentSlide ? 'text-brand fill-brand' : 'stroke-transparent fill-white/70'
            }`} />
          </button>
        ))}
      </div>
    </div>
  );
}
