'use client';

import { useState, useEffect } from 'react';
import { Volume2, MessageSquare, Headphones, HelpCircle, Phone, Mail, MessageCircle, Zap, Coins, Gamepad2, Zap as AutoIcon, Trophy, ExternalLink, Play, ArrowRight, ChevronUp, Bell, Megaphone, Shield, Eye, MapPin, Box, Monitor } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import SubSectionTitle from '@/components/ui/SubSectionTitle';
import CornerCutButton from '@/components/ui/CornerCutButton';
import ImageSlider from '@/components/ui/ImageSlider';
import LogoSlider from '@/components/ui/LogoSlider';
import ContactForm from '@/components/ui/ContactForm';
import Footer from '@/components/layout/Footer';

// 게임 데이터
const gamesData = [
  { id: 1, name: 'BLACKJACK', category: '카지노', image: '/assets/game/game_1.jpg' },
  { id: 2, name: 'ROULETTE', category: '카지노', image: '/assets/game/game_2.jpg' },
  { id: 3, name: 'BACCARAT', category: '카지노', image: '/assets/game/game_3.jpg' },
  { id: 4, name: 'BIG WHEEL', category: '카지노', image: '/assets/game/game_4.jpg' },
  { id: 5, name: 'POKER', category: '카지노', image: '/assets/game/game_2.jpg' },
  { id: 5, name: 'SLOT 777', category: '슬롯', image: '/assets/game/game_1.jpg' },
  { id: 6, name: 'MEGA SLOT', category: '슬롯', image: '/assets/game/game_2.jpg' },
  { id: 7, name: 'GOLD SLOT', category: '슬롯', image: '/assets/game/game_3.jpg' },
  { id: 8, name: 'DIAMOND SLOT', category: '슬롯', image: '/assets/game/game_4.jpg' },
  { id: 9, name: 'AUTO BETTING', category: '오토', image: '/assets/game/game_1.jpg' },
  { id: 10, name: 'SMART BETTING', category: '오토', image: '/assets/game/game_2.jpg' },
  { id: 11, name: 'AI BETTING', category: '오토', image: '/assets/game/game_3.jpg' },
  { id: 12, name: 'FOOTBALL BETTING', category: '스포츠', image: '/assets/game/game_1.jpg' },
  { id: 13, name: 'BASEBALL BETTING', category: '스포츠', image: '/assets/game/game_2.jpg' },
  { id: 14, name: 'BASKETBALL BETTING', category: '스포츠', image: '/assets/game/game_3.jpg' },
  { id: 15, name: 'VOLLEYBALL BETTING', category: '스포츠', image: '/assets/game/game_4.jpg' },
];

// 슬라이드 데이터
const slidesData = [
  {
    id: 1,
    image: '/assets/banner/banner_1.jpg',
    title: 'Premium Gaming Experience',
    description: '최고의 게임 경험을 제공하는 솔라벳에서 새로운 도전을 시작하세요'
  },
  {
    id: 2,
    image: '/assets/banner/banner_2.jpg',
    title: 'Live Casino Games',
    description: '실시간 딜러와 함께하는 생생한 카지노 게임의 재미를 느껴보세요'
  },
  {
    id: 3,
    image: '/assets/banner/banner_3.jpg',
    title: 'Sports Betting',
    description: '다양한 스포츠 경기에 베팅하고 승리의 기쁨을 만끽하세요'
  }
];


export default function Home() {
  const [selectedFilter, setSelectedFilter] = useState<'CASINO' | 'SLOT' | 'AUTO' | 'SPORTS'>('CASINO');
  const [isStatsVisible, setIsStatsVisible] = useState(false);
  const [counts, setCounts] = useState({ count1: 0, count2: 0, count3: 0, count4: 0 });

  const scrollToTop = () => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };


  // 통계 섹션 진입 감지 및 카운팅 애니메이션
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsStatsVisible(true);
          
          // 카운팅 애니메이션 시작
          const targets = { count1: 600, count2: 120, count3: 1200, count4: 4200 };
          const duration = 2000; // 2초
          const steps = 60; // 60프레임
          const stepDuration = duration / steps;
          
          let currentStep = 0;
          const timer = setInterval(() => {
            currentStep++;
            const progress = currentStep / steps;
            
            setCounts({
              count1: Math.floor(targets.count1 * progress),
              count2: Math.floor(targets.count2 * progress),
              count3: Math.floor(targets.count3 * progress),
              count4: Math.floor(targets.count4 * progress)
            });
            
            if (currentStep >= steps) {
              clearInterval(timer);
              setCounts(targets);
            }
          }, stepDuration);
        }
      },
      { threshold: 0.3 }
    );

    const statsSection = document.getElementById('stats-section');
    if (statsSection) {
      observer.observe(statsSection);
    }

    return () => observer.disconnect();
  }, []);
  
  // 필터링된 게임 데이터
  const getFilteredGames = () => {
    
    const categoryMap = {
      'CASINO': '카지노',
      'SLOT': '슬롯', 
      'AUTO': '오토',
      'SPORTS': '스포츠'
    };
    
    return gamesData.filter(game => game.category === categoryMap[selectedFilter as keyof typeof categoryMap]);
  };
  
  const filteredGames = getFilteredGames();
  return (
    <main className="min-h-screen bg-brand-dark overflow-x-hidden">
      <section 
        className="h-[720px] flex items-center justify-center relative pt-16 w-full"
        style={{
          backgroundImage: 'url(/assets/bg/slot_bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="w-[1280px] mx-auto flex items-center justify-start">
         <div className="relative text-left w-1/2 pl-16">
          <div className="relative mb-6 z-9">
            <p className="text-xl uppercase font-montserrat font-bold inline-block relative">
              <style jsx>{`
                p::after {
                  position: absolute;
                  content: "";
                  background: linear-gradient(90deg, #00130B 0%, #FF0808 100%);
                  width: 100px;
                  height: 2px;
                  top: 120%;
                  transform: translateY(-50%) rotate(180deg);
                  box-shadow: 0 0 8px rgba(255, 8, 8, 0.6);
                }
                p::after {
                  left: 0px;
                  background: linear-gradient(90deg, #00130B 0%, #FF0808 100%);
                }
              `}</style>
              Solar Bet
            </p>
          </div>
          <h1 className="text-7xl tracking-wide uppercase font-bold mb-4 text-white font-montserrat">
          The Best Online Betting Site
          </h1>
          <p className="text-base mb-8 opacity-80 animate-fade-in-up-delay-06 text-brand-gray" style={{ animationDelay: '2.7s' }}>
            짜릿한 승부의 순간, 당신의 열정이 머니가 되는 곳 실시간으로 이어지는 <br/>정산과 정직한 거래가 진짜 베팅의 재미를 완성합니다.          
          </p>
          <div className="flex justify-start gap-6">
            <CornerCutButton 
              size="md"
              className="animate-fade-in-up-delay-08"
              style={{ animationDelay: '3.2s' }}
            >
              Play Now
            </CornerCutButton>
            <CornerCutButton 
              size="md"
              className="animate-fade-in-up-delay-08"
              style={{ animationDelay: '3.2s' }}
              backgroundColor="white"
              textColor="#FF0808"
            >
              Read More
            </CornerCutButton>
          </div>
       
        </div>
        </div>
      </section>

      {/* 공지사항 섹션 */}
      <section className="py-4 relative group">
        <div className="relative overflow-hidden">
          {/* 왼쪽 블러 */}
          <div className="absolute left-0 top-0 w-48 h-full bg-gradient-to-r from-black to-transparent z-10"></div>
          {/* 오른쪽 블러 */}
          <div className="absolute right-0 top-0 w-48 h-full bg-gradient-to-l from-black to-transparent z-10"></div>
          
          <div className="flex animate-scroll group-hover:pause-animation">
            <div className="flex items-center space-x-16 whitespace-nowrap">
              <div className="flex items-center space-x-2 text-white text-base opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                <Megaphone className="w-4 h-4 text-brand" />
                <span>! 후 선입금 하셔야 빠른 충전됩니다.</span>
              </div>
              <div className="flex items-center space-x-2 text-white text-base opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                <Megaphone className="w-4 h-4 text-brand" />
                <span>GFG의 "PL 시리즈"와 "B 시리즈"가 출시되었습니다! 높은 당첨 확률과 큰 보상이 당신을 기다립니다!</span>
              </div>
              <div className="flex items-center space-x-2 text-white text-base opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                <Megaphone className="w-4 h-4 text-brand" />
                <span>※필독※ 타계좌, 펌뱅킹(토스, 핀크, 카카오페이, ATM기 입금 등)사용 시 두배의 수수료가 발생합니다.</span>
              </div>
              <div className="flex items-center space-x-2 text-white text-base opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                <Megaphone className="w-4 h-4 text-brand" />
                <span>신규 회원 가입 시 100% 보너스 이벤트가 진행 중입니다!</span>
              </div>
              <div className="flex items-center space-x-2 text-white text-base opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                <Megaphone className="w-4 h-4 text-brand" />
                <span>VIP 회원 전용 특별 혜택이 준비되어 있습니다.</span>
              </div>
            </div>
            {/* 무한 반복을 위한 복사본 */}
            <div className="flex items-center space-x-16 whitespace-nowrap ml-16">
              <div className="flex items-center space-x-2 text-white text-base opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                <Megaphone className="w-4 h-4 text-brand" />
                <span>! 후 선입금 하셔야 빠른 충전됩니다.</span>
              </div>
              <div className="flex items-center space-x-2 text-white text-base opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                <Megaphone className="w-4 h-4 text-brand" />
                <span>GFG의 "PL 시리즈"와 "B 시리즈"가 출시되었습니다! 높은 당첨 확률과 큰 보상이 당신을 기다립니다!</span>
              </div>
              <div className="flex items-center space-x-2 text-white text-base opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                <Megaphone className="w-4 h-4 text-brand" />
                <span>※필독※ 타계좌, 펌뱅킹(토스, 핀크, 카카오페이, ATM기 입금 등)사용 시 두배의 수수료가 발생합니다.</span>
              </div>
              <div className="flex items-center space-x-2 text-white text-base opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                <Megaphone className="w-4 h-4 text-brand" />
                <span>신규 회원 가입 시 100% 보너스 이벤트가 진행 중입니다!</span>
              </div>
              <div className="flex items-center space-x-2 text-white text-base opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                <Megaphone className="w-4 h-4 text-brand" />
                <span>VIP 회원 전용 특별 혜택이 준비되어 있습니다.</span>
              </div>
            </div>
          </div>
        </div>
      </section>
         <section id="stats-section" className="py-24 text-center">
          <p className="text-white text-4xl font-bold font-montserrat mb-4 uppercase">The Numbers Tell It All</p>
          <p className="text-base mb-16 opacity-80 text-brand-gray">
            수많은 파트너와 이용자가 증명하는 신뢰의 이름, 솔라벳
          </p>
             <div className="w-[1120px] mx-auto grid grid-cols-4 justify-items-center">
              <div 
                className={`flex flex-col items-center w-64 h-64 border border-brand-line rounded-full justify-center transition-all duration-700 ease-out ${
                  isStatsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '0.2s' }}
              >
                 <p className="text-6xl font-bold text-white font-montserrat leading-none">
                   {counts.count1}<span className="text-4xl align-middle ml-2 font-light">+</span>
                 </p>                 
                 <p className="text-white text-base uppercase font-montserrat mt-6">game provider</p>
              </div>

              <div 
                className={`flex flex-col items-center w-64 h-64 border border-brand-line rounded-full justify-center transition-all duration-700 ease-out ${
                  isStatsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '0.6s' }}
              >
                 <p className="text-6xl font-bold text-white font-montserrat leading-none">
                   {counts.count2}<span className="text-4xl align-middle ml-2 font-light">+</span>
                 </p>                 
                 <p className="text-white text-base uppercase font-montserrat mt-6">partner company</p>
              </div>

              <div 
                className={`flex flex-col items-center w-64 h-64 border border-brand-line rounded-full justify-center transition-all duration-700 ease-out ${
                  isStatsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '1.0s' }}
              >
                 <p className="text-6xl font-bold text-white font-montserrat leading-none">
                   {counts.count3 >= 1000 ? `${(counts.count3 / 1000).toFixed(1)}K` : counts.count3}<span className="text-4xl align-middle ml-2 font-light">+</span>
                 </p>                 
                 <p className="text-white text-base uppercase font-montserrat mt-6">clients recommend</p>
              </div>

              <div 
                className={`flex flex-col items-center w-64 h-64 border border-brand-line rounded-full justify-center transition-all duration-700 ease-out ${
                  isStatsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '1.4s' }}
              >
                 <p className="text-6xl font-bold text-white font-montserrat leading-none">
                   {counts.count4 >= 1000 ? `${(counts.count4 / 1000).toFixed(1)}K` : counts.count4}<span className="text-4xl align-middle ml-2 font-light">+</span>
                 </p>                 
                 <p className="text-white text-base uppercase font-montserrat mt-6">total clients</p>
              </div>
           </div>
         </section>

        <section>
          <div className="w-[1280px] mx-auto px-4">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <SubSectionTitle title="POPULAR GAMES" align="left" />
                <SectionTitle title="TOP RANKING GAMES" align="left" />
              </div>
              
              {/* 필터 네비게이션 */}
              <div className="flex gap-8">
            
              {/* CASINO */}
              <div className="group cursor-pointer" onClick={() => setSelectedFilter('CASINO')}>
                <div className="flex items-center justify-center">
                  <h3 className={`text-base font-bold uppercase transition-colors font-montserrat ${
                    selectedFilter === 'CASINO' 
                      ? 'text-brand border-b border-brand pb-1' 
                      : 'text-brand-gray group-hover:text-brand'
                  }`}>CASINO</h3>
                </div>
              </div>

              {/* SLOT */}
              <div className="group cursor-pointer" onClick={() => setSelectedFilter('SLOT')}>
                <div className="flex items-center justify-center">
                  <h3 className={`text-base font-bold uppercase transition-colors font-montserrat ${
                    selectedFilter === 'SLOT' 
                      ? 'text-brand border-b border-brand pb-1' 
                      : 'text-brand-gray group-hover:text-brand'
                  }`}>SLOT</h3>
                </div>
              </div>

              {/* AUTO */}
              <div className="group cursor-pointer" onClick={() => window.location.href = '/auto'}>
                <div className="flex items-center justify-center">
                  <h3 className={`text-base font-bold uppercase transition-colors font-montserrat ${
                    'text-brand-gray group-hover:text-brand'
                  }`}>AUTO</h3>
                </div>
              </div>

              {/* SPORTS */}
              <div className="group cursor-pointer" onClick={() => setSelectedFilter('SPORTS')}>
                <div className="flex items-center justify-center">
                  <h3 className={`text-base font-bold uppercase transition-colors font-montserrat ${
                    selectedFilter === 'SPORTS' 
                      ? 'text-brand border-b border-brand pb-1' 
                      : 'text-brand-gray group-hover:text-brand'
                  }`}>SPORTS</h3>
                </div>
              </div>
              </div>
            </div>
            
            {/* 게임 카드 그리드 */}
            <div className="grid grid-cols-4 gap-6 mt-4 mb-20 p-8 bg-brand-darkGray">
              {filteredGames.map((game, index) => (
                <div
                  key={game.id}
                  className="group cursor-default relative overflow-hidden transition-all duration-500 hover:scale-105 animate-fade-in-up"
                  style={{ 
                    animationDelay: `${index * 100}ms`,
                    animationFillMode: 'both',
                    clipPath: 'polygon(40px 0, 100% 0, 100% 100%, 0 100%, 0 40px)'
                  }}
                >
                  <div className="aspect-video relative">
                    <img 
                      src={game.image} 
                      alt={game.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    {/* 호버 시 표시되는 모든 요소들 */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-50">
                      {/* 붉은색 그라데이션 오버레이 */}
                      <div className="absolute inset-0 bg-gradient-to-t from-red-600/80 via-red-500/40 to-transparent"></div>
                      
                      {/* 게임 이름과 카테고리 */}
                      <div className="absolute bottom-4 left-4 right-4">
                        {/* 카테고리 태그 */}
                        <div className="mb-1">
                          <div className="inline-flex items-center">
                            <span className="text-white text-sm font-bold uppercase">{game.category}</span>
                          </div>
                        </div>
                        {/* 게임 이름 */}
                        <div className="mb-3">
                          <h3 className="text-white text-2xl font-oswald font-bold uppercase transition-colors duration-300 relative group-hover:after:w-full after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-white after:w-0 after:transition-all after:duration-300 after:delay-150 inline-block">{game.name}</h3>
                        </div>
                        {/* PLAY NOW 버튼 */}
                        <div>
                          <button className="text-white text-sm font-bold uppercase bg-red-600 hover:bg-red-700 px-4 py-2 transition-colors duration-300">
                            PLAY NOW
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* 전체보기 버튼 */}
            <div className="flex justify-center mt-8">
              <CornerCutButton 
                size="md"
              >
                View All
              </CornerCutButton>
            </div>
          </div>
        </section>

        {/* 이미지 슬라이드 섹션 */}
        <section className="w-full pt-32 pb-24">
          <ImageSlider 
            slides={slidesData}
            autoPlay={true}
            autoPlayInterval={5000}
          />
        </section>

        {/* 연락처 폼 섹션 */}
        <section className="w-full pb-16">
          <SubSectionTitle title="NONMEMBER INQUIRY" align="center" />
          <SectionTitle title="CONTACT US" align="center" />
          <ContactForm />
        </section>

        {/* 파트너 로고 슬라이더 섹션 */}
        <section className="w-full pb-4">
          <LogoSlider />
        </section>

        {/* 푸터 */}
        <Footer />


      {/* 고정 채팅 버튼 */}
      <div className="fixed bottom-20 right-6 z-50">
        <button className="w-[50px] h-[50px] bg-brand flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-100 hover:scale-110 group">
          <MessageCircle className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-100" />
        </button>
      </div>

      {/* 탑 버튼 */}
      <div className="fixed bottom-4 right-6 z-50">
        <button 
          onClick={scrollToTop}
          className="w-[50px] h-[50px] bg-white hover:bg-gray-100 flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-100 hover:scale-110 group"
        >
          <ChevronUp className="w-5 h-5 text-brand group-hover:scale-110 transition-transform duration-100" />
        </button>
      </div>
    </main>
  );
}
