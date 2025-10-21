'use client';

import { useEffect, useRef, useState } from 'react';

interface SubSectionTitleProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: 'left' | 'center' | 'right';
}

export default function SubSectionTitle({ title, subtitle, className = '', align = 'center' }: SubSectionTitleProps) {

  return (
    <section className={`py-8 ${className}`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center">
          {subtitle && (
            <p className="text-sm uppercase font-oswald tracking-wider text-brand-gray mb-2">
              {subtitle}
            </p>
          )}
          <div className={`flex items-center ${
            align === 'left' ? 'justify-start ml-14' : 
            align === 'right' ? 'justify-end' : 
            'justify-center'
          }`}>
            <h3 className="text-base font-bold uppercase text-brand-gray leading-none relative font-montserrat">
              <style jsx>{`
                h3::before,
                h3::after {
                  position: absolute;
                  content: "";
                  background: linear-gradient(90deg, #00130B 0%, #FF0808 100%);
                  width: 40px;
                  height: 2px;
                  top: 50%;
                  transform: translateY(-50%);
                  animation: borderAnim 1.2s infinite alternate ease-in-out;
                  box-shadow: 0 0 8px rgba(255, 8, 8, 0.6);
                }
                h3::before {
                  left: -60px;
                }
                h3::after {
                  right: -60px;
                  background: linear-gradient(270deg, #00130B 0%, #FF0808 100%);
                }
                @keyframes borderAnim {
                  0% {
                    opacity: 0.4;
                    transform: translateY(-50%) scaleX(0.6);
                    box-shadow: 0 0 4px rgba(255, 8, 8, 0.3);
                  }
                  100% {
                    opacity: 1;
                    transform: translateY(-50%) scaleX(1.4);
                    box-shadow: 0 0 12px rgba(255, 8, 8, 0.8);
                  }
                }
              `}</style>
              {title}
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
