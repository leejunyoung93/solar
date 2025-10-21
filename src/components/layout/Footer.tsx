'use client';

import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, Shield, Award, Clock, Users } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="">
      <div className="w-[1280px] mx-auto px-4">
        {/* 메인 푸터 컨텐츠 */}
            <div className="grid grid-cols-5 gap-6 mb-12">
              {/* 회사 정보 */}
              <div className="col-span-2 space-y-6 pr-16">
              <div>
                <h3 className="text-2xl font-bold text-white font-montserrat mb-2">Solar Bet</h3>
                <p className="text-brand-gray text-sm leading-relaxed">
                  최고의 온라인 베팅 경험을 제공하는 솔라벳에서 새로운 도전을 시작하세요. 
                  안전하고 신뢰할 수 있는 플랫폼으로 최고의 서비스를 제공합니다.
                </p>
              </div>
              
              {/* 소셜 미디어 */}
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 border border-brand hover:bg-brand/20 flex items-center justify-center transition-all duration-300">
                  <Facebook className="w-5 h-5 text-brand" />
                </a>
                <a href="#" className="w-10 h-10 border border-brand hover:bg-brand/20 flex items-center justify-center transition-all duration-300">
                  <Twitter className="w-5 h-5 text-brand" />
                </a>
                <a href="#" className="w-10 h-10 border border-brand hover:bg-brand/20 flex items-center justify-center transition-all duration-300">
                  <Instagram className="w-5 h-5 text-brand" />
                </a>
              </div>
            </div>

          {/* 게임 메뉴 */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 font-montserrat">GAMES</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-brand-gray hover:text-brand transition-colors duration-300 text-sm">Casino Games</a></li>
              <li><a href="#" className="text-brand-gray hover:text-brand transition-colors duration-300 text-sm">Slot Games</a></li>
              <li><a href="#" className="text-brand-gray hover:text-brand transition-colors duration-300 text-sm">Sports Betting</a></li>
              <li><a href="#" className="text-brand-gray hover:text-brand transition-colors duration-300 text-sm">Auto Betting</a></li>
            </ul>
          </div>

          {/* 지원 메뉴 */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 font-montserrat">SUPPORT</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-brand-gray hover:text-brand transition-colors duration-300 text-sm">Help Center</a></li>
              <li><a href="#" className="text-brand-gray hover:text-brand transition-colors duration-300 text-sm">Contact Us</a></li>
              <li><a href="#" className="text-brand-gray hover:text-brand transition-colors duration-300 text-sm">Live Chat</a></li>
            </ul>
          </div>

          {/* 연락처 정보 */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 font-montserrat">CONTACT</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-brand" />
                <span className="text-brand-gray text-sm">support@solarbet.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-brand" />
                <span className="text-brand-gray text-sm">+82 10-1234-5678</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-brand" />
                <span className="text-brand-gray text-sm">Seoul, South Korea</span>
              </div>
            </div>
          </div>
          </div>
        </div>

        {/* 하단 저작권 */}
        <div className="border-t border-brand-line py-8">
          <div className="text-center">
            <p className="text-brand-gray text-sm">
              © 2025 <span className="text-brand">Solarbet</span> . All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
  );
}
