'use client';

import { useState, useRef, useEffect } from 'react';
import { Coins, Target, BarChart3, DollarSign, Play, Pause, Settings, MoreVertical, Focus, RotateCcw, ChevronDown, Edit, X } from 'lucide-react';
import CornerCutButton from '@/components/ui/CornerCutButton';
import Alert from '@/components/ui/Alert';

// 총 금액 컴포넌트
const TotalAmount = ({ bettingOptions }: { bettingOptions: Array<{key: string, name: string, bettingAmount: number}> }) => {
  const totalAmount = bettingOptions.reduce((sum, opt) => sum + opt.bettingAmount, 0);
  
  return (
    <span className="text-lg font-bold">
      ${totalAmount.toLocaleString()}
    </span>
  );
};

export default function AutoPage() {
  const [isRunning, setIsRunning] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLeftExpanded, setIsLeftExpanded] = useState(false);
  const [isRightExpanded, setIsRightExpanded] = useState(false);
  const [bettingMode, setBettingMode] = useState('auto');
  const [isVideoHovered, setIsVideoHovered] = useState(false);
  const [selectedBettingOption, setSelectedBettingOption] = useState<string>('');
  const [bettingOptions, setBettingOptions] = useState<Array<{key: string, name: string, bettingAmount: number}>>([]);
  const [maxBetAmount, setMaxBetAmount] = useState(20000);
  const [showDropdown, setShowDropdown] = useState(false);
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [currentProfit, setCurrentProfit] = useState(1250); // 현재 손익 금액
  const [profitStop, setProfitStop] = useState(0); // 수익정지
  const [lossStop, setLossStop] = useState(0); // 손실정지
  const [bettingTypeFilter, setBettingTypeFilter] = useState('all'); // 베팅유형 필터
  const [showBettingTypeFilter, setShowBettingTypeFilter] = useState(false); // 베팅유형 필터 드롭다운
  const [rowStates, setRowStates] = useState<{[key: number]: boolean}>({}); // 각 행의 시작/정지 상태
  const [alertState, setAlertState] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {}
  });
  const [chipAnimation, setChipAnimation] = useState<{isAnimating: boolean, targetButton: string, amount: number}>({
    isAnimating: false,
    targetButton: '',
    amount: 0
  });
  const [chipMoveAnimation, setChipMoveAnimation] = useState<{isAnimating: boolean, targetButton: string, amount: number}>({
    isAnimating: false,
    targetButton: '',
    amount: 0
  });
  const [countdown, setCountdown] = useState(12); // 12초 카운트다운
  const [isCountdownActive, setIsCountdownActive] = useState(false);
  const [isBettingHistoryExpanded, setIsBettingHistoryExpanded] = useState(true); // 베팅 내역 펼침/접힘 상태
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false); // 설정 모달 상태
  const [activeSettingsTab, setActiveSettingsTab] = useState('amount'); // 설정 탭 상태 ('amount' | 'logic')
  const [editingPreset, setEditingPreset] = useState<number | null>(null); // 편집 중인 프리셋 번호
  const [expandedTables, setExpandedTables] = useState<Set<number>>(new Set()); // 펼쳐진 테이블들
  const [isDescriptionOn, setIsDescriptionOn] = useState(false); // 설명 on/off 상태
  const [presetName, setPresetName] = useState(''); // 프리셋 이름
  const [presetAmounts, setPresetAmounts] = useState<number[]>(Array(20).fill(0)); // 20단계 금액 설정
  const [selectedLogic, setSelectedLogic] = useState('A'); // 선택된 로직 (A 또는 B)
  const [tableLogicStates, setTableLogicStates] = useState<{[key: number]: string}>({}); // 각 테이블의 로직 상태
  
  // 베팅 내역 데이터
  const bettingHistoryData = [
    { id: 1, type: 'Hand', amount: '$100', value: 'B', time: '2024-01-15 14:32:15', result: '승리', profit: '+$150' },
    { id: 2, type: 'Auto', amount: '$50', value: 'P', time: '2024-01-15 14:28:42', result: '패배', profit: '-$50' },
    { id: 3, type: 'Hand', amount: '$200', value: 'B', time: '2024-01-15 14:25:18', result: '승리', profit: '+$300' },
    { id: 4, type: 'Auto', amount: '$75', value: 'P', time: '2024-01-15 14:22:33', result: '승리', profit: '+$112' },
    { id: 5, type: 'Hand', amount: '$150', value: 'B', time: '2024-01-15 14:19:07', result: '패배', profit: '-$150' }
  ];
  
  // 필터링된 데이터
  const filteredBettingHistory = bettingHistoryData.filter(item => {
    if (bettingTypeFilter === 'all') return true;
    return item.type.toLowerCase() === bettingTypeFilter;
  });

  // 오른쪽 영역 확장 시 베팅유형 필터를 auto로 설정
  useEffect(() => {
    if (isRightExpanded) {
      setBettingTypeFilter('auto');
    }
  }, [isRightExpanded]);

  // 카운트다운 타이머 로직
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isCountdownActive && countdown > 0) {
      interval = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            setIsCountdownActive(false);
            // 카운트다운 완료 시 로직 (예: 베팅 마감, 게임 시작 등)
            console.log('베팅 마감!');
            return 12; // 리셋
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isCountdownActive, countdown]);

  // 카운트다운 시작/정지 함수
  const toggleCountdown = () => {
    setIsCountdownActive(!isCountdownActive);
  };

  // 카운트다운 리셋 함수
  const resetCountdown = () => {
    setCountdown(12);
    setIsCountdownActive(false);
  };
  const dropdownRef = useRef<HTMLDivElement>(null);
  const bettingTypeFilterRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // 드롭다운 외부 클릭 시 닫기
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
      if (bettingTypeFilterRef.current && !bettingTypeFilterRef.current.contains(event.target as Node)) {
        setShowBettingTypeFilter(false);
      }
    };

    if (showDropdown || showBettingTypeFilter) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showDropdown, showBettingTypeFilter]);



  // 베팅 옵션 데이터
  const bettingOptionData = {
    'B': { name: 'Banker', odds: 1.95, color: 'red' },
    'P': { name: 'Player', odds: 2.0, color: 'blue' },
    'T': { name: 'Tie', odds: 8.0, color: 'green' },
    'BP': { name: 'Banker Pair', odds: 11.0, color: 'red' },
    'PP': { name: 'Player Pair', odds: 11.0, color: 'blue' }
  };

  // 베팅 옵션 선택 핸들러
  const handleBettingOptionClick = (optionKey: string) => {
    setSelectedBettingOption(optionKey);
    if (!bettingOptions.find(opt => opt.key === optionKey)) {
      const optionData = bettingOptionData[optionKey as keyof typeof bettingOptionData];
      setBettingOptions(prev => [...prev, { 
        key: optionKey, 
        name: optionData.name, 
        bettingAmount: 0 
      }]);
    }
  };

  // 베팅 금액 업데이트 핸들러
  const updateBettingAmount = (amount: number) => {
    if (selectedBettingOption) {
      // 총 금액이 20,000을 넘지 않도록 제한
      const currentTotal = bettingOptions.reduce((sum, opt) => sum + opt.bettingAmount, 0);
      if (currentTotal + amount > 20000) {
        return; // 20,000을 넘으면 아무것도 하지 않음
      }
      
      // 베팅 금액은 항상 업데이트
      setBettingOptions(prev => prev.map(opt => 
        opt.key === selectedBettingOption 
          ? { ...opt, bettingAmount: Math.min(opt.bettingAmount + amount, maxBetAmount) }
          : opt
      ));
      
      // 애니메이션은 중복되지 않을 때만 시작
      if (!chipAnimation.isAnimating) {
        setChipAnimation({ isAnimating: true, targetButton: selectedBettingOption, amount: amount });
        
        // 애니메이션 종료
        setTimeout(() => {
          setChipAnimation({ isAnimating: false, targetButton: '', amount: 0 });
        }, 600);
      }
    }
  };

  // 최대 베팅 금액 설정
  const setMaxBettingAmount = () => {
    if (selectedBettingOption) {
      // 총 금액이 20,000을 넘지 않도록 제한
      const currentTotal = bettingOptions.reduce((sum, opt) => sum + opt.bettingAmount, 0);
      const remainingAmount = 20000 - currentTotal;
      
      if (remainingAmount <= 0) {
        return; // 이미 20,000에 도달했으면 업데이트하지 않음
      }
      
      setBettingOptions(prev => prev.map(opt => 
        opt.key === selectedBettingOption 
          ? { ...opt, bettingAmount: Math.min(maxBetAmount, remainingAmount) }
          : opt
      ));
    }
  };

  // 베팅 금액 리셋 (금액만 초기화)
  const resetBettingAmount = () => {
    setBettingOptions(prev => prev.map(opt => ({ ...opt, bettingAmount: 0 })));
  };

  // 전체 초기화 (옵션과 금액 모두 초기화)
  const resetAllBetting = () => {
    setBettingOptions([]);
    setSelectedBettingOption('');
  };


  // Betting data based on mode
  const bettingData = {
    hand: {
      currentBet: '-',
      odds: '-',
      expectedPayout: '-'
    },
    auto: {
      currentBet: '$10,000',
      odds: '1.8x',
      expectedPayout: '$18,000'
    }
  };

  // Update betting mode based on sidebar expansion
  useEffect(() => {
    if (isLeftExpanded) {
      setBettingMode('hand');
    } else if (isRightExpanded) {
      setBettingMode('auto');
    }
  }, [isLeftExpanded, isRightExpanded]);

  const handleStartStop = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
    }
    setIsPlaying(!isPlaying);
    setIsRunning(!isRunning);
  };

  return (
    <main className="min-h-screen bg-brand-dark">
      <div className="h-[calc(100vh-96px)] flex w-full overflow-hidden">
        {/* Left Sidebar */}
        <div 
          className={`group relative transition-all duration-300 ease-in-out ${
            isLeftExpanded ? 'w-1/2' : 'w-1/4'
          } ${
            isRightExpanded 
              ? 'opacity-0 transform -translate-x-full pointer-events-none' 
              : 'opacity-100 transform translate-x-0'
          }`}
        >
          <div className="h-full flex flex-col">
            {/* Header */}
            <div 
              className="bg-brand-darkGray px-4 py-3 border-b border-brand-line flex items-center justify-between cursor-pointer hover:bg-brand-darkGray/80 transition-colors"
              // onClick={() => setIsLeftExpanded(!isLeftExpanded)}
            >
              <h2 className="text-white text-lg">Hand Betting</h2>
              {/* <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg> */}
            </div>
            
            {/* Content */}
              <div className="flex-1 p-4 overflow-y-auto">
                <div className="">

                  {/* 베팅 현황 */}
                  <div>
                    <h4 className="text-white text-sm font-medium mb-3">베팅 현황</h4>
                    
                    {/* 베팅 옵션 표시 */}
                  {bettingOptions.length > 0 && (
                    <div className="mb-4 space-y-2">
                      {bettingOptions.map(option => {

                        const getOptionColor = (key: string) => {
                          switch(key) {
                            case 'T': return 'text-white/60';
                            case 'BP': return 'text-red-500';
                            case 'PP': return 'text-blue-500';
                            case 'P': return 'text-blue-500';
                            case 'B': return 'text-red-500';
                            default: return 'text-brand';
                          }
                        };
                        
                        return (
                          <div key={option.key} className={`p-2 flex items-center justify-between ${
                            option.key === 'T' 
                              ? 'bg-green-500/10' 
                              : option.key === 'P'
                              ? 'bg-blue-500/10'
                              : option.key === 'B'
                              ? 'bg-red-500/10'
                              : option.key === 'PP'
                              ? 'bg-blue-500/10'
                              : option.key === 'BP'
                              ? 'bg-red-500/10'
                              : 'bg-brand/10'
                          }`}>
                            <div className="flex items-center gap-2">
                              <span className={`text-sm text-white/60`}>
                                {option.name}
                              </span>
                              <div className={`px-2 py-0 text-[10px] font-bold rounded ${
                                option.key === 'T' 
                                  ? 'bg-green-500 text-white' 
                                  : option.key === 'P'
                                  ? 'bg-blue-500 text-white'
                                  : option.key === 'B'
                                  ? 'bg-red-500 text-white'
                                  : option.key === 'PP'
                                  ? 'bg-blue-500 text-white'
                                  : option.key === 'BP'
                                  ? 'bg-red-500 text-white'
                                  : 'bg-red-500 text-white'
                              }`}>
                                {bettingOptionData[option.key as keyof typeof bettingOptionData].odds}x
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className={`text-xs ${
                                option.key === 'T' 
                                  ? 'text-green-500' 
                                  : option.key === 'P'
                                  ? 'text-blue-500'
                                  : option.key === 'B'
                                  ? 'text-red-500'
                                  : option.key === 'PP'
                                  ? 'text-blue-500'
                                  : option.key === 'BP'
                                  ? 'text-red-500'
                                  : 'text-green-500'
                              }`}>
                                ${option.bettingAmount.toLocaleString()}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                  
                  <div className="space-y-2">
                    {/* 상단: 페어 베팅 */}
                    <div className="grid grid-cols-2 gap-2">
                      <button 
                        onClick={() => handleBettingOptionClick('PP')}
                        className={`py-3 px-2 text-xs transition-colors border relative ${
                          selectedBettingOption === 'PP'
                            ? 'border-blue-500 text-blue-500 bg-blue-500/20'
                            : 'border-blue-500/50 text-blue-500/70 hover:border-blue-500 hover:text-blue-500 bg-transparent'
                        }`}
                      >
                        플레이어 페어
                        {chipAnimation.isAnimating && chipAnimation.targetButton === 'PP' && (
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div 
                              className="chip-css"
                              style={{
                                animation: 'chipDrop 0.6s ease-in-out forwards',
                                transform: 'rotateY(0deg)',
                                opacity: 0
                              }}
                            >
                            </div>
                            <div className="amount-text animate" style={{ color: '#3b82f6' }}>
                              +${chipAnimation.amount}
                            </div>
                          </div>
                        )}
                      </button>
                      <button 
                        onClick={() => handleBettingOptionClick('BP')}
                        className={`py-3 px-2 text-xs transition-colors border relative ${
                          selectedBettingOption === 'BP'
                            ? 'border-red-500 text-red-500 bg-red-500/20'
                            : 'border-red-500/50 text-red-500/70 hover:border-red-500 hover:text-red-500 bg-transparent'
                        }`}
                      >
                        뱅커 페어
                        {chipAnimation.isAnimating && chipAnimation.targetButton === 'BP' && (
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div 
                              className="chip-css banker"
                              style={{
                                animation: 'chipDrop 0.6s ease-in-out forwards',
                                transform: 'rotateY(0deg)',
                                opacity: 0
                              }}
                            >
                            </div>
                            <div className="amount-text animate" style={{ color: '#ef4444' }}>
                              +${chipAnimation.amount}
                            </div>
                          </div>
                        )}
                      </button>
                    </div>
                    
                    {/* 중간: 메인 베팅 (플레이어, 타이, 뱅커) */}
                    <div className="grid grid-cols-3 gap-2">
                      <button 
                        onClick={() => handleBettingOptionClick('P')}
                        disabled={bettingOptions.some(opt => opt.key === 'B')}
                        className={`py-3 px-2 text-xs transition-colors border relative ${
                          selectedBettingOption === 'P'
                            ? 'border-blue-500 text-blue-500 bg-blue-500/20'
                            : bettingOptions.some(opt => opt.key === 'B')
                            ? 'border-blue-500/30 text-blue-500/30 cursor-not-allowed bg-transparent'
                            : 'border-blue-500/50 text-blue-500/70 hover:border-blue-500 hover:text-blue-500 bg-transparent'
                        }`}
                      >
                        플레이어
                        {chipAnimation.isAnimating && chipAnimation.targetButton === 'P' && (
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div 
                              className="chip-css"
                              style={{
                                animation: 'chipDrop 0.6s ease-in-out forwards',
                                transform: 'rotateY(0deg)',
                                opacity: 0
                              }}
                            >
                            </div>
                            <div className="amount-text animate" style={{ color: '#3b82f6' }}>
                              +${chipAnimation.amount}
                            </div>
                          </div>
                        )}
                      </button>
                      <button 
                        onClick={() => handleBettingOptionClick('T')}
                        className={`py-3 px-2 text-xs transition-colors border relative ${
                          selectedBettingOption === 'T'
                            ? 'border-green-500 text-green-500 bg-green-500/20'
                            : 'border-green-500/50 text-green-500/70 hover:border-green-500 hover:text-green-500 bg-transparent'
                        }`}
                      >
                        무승부
                        {chipAnimation.isAnimating && chipAnimation.targetButton === 'T' && (
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div 
                              className="chip-css tie"
                              style={{
                                animation: 'chipDrop 0.6s ease-in-out forwards',
                                transform: 'rotateY(0deg)',
                                opacity: 0
                              }}
                            >
                            </div>
                            <div className="amount-text animate" style={{ color: '#10b981' }}>
                              +${chipAnimation.amount}
                            </div>
                          </div>
                        )}
                      </button>
                      <button 
                        onClick={() => handleBettingOptionClick('B')}
                        disabled={bettingOptions.some(opt => opt.key === 'P')}
                        className={`py-3 px-2 text-xs transition-colors border relative ${
                          selectedBettingOption === 'B'
                            ? 'border-red-500 text-red-500 bg-red-500/20'
                            : bettingOptions.some(opt => opt.key === 'P')
                            ? 'border-gray-500/30 text-gray-500/30 cursor-not-allowed bg-transparent'
                            : 'border-red-500/50 text-red-500/70 hover:border-red-500 hover:text-red-500 bg-transparent'
                        }`}
                      >
                        뱅커
                        {chipAnimation.isAnimating && chipAnimation.targetButton === 'B' && (
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div 
                              className="chip-css banker"
                              style={{
                                animation: 'chipDrop 0.6s ease-in-out forwards',
                                transform: 'rotateY(0deg)',
                                opacity: 0
                              }}
                            >
                            </div>
                            <div className="amount-text animate" style={{ color: '#ef4444' }}>
                              +${chipAnimation.amount}
                            </div>
                          </div>
                        )}
                      </button>
                    </div>
                    
                  </div>
                </div>


                {/* 베팅 금액 설정 */}
                  <div className="flex gap-2 mt-4">
                    {[1, 5, 10, 100, 1000].map((amount) => (
                      <button
                        key={amount}
                        onClick={() => updateBettingAmount(amount)}
                        className="flex-1 py-1.5 px-2 text-xs font-medium transition-colors bg-brand-darkGray text-white/60 hover:text-white"
                      >
                        +${amount}
                      </button>
                    ))}
                  </div>
                  
                  {/* 리셋 버튼 */}
                  <div className="mt-2 mb-4">
                    <button
                      onClick={resetBettingAmount}
                      className="w-full py-1.5 px-2 text-xs font-medium transition-colors bg-brand-darkGray text-white/60 hover:text-white flex items-center justify-center"
                      title="금액 리셋"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
                        <path d="M3 3v5h5"/>
                      </svg>
                    </button>
                  </div>
                
                {/* 현재 베팅 금액 표시 */}
                <div className="mb-3 p-2 border-t border-b border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-sm">총 금액:</span>
                    <TotalAmount bettingOptions={bettingOptions} />
                  </div>
                </div>
                
                {/* 베팅 시작 버튼 */}
                <div className="pt-4 flex gap-2">
                  <button
                    onClick={resetAllBetting}
                    disabled={bettingOptions.length === 0}
                    className="flex-1 py-2 px-4 text-sm font-medium bg-white/20 text-white hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    초기화
                  </button>
                  <button
                    className="flex-1 py-2 px-4 text-sm font-medium bg-brand text-white hover:bg-red-600 transition-colors"
                  >
                    베팅 시작
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className={`flex flex-col relative bg-brand-darkGray px-4 w-1/2 flex-shrink-0 transition-all duration-300 ease-in-out overflow-y-auto ${
          isRightExpanded ? '-ml-[25%]' : ''
        } ${
          isLeftExpanded ? '-mr-[25%]' : ''
        }`}>
          <div className="w-full max-w-4xl relative">
            <div 
              className="aspect-video w-full relative group"
              onMouseEnter={() => setIsVideoHovered(true)}
              onMouseLeave={() => setIsVideoHovered(false)}
            >
              {/* Game Start Alert */}
              <div className="absolute top-4 left-4 right-4 z-20">
                <div className="bg-brand-darkGray/90 backdrop-blur-sm border border-brand/30 px-4 py-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-brand rounded-full animate-pulse" style={{animationDuration: '0.8s'}}></div>
                      <span className="text-white text-sm font-medium">이제 곧 게임이 시작됩니다</span>
                    </div>
                    <span className="text-white text-sm font-medium">남은시간: <span className="text-brand">{countdown}s</span></span>
                  </div>
                </div>
              </div>
              
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                controls={isVideoHovered}
                loop
                muted
              >
                <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
                <source src="https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              {/* 오버레이 컨트롤 */}
              <div className={`absolute inset-0 flex items-center justify-center z-10 transition-opacity duration-300 pointer-events-none ${
                !isPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
              }`}>
                <button 
                  onClick={handleStartStop}
                  className="bg-brand text-white p-2 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-brand/50 hover:shadow-2xl backdrop-blur-sm w-16 h-16 flex items-center justify-center pointer-events-auto"
                >
                  {isRunning ? (
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                    </svg>
                  ) : (
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>
            {/* Balance Display */}
          <div className="border-t border-b border-brand-line px-2 py-4 mb-4">
            
            {/* Content Section */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 w-1/3">
                <div>
                  <p className="text-white/60 text-sm">현재 잔액</p>
                  <p className="text-white text-2xl font-bold">$1,904,520</p>
                </div>
              </div>
              <div>
                            {/* Betting Mode Selector */}
                             <div className="mb-4">
               <div className="flex items-center gap-3">
                 <span className={`text-sm font-medium transition-colors ${
                   bettingMode === 'hand' ? 'text-white' : 'text-white/40'
                 }`}>
                   Hand
                 </span>
                 <div className="relative">
                 <button
                     className="w-12 h-6 bg-white/10 rounded-full relative transition-all duration-300 focus:outline-none"
                     onClick={() => setBettingMode(bettingMode === 'hand' ? 'auto' : 'hand')}
                   >
                     <div className={`w-4 h-4 bg-brand rounded-full absolute top-1 transition-all duration-300 ${
                       bettingMode === 'hand' ? 'left-1' : 'left-7'
                     }`} />
                   </button>
                 </div>
                 <span className={`text-sm font-medium transition-colors ${
                   bettingMode === 'auto' ? 'text-white' : 'text-white/40'
                 }`}>
                   Auto
                 </span>
               </div>
             </div>
                <div className="grid grid-cols-3 gap-6">
                  <div className="flex items-center gap-2 w-32">
                    <div className="w-8 h-8 bg-transparent border border-white/20 flex items-center justify-center mr-2">
                      <svg className="w-4 h-4 text-brand" fill="currentColor" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
                        <circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" strokeWidth="1"/>
                        <circle cx="12" cy="12" r="2" fill="currentColor"/>
                      </svg>
                    </div>
                     <div className="flex-1">
                       <p className="text-white/60 text-sm">현재 베팅</p>
                       <p className="text-white text-lg font-semibold">{bettingData[bettingMode as keyof typeof bettingData].currentBet}</p>
                     </div>
                  </div>
                  <div className="flex items-center gap-2 w-32">
                    <div className="w-8 h-8 bg-transparent border border-white/20 flex items-center justify-center mr-2">
                      <BarChart3 className="w-4 h-4 text-brand" />
                    </div>
                     <div className="flex-1">
                       <p className="text-white/60 text-sm">배당률</p>
                       <p className="text-white text-lg font-semibold">{bettingData[bettingMode as keyof typeof bettingData].odds}</p>
                     </div>
                  </div>
                  <div className="flex items-center gap-2 w-32">
                    <div className="w-8 h-8 bg-transparent border border-white/20 flex items-center justify-center mr-2">
                      <DollarSign className="w-4 h-4 text-brand" />
                    </div>
                     <div className="flex-1">
                       <p className="text-white/60 text-sm">예상 수익</p>
                       <p className="text-white text-xl font-bold">{bettingData[bettingMode as keyof typeof bettingData].expectedPayout}</p>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
            {/* Betting History Table */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white text-lg font-semibold">베팅 내역</h3>
                <button 
                  onClick={() => setIsBettingHistoryExpanded(!isBettingHistoryExpanded)}
                  className="w-6 h-6 flex items-center justify-center text-white/60 hover:text-brand transition-colors"
                >
                  <svg 
                    className={`w-4 h-4 transition-transform duration-300 ${
                      isBettingHistoryExpanded ? 'rotate-180' : 'rotate-0'
                    }`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
              <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isBettingHistoryExpanded 
                  ? 'max-h-screen' 
                  : 'max-h-0'
              }`}>
                <div className="transform transition-all duration-300 ease-in-out py-2">
                  <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/20">
                      <th className="text-left text-white/80 text-sm py-3 px-4">
                        <div className="flex items-center gap-2">
                          <span>배팅유형</span>
                          <div className="relative" ref={bettingTypeFilterRef}>
                            <button 
                              className="w-4 h-4 flex items-center justify-center text-white/60 hover:text-white transition-colors"
                              onClick={() => setShowBettingTypeFilter(!showBettingTypeFilter)}
                            >
                              <ChevronDown className="w-3 h-3" />
                            </button>
                            {showBettingTypeFilter && (
                              <div className="absolute top-6 left-0 w-24 bg-brand-darkGray shadow-lg z-50">
                                <div className="py-1">
                                  <button 
                                    className={`w-full text-left px-3 py-1 text-xs transition-colors ${
                                      bettingTypeFilter === 'all' 
                                        ? 'text-brand bg-brand/20' 
                                        : 'text-white/60 hover:text-white hover:bg-white/10'
                                    }`}
                                    onClick={() => {
                                      setBettingTypeFilter('all');
                                      setShowBettingTypeFilter(false);
                                    }}
                                  >
                                    전체
                                  </button>
                                  <button 
                                    className={`w-full text-left px-3 py-1 text-xs transition-colors ${
                                      bettingTypeFilter === 'auto' 
                                        ? 'text-brand bg-brand/20' 
                                        : 'text-white/60 hover:text-white hover:bg-white/10'
                                    }`}
                                    onClick={() => {
                                      setBettingTypeFilter('auto');
                                      setShowBettingTypeFilter(false);
                                    }}
                                  >
                                    Auto
                                  </button>
                                  <button 
                                    className={`w-full text-left px-3 py-1 text-xs transition-colors ${
                                      bettingTypeFilter === 'hand' 
                                        ? 'text-brand bg-brand/20' 
                                        : 'text-white/60 hover:text-white hover:bg-white/10'
                                    }`}
                                    onClick={() => {
                                      setBettingTypeFilter('hand');
                                      setShowBettingTypeFilter(false);
                                    }}
                                  >
                                    Hand
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </th>
                      <th className="text-left text-white/80 text-sm py-3 px-4">베팅금액</th>
                      <th className="text-left text-white/80 text-sm py-3 px-4">베팅값</th>
                      <th className="text-left text-white/80 text-sm py-3 px-4">시간</th>
                      <th className="text-right text-white/80 text-sm py-3 px-4">결과</th>
                      <th className="text-right text-white/80 text-sm py-3 px-4">수익</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBettingHistory.map((item) => (
                      <tr 
                        key={item.id} 
                        className="border-b border-white/10 hover:bg-brand-darkGray/80 transition-colors"
                      >
                        <td className="text-white text-sm py-3 px-4">{item.type}</td>
                        <td className="text-white text-sm py-3 px-4">{item.amount}</td>
                        <td className="text-white text-sm py-3 px-4">{item.value}</td>
                        <td className="text-white text-sm py-3 px-4">{item.time}</td>
                        <td className={`text-right text-sm py-3 px-4 ${item.result === '승리' ? 'text-green-400' : 'text-red-400'}`}>
                          {item.result}
                        </td>
                        <td className={`text-right text-sm py-3 px-4 ${item.profit.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                          {item.profit}
                        </td>
                    </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {/* Pagination */}
              <div className="flex items-center justify-center mt-4 mb-6 px-4">
                <div className="flex items-center gap-2">
                  <button className="w-8 h-8 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  
                  <div className="flex items-center gap-1">
                    <button className="w-8 h-8 bg-brand text-white text-sm">1</button>
                    <button className="w-8 h-8 text-white/60 hover:text-white hover:bg-white/10 text-sm">2</button>
                    <button className="w-8 h-8 text-white/60 hover:text-white hover:bg-white/10 text-sm">3</button>
                    <span className="text-white/40 text-sm px-2">...</span>
                    <button className="w-8 h-8 text-white/60 hover:text-white hover:bg-white/10 text-sm">10</button>
                  </div>
                  
                  <button className="w-8 h-8 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>

        {/* Right Betslip Sidebar */}
        <div 
          className={`group relative transition-all duration-300 ease-in-out  ${
            isRightExpanded ? 'w-1/2' : 'w-1/4'
          } ${
            isLeftExpanded 
              ? 'opacity-0 transform translate-x-full pointer-events-none' 
              : 'opacity-100 transform translate-x-0'
          }`}
        >
            <div className="h-full flex flex-col">
              {/* Header */}
              <div 
                className="bg-brand-darkGray px-4 py-3 border-b border-brand-line flex items-center justify-between"
              >
                <h2 className="text-white text-lg">Auto Betting</h2>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setIsSettingsModalOpen(true)}
                    className="w-6 h-6 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <Settings className="w-4 h-4" />
                  </button>
                  <div className="flex items-center gap-2">
                    <button 
                      className="w-6 h-6 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                      onClick={() => setIsRightExpanded(!isRightExpanded)}
                    >
                      <Focus className="w-4 h-4" />
                    </button>
                    <div className="relative" ref={dropdownRef}>
                      <button 
                        className="w-6 h-6 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                        onClick={() => setShowDropdown(!showDropdown)}
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    
                    {showDropdown && (
                      <div className="absolute right-0 top-8 w-48 bg-brand-darkGray shadow-lg z-50">
                        <div className="py-1">
                          <button 
                            className="w-full text-left px-4 py-2 text-sm text-white hover:bg-white/10 transition-colors"
                            onClick={() => {
                              setShowDropdown(false);
                              setAlertState({
                                isOpen: true,
                                title: '전체 시작',
                                message: '모든 자동 베팅을 시작하시겠습니까?',
                                onConfirm: () => {
                                  // 전체 시작 로직
                                  console.log('전체 시작 실행');
                                }
                              });
                            }}
                          >
                            전체 시작
                          </button>
                          <button 
                            className="w-full text-left px-4 py-2 text-sm text-white hover:bg-white/10 transition-colors"
                            onClick={() => {
                              setShowDropdown(false);
                              setAlertState({
                                isOpen: true,
                                title: '전체 정지',
                                message: '모든 자동 베팅을 정지하시겠습니까?',
                                onConfirm: () => {
                                  // 전체 정지 로직
                                  console.log('전체 정지 실행');
                                }
                              });
                            }}
                          >
                            전체 정지
                          </button>
                          <button 
                            className="w-full text-left px-4 py-2 text-sm text-white hover:bg-white/10 transition-colors"
                            onClick={() => {
                              setShowDropdown(false);
                              setAlertState({
                                isOpen: true,
                                title: '전체 손익 리셋',
                                message: '모든 손익을 초기화하시겠습니까?',
                                onConfirm: () => {
                                  // 전체 손익 리셋 로직
                                  console.log('전체 손익 리셋 실행');
                                }
                              });
                            }}
                          >
                            전체 손익 리셋
                          </button>
                          <button 
                            className="w-full text-left px-4 py-2 text-sm text-white hover:bg-white/10 transition-colors"
                            onClick={() => {
                              setShowDropdown(false);
                              setAlertState({
                                isOpen: true,
                                title: '전체 로직 리셋',
                                message: '모든 베팅 로직을 초기화하시겠습니까?',
                                onConfirm: () => {
                                  // 전체 로직 리셋 로직
                                  console.log('전체 로직 리셋 실행');
                                }
                              });
                            }}
                          >
                            전체 로직 리셋
                          </button>
                        </div>
                      </div>
                    )}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* 수익정지/손실정지 */}
              <div className="px-4 py-3 border-b border-white/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-white/60 text-sm">수익정지</span>
                      <span className="text-green-400 text-sm font-medium">${profitStop.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-white/60 text-sm">손실정지</span>
                      <span className="text-red-400 text-sm font-medium">${lossStop.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* 현재 손익 금액 */}
              <div className="px-4 py-3 border-b border-white/10">
                <div className="flex items-center justify-between">
                  <span className="text-white/60 text-sm">현재 손익</span>
                  <span className={`text-lg font-bold ${currentProfit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {currentProfit >= 0 ? '+' : ''}${currentProfit.toLocaleString()}
                  </span>
                </div>
              </div>
              
              {/* 테이블 */}
              <div className="flex-1 overflow-y-auto">
                <table className="w-full table-fixed">
                  <thead className="sticky top-0 z-20">
                    <tr className="border-b border-white/20 bg-brand-darkGray">
                      <th className="text-left text-white/80 text-xs py-3 px-2 w-10">T</th>
                      <th className="text-left text-white/80 text-xs py-3 px-2 w-12">로직</th>
                      <th className="text-left text-white/80 text-xs py-3 px-2 w-16">단계</th>
                      {isRightExpanded && (
                        <th className="text-left text-white/80 text-xs py-3 px-2 w-16">베팅금액</th>
                      )}
                      <th className="text-left text-white/80 text-xs py-3 px-2 w-12">베팅값</th>
                      {isRightExpanded && (
                        <>
                          <th className="text-left text-white/80 text-xs py-3 px-2 w-20">수익정지</th>
                          <th className="text-left text-white/80 text-xs py-3 px-2 w-20">손실정지</th>
                        </>
                      )}
                      {isRightExpanded && (
                        <th className="text-right text-white/80 text-xs py-3 px-2 w-16">손익</th>
                      )}
                      {isRightExpanded && (
                        <th className="text-right text-white/80 text-xs py-3 px-2 w-20">동작</th>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {Array.from({ length: 20 }, (_, i) => i + 1).map((item, index) => (
                        <tr 
                          key={item} 
                          className={`border-b border-white/10 hover:bg-brand-darkGray/80 transition-colors ${
                            rowStates[item] ? 'bg-brand/10' : ''
                          }`}
                        >
                          <td className="text-white text-xs py-3 px-2 pl-4">T{item}</td>
                          <td className="text-white text-xs py-3 px-2">A</td>
                          <td className="text-white text-xs py-3 px-2">1단계</td>
                          {isRightExpanded && (
                            <td className="text-white text-xs py-3 px-2">$100</td>
                          )}
                          <td className="text-white text-xs py-3 px-2 relative">
                            <div 
                              className="relative cursor-pointer"
                              onMouseEnter={() => isRightExpanded && setHoveredRow(item)}
                              onMouseLeave={() => isRightExpanded && setHoveredRow(null)}
                            >
                              {index % 2 === 0 ? 'B' : 'P'}
                              {isRightExpanded && hoveredRow === item && (
                                <div className="absolute top-full left-0 bg-brand-darkGray px-1 py-1 z-10 border border-white/20 w-fit">
                                  <div className="flex">
                                    {Array.from({ length: 13 }, (_, i) => {
                                      const char = i < 7 ? 'B' : i < 9 ? 'P' : 'B';
                                      const isMainColor = i === 0; // 첫 번째 문자 (인덱스 0)를 메인 컬러로
                                      return (
                                        <span 
                                          key={i} 
                                          className={`text-xs ${isMainColor ? 'text-brand' : 'text-white'}`}
                                        >
                                          {char}
                                        </span>
                                      );
                                    })}
                                  </div>
                                </div>
                              )}
                            </div>
                          </td>
                          {isRightExpanded && (
                            <>
                              <td className="text-white text-xs py-3 px-2">$500</td>
                              <td className="text-white text-xs py-3 px-2">$200</td>
                            </>
                          )}
                          {isRightExpanded && (
                            <td className="text-white text-xs py-3 px-2 text-right">
                              <div className="flex items-center justify-end gap-1">
                                <div className="flex items-center gap-1">
                                  {index < 3 ? (
                                    <div className="w-4 h-4 flex items-center justify-center text-white/40 animate-pulse">▼</div>
                                  ) : index < 5 ? (
                                    <div className="w-4 h-4 flex items-center justify-center text-red-400 animate-pulse">▼</div>
                                  ) : (
                                    <div className="w-4 h-4 flex items-center justify-center text-green-400 animate-pulse">▲</div>
                                  )}
                                  <span className={`${
                                    index < 3 
                                      ? 'text-white/40' 
                                      : index < 5 
                                        ? 'text-red-400' 
                                        : 'text-green-400'
                                  }`}>
                                    {index < 3 ? '$0' : index < 5 ? '-$606' : '+$606'}
                                  </span>
                                </div>
                                <button 
                                  className={`w-6 h-6 flex items-center justify-center transition-colors ${
                                    index < 3 
                                      ? 'text-white/40 bg-white/5' 
                                      : 'text-white/60 hover:text-brand bg-white/10'
                                  }`}
                                  disabled={index < 3}
                                  onClick={() => {
                                    // 손익 리셋 로직
                                  }}
                                >
                                  <RotateCcw className="w-3 h-3" />
                                </button>
                              </div>
                            </td>
                          )}
                          {isRightExpanded && (
                            <td className="text-white text-xs py-3 px-2 pr-4 text-right">
                              <div className="flex justify-end gap-1">
                                <button 
                                  className="w-6 h-6 flex items-center justify-center text-white/60 hover:text-brand bg-white/10 transition-colors"
                                  onClick={() => {
                                    setRowStates(prev => ({
                                      ...prev,
                                      [item]: !prev[item]
                                    }));
                                  }}
                                >
                                  {rowStates[item] ? (
                                    <Pause className="w-3 h-3" />
                                  ) : (
                                    <Play className="w-3 h-3" />
                                  )}
                                </button>
                                <button 
                                  className="w-6 h-6 flex items-center justify-center text-white/60 hover:text-brand bg-white/10 transition-colors"
                                  onClick={() => {
                                    // 리셋 로직
                                  }}
                                >
                                  <RotateCcw className="w-3 h-3" />
                                </button>
                              </div>
                            </td>
                          )}
                    </tr>
                    ))}
                  </tbody>
                </table>
            </div>
          </div>
        </div>
      </div>
      
      {/* Alert Modal */}
      <Alert
        isOpen={alertState.isOpen}
        onClose={() => setAlertState(prev => ({ ...prev, isOpen: false }))}
        onConfirm={alertState.onConfirm}
        title={alertState.title}
        message={alertState.message}
      />

      {/* Settings Modal */}
      {isSettingsModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 overflow-y-hidden">
          <div className="bg-[#1A1A1A] w-[95vw] h-[85vh] max-w-7xl shadow-2xl flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between pt-4 px-2 border-b border-white/10 mb-2">
              <div className="flex items-center">
                <button
                  onClick={() => setActiveSettingsTab('amount')}
                  className={`px-4 py-2 transition-colors ${
                    activeSettingsTab === 'amount'
                      ? 'text-white border-b-2 border-brand'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  금액 설정
                </button>
                <button
                  onClick={() => setActiveSettingsTab('logic')}
                  className={`px-4 py-2 transition-colors ${
                    activeSettingsTab === 'logic'
                      ? 'text-white border-b-2 border-brand'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  로직 설정
                </button>
              </div>
              <button
                onClick={() => setIsSettingsModalOpen(false)}
                className="w-8 h-8 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors -mt-4"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex flex-1 overflow-hidden">
              {/* Left Sidebar - Preset (금액설정 탭에서만 표시) */}
              {activeSettingsTab === 'amount' && (
                <div className="w-56 p-4 overflow-y-auto">
                <h3 className="text-white text-sm font-medium mb-4">프리셋(최대 10개)</h3>
                <div className="space-y-1">
                  {Array.from({ length: 10 }, (_, i) => (
                    <div key={i}>
                      <button 
                        onClick={() => setEditingPreset(editingPreset === i + 1 ? null : i + 1)}
                        className="w-full flex items-center justify-between p-2 bg-[#ffffff1a] hover:bg-[#ffffff2a] transition-colors"
                      >
                        <span className="text-white text-sm">프리셋 {i + 1}</span>
                        <ChevronDown 
                          className={`w-4 h-4 transition-transform duration-300 ${
                            editingPreset === i + 1 ? 'rotate-180' : 'rotate-0'
                          }`} 
                        />
                      </button>
                      
                      {/* 프리셋 편집 영역 - 해당 프리셋 바로 아래 */}
                      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        editingPreset === i + 1 ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
                      }`}>
                        <div className="p-4 my-2 bg-black/40 border-t border-white/10">
                          <div className="mb-4">
                            <div className="flex items-center justify-between">
                              <h4 className="text-white text-sm font-medium">프리셋 {i + 1}</h4>
                              <div className="flex items-center">
                                <button 
                                  onClick={() => setEditingPreset(null)}
                                  className="w-6 h-6 flex items-center justify-center text-white/60 hover:text-white transition-colors"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                                <button 
                                  onClick={() => setEditingPreset(null)}
                                  className="w-6 h-6 flex items-center justify-center text-white/60 hover:text-white transition-colors"
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                </button>
                              </div>
                            </div>
                          </div>
                          
                          {/* 프리셋 이름 설정 */}
                          <div className="mb-4">
                            <label className="block text-white/80 text-xs mb-2">프리셋 이름 (최대 6글자)</label>
                            <input
                              type="text"
                              value={presetName}
                              onChange={(e) => setPresetName(e.target.value)}
                              maxLength={6}
                              placeholder="프리셋 이름"
                              className="w-full px-3 py-1 bg-[#ffffff1a] text-white text-sm border-none outline-none focus:ring-1 focus:ring-brand focus:border-transparent [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                            />
                          </div>
                          
                          {/* 20단계 금액 설정 */}
                          <div className="mb-2">
                            <div className="grid grid-cols-1 gap-2 max-h-60 overflow-y-auto overflow-x-hidden">
                              {Array.from({ length: 20 }, (_, stepIndex) => (
                                <div key={stepIndex} className="flex items-center w-full min-w-0">
                                  <div className="text-white/60 text-xs w-12 flex-shrink-0">{stepIndex + 1}단계</div>
                                  <input
                                    type="number"
                                    value={presetAmounts[stepIndex]}
                                    onChange={(e) => {
                                      const newAmounts = [...presetAmounts];
                                      newAmounts[stepIndex] = Number(e.target.value);
                                      setPresetAmounts(newAmounts);
                                    }}
                                    placeholder="0"
                                    className="flex-1 min-w-0 px-2 py-1 bg-[#ffffff1a] text-white text-xs text-left border border-transparent outline-none focus:border focus:border-red-500 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                  />
                                </div>
                              ))}
                            </div>
                            <div className="mt-2">
                              <button className="w-full py-2 bg-transparent border border-brand text-brand text-xs hover:bg-brand/10 transition-colors">
                                일괄적용
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                </div>
              )}

              {/* Main Content */}
              <div className="flex-1 px-4 overflow-y-auto">
                {activeSettingsTab === 'amount' ? (
                  <div>
                    {/* Table Grid */}
                    <div className="overflow-auto max-h-[85vh]">
                      <table className="w-full border-collapse min-w-[1200px]">
                        <thead className="sticky top-0 z-30 bg-[#1A1A1A]">
                          <tr>
                            <th className="text-left text-white/60 text-sm py-2 px-2 w-20 sticky left-0 z-40 bg-[#1A1A1A]"></th>
                            {Array.from({ length: 11 }, (_, i) => (
                              <th key={i} className="text-center text-white/60 text-sm py-2 px-2 w-32 bg-[#1A1A1A]">
                                테이블{i + 1}
                              </th>
                            ))}
                          </tr>
                          <tr className="sticky top-[40px] z-30 bg-[#1A1A1A]">
                            <td className="text-left text-white/60 text-xs py-1 px-2 sticky left-0 z-40 bg-[#1A1A1A]"></td>
                            {Array.from({ length: 11 }, (_, i) => (
                              <td key={i} className="text-center py-1 px-2 bg-[#1A1A1A]">
                                <select className="w-full bg-transparent text-white text-xs py-1 px-2 mb-2 border-b border-white/20 focus:outline-none focus:ring-0 focus:border-brand">
                                  <option value="">선택</option>
                                  {Array.from({ length: 10 }, (_, i) => (
                                    <option key={i} value={i + 1}>프리셋 {i + 1}</option>
                                  ))}
                                </select>
                              </td>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {Array.from({ length: 18 }, (_, rowIndex) => (
                            <tr key={rowIndex}>
                              <td className="text-white text-sm py-2 px-2 bg-[#1A1A1A] sticky left-0 z-20">{rowIndex + 1}단계</td>
                              {Array.from({ length: 11 }, (_, colIndex) => (
                                <td key={colIndex} className="text-center py-2 px-2">
                                  <input
                                    type="number"
                                    className="w-full bg-[#ffffff1a] text-white text-sm py-1 px-2 text-left hover:bg-[#ffffff2a] transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none focus:outline-none focus:ring-1 focus:ring-brand focus:border-transparent"
                                    placeholder="0"
                                    defaultValue={
                                      rowIndex === 0 ? 1 :
                                      rowIndex === 1 ? 2 :
                                      rowIndex === 2 ? 4 :
                                      rowIndex === 3 ? 8 :
                                      rowIndex === 4 ? 16 :
                                      rowIndex === 5 ? 32 :
                                      rowIndex === 6 ? 64 :
                                      rowIndex === 7 ? 128 :
                                      rowIndex === 8 ? 256 :
                                      rowIndex === 9 ? 512 :
                                      rowIndex === 10 ? 1024 :
                                      rowIndex === 11 ? 2048 :
                                      rowIndex === 12 ? 4096 :
                                      rowIndex === 13 ? 8192 :
                                      rowIndex === 14 ? 16384 :
                                      rowIndex === 15 ? 32768 :
                                      rowIndex === 16 ? 65536 : ''
                                    }
                                  />
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  ) : (
                    <div>
                      <div className="flex items-center justify-end mt-3 mb-4">
                        <div className="flex items-center gap-2">
                          <span className="text-white/80 text-sm">설명</span>
                          <button
                            onClick={() => setIsDescriptionOn(!isDescriptionOn)}
                            className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${
                              isDescriptionOn ? 'bg-brand' : 'bg-white/20'
                            }`}
                          >
                            <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform duration-300 ${
                              isDescriptionOn ? 'translate-x-6' : 'translate-x-0'
                            }`} />
                          </button>
                        </div>
                      </div>
                      
                      {/* 일괄 설정 */}
                      <div className="mb-6 p-4 border border-white/20">
                        <h4 className="text-white text-sm font-medium mb-4">일괄 설정</h4>
                        <div className="grid grid-cols-2 gap-2 mb-4">
                          <div>
                            <label className="block text-white/80 text-xs mb-2">수익 정지</label>
                            <input type="number" className="w-full px-3 py-2 bg-[#ffffff1a] text-white text-sm border-none outline-none focus:ring-1 focus:ring-brand" />
                          </div>
                          <div>
                            <label className="block text-white/80 text-xs mb-2">손실 정지</label>
                            <input type="number" className="w-full px-3 py-2 bg-[#ffffff1a] text-white text-sm border-none outline-none focus:ring-1 focus:ring-brand" />
                          </div>
                        </div>
                        
                        <div className="mb-4">
                          <label className="block text-white/80 text-xs mb-2">로직선택:</label>
                          <div className="flex items-center gap-2">
                            <select 
                              value={selectedLogic}
                              onChange={(e) => setSelectedLogic(e.target.value)}
                              className="w-24 px-3 py-2 bg-transparent text-white text-sm border-b border-white/20 outline-none focus:ring-0 focus:border-brand"
                            >
                              <option value="A">A</option>
                              <option value="B">B</option>
                            </select>
                            <input type="text" className={`px-3 py-2 bg-[#ffffff1a] text-white text-sm border-none outline-none focus:ring-1 focus:ring-brand ${selectedLogic === 'B' ? 'w-48' : 'flex-1'}`} />
                            {selectedLogic === 'B' && (
                              <input type="text" className="flex-1 px-3 py-2 bg-[#ffffff1a] text-white text-sm border-none outline-none focus:ring-1 focus:ring-brand" />
                            )}
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div>
                            <label className="block text-white/80 text-xs mb-2">알림단계:</label>
                            <select className="w-full px-3 py-2 bg-transparent text-white text-sm border-b border-white/20 outline-none focus:ring-0 focus:border-brand">
                              <option value="0">0</option>
                              <option value="1">1</option>
                              <option value="2">2</option>
                            </select>
                          </div>
                        
                        </div>
                        
                        <div className="grid grid-cols-3 gap-6 mb-4">
                          <div>
                            <label className="block text-white/80 text-xs mb-2">슈 마감 시</label>
                            <div className="flex gap-4">
                              <label className="flex items-center cursor-pointer">
                                <input type="radio" name="shoe-end" value="reset" defaultChecked className="sr-only peer" />
                                <div className="w-4 h-4 rounded-full border border-white/40 mr-2 flex items-center justify-center transition-all duration-200 peer-checked:border-brand [input:checked+&_.dot]:opacity-100">
                                  <div className="dot w-2 h-2 rounded-full bg-brand opacity-0 transition-opacity duration-200"></div>
                                </div>
                                <span className="text-white text-sm">단계리셋</span>
                              </label>
                              <label className="flex items-center cursor-pointer">
                                <input type="radio" name="shoe-end" value="maintain" className="sr-only peer" />
                                <div className="w-4 h-4 rounded-full border border-white/40 mr-2 flex items-center justify-center transition-all duration-200 peer-checked:border-brand [input:checked+&_.dot]:opacity-100">
                                  <div className="dot w-2 h-2 rounded-full bg-brand opacity-0 transition-opacity duration-200"></div>
                                </div>
                                <span className="text-white text-sm">단계유지</span>
                              </label>
                            </div>
                          </div>
                          <div>
                            <label className="block text-white/80 text-xs mb-2">라운드 승리 시</label>
                            <div className="flex gap-4">
                              <label className="flex items-center cursor-pointer">
                                <input type="radio" name="round-win" value="reset" defaultChecked className="sr-only peer" />
                                <div className="w-4 h-4 rounded-full border border-white/40 mr-2 flex items-center justify-center transition-all duration-200 peer-checked:border-brand [input:checked+&_.dot]:opacity-100">
                                  <div className="dot w-2 h-2 rounded-full bg-brand opacity-0 transition-opacity duration-200"></div>
                                </div>
                                <span className="text-white text-sm">로직리셋</span>
                              </label>
                              <label className="flex items-center cursor-pointer">
                                <input type="radio" name="round-win" value="maintain" className="sr-only peer" />
                                <div className="w-4 h-4 rounded-full border border-white/40 mr-2 flex items-center justify-center transition-all duration-200 peer-checked:border-brand [input:checked+&_.dot]:opacity-100">
                                  <div className="dot w-2 h-2 rounded-full bg-brand opacity-0 transition-opacity duration-200"></div>
                                </div>
                                <span className="text-white text-sm">로직유지</span>
                              </label>
                            </div>
                          </div>
                          <div>
                            <label className="block text-white/80 text-xs mb-2">최대 단계 초과 시</label>
                            <div className="flex gap-4">
                              <label className="flex items-center cursor-pointer">
                                <input type="radio" name="max-level" value="stop" defaultChecked className="sr-only peer" />
                                <div className="w-4 h-4 rounded-full border border-white/40 mr-2 flex items-center justify-center transition-all duration-200 peer-checked:border-brand [input:checked+&_.dot]:opacity-100">
                                  <div className="dot w-2 h-2 rounded-full bg-brand opacity-0 transition-opacity duration-200"></div>
                                </div>
                                <span className="text-white text-sm">정지</span>
                              </label>
                              <label className="flex items-center cursor-pointer">
                                <input type="radio" name="max-level" value="continue" className="sr-only peer" />
                                <div className="w-4 h-4 rounded-full border border-white/40 mr-2 flex items-center justify-center transition-all duration-200 peer-checked:border-brand [input:checked+&_.dot]:opacity-100">
                                  <div className="dot w-2 h-2 rounded-full bg-brand opacity-0 transition-opacity duration-200"></div>
                                </div>
                                <span className="text-white text-sm">연속</span>
                              </label>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex justify-end">
                          <button className="px-8 py-2 bg-transparent border border-brand text-brand text-base font-medium hover:bg-brand/10 transition-colors">
                            일괄적용
                          </button>
                        </div>
                      </div>
                      
                      {/* 테이블 1-20 아코디언 */}
                      <div className="space-y-2">
                        {Array.from({ length: 20 }, (_, i) => (
                          <div key={i} className="border border-white/20">
                            <button 
                              onClick={() => {
                                const newExpanded = new Set(expandedTables);
                                if (newExpanded.has(i)) {
                                  newExpanded.delete(i);
                                } else {
                                  newExpanded.add(i);
                                }
                                setExpandedTables(newExpanded);
                              }}
                              className="w-full flex items-center justify-between p-4 text-left hover:bg-white/5 transition-colors"
                            >
                              <span className="text-white text-sm font-medium">테이블 {i + 1}</span>
                              <ChevronDown 
                                className={`w-4 h-4 text-white/60 transition-transform duration-300 ${
                                  expandedTables.has(i) ? 'rotate-180' : 'rotate-0'
                                }`} 
                              />
                            </button>
                            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                              expandedTables.has(i) ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
                            }`}>
                              <div className="p-4 border-t border-white/10">
                                <div className="grid grid-cols-2 gap-2 mb-4">
                                  <div>
                                    <label className="block text-white/80 text-xs mb-2">수익 정지</label>
                                    <input type="number" className="w-full px-3 py-2 bg-[#ffffff1a] text-white text-sm border-none outline-none focus:ring-1 focus:ring-brand" />
                                  </div>
                                  <div>
                                    <label className="block text-white/80 text-xs mb-2">손실 정지</label>
                                    <input type="number" className="w-full px-3 py-2 bg-[#ffffff1a] text-white text-sm border-none outline-none focus:ring-1 focus:ring-brand" />
                                  </div>
                                </div>
                                
                                <div className="mb-4">
                                  <label className="block text-white/80 text-xs mb-2">로직선택:</label>
                                  <div className="flex items-center gap-2">
                                    <select 
                                      value={tableLogicStates[i] || 'A'}
                                      onChange={(e) => setTableLogicStates(prev => ({...prev, [i]: e.target.value}))}
                                      className="w-24 px-3 py-2 bg-transparent text-white text-sm border-b border-white/20 outline-none focus:ring-0 focus:border-brand"
                                    >
                                      <option value="A">A</option>
                                      <option value="B">B</option>
                                    </select>
                                    <input type="text" className={`px-3 py-2 bg-[#ffffff1a] text-white text-sm border-none outline-none focus:ring-1 focus:ring-brand ${(tableLogicStates[i] || 'A') === 'B' ? 'w-48' : 'flex-1'}`} />
                                    {(tableLogicStates[i] || 'A') === 'B' && (
                                      <input type="text" className="flex-1 px-3 py-2 bg-[#ffffff1a] text-white text-sm border-none outline-none focus:ring-1 focus:ring-brand" />
                                    )}
                                  </div>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-2 mb-4">
                                  <div>
                                    <label className="block text-white/80 text-xs mb-2">알림단계:</label>
                                    <select className="w-full px-3 py-2 bg-transparent text-white text-sm border-b border-white/20 outline-none focus:ring-0 focus:border-brand">
                                      <option value="0">0</option>
                                      <option value="1">1</option>
                                      <option value="2">2</option>
                                    </select>
                                  </div>
                                </div>
                                
                                <div className="grid grid-cols-3 gap-6 mb-4">
                                  <div>
                                    <label className="block text-white/80 text-xs mb-2">슈 마감 시</label>
                                    <div className="flex gap-4">
                                      <label className="flex items-center cursor-pointer">
                                        <input type="radio" name={`shoe-end-${i}`} value="reset" defaultChecked className="sr-only peer" />
                                        <div className="w-4 h-4 rounded-full border border-white/40 mr-2 flex items-center justify-center transition-all duration-200 peer-checked:border-brand [input:checked+&_.dot]:opacity-100">
                                          <div className="dot w-2 h-2 rounded-full bg-brand opacity-0 transition-opacity duration-200"></div>
                                        </div>
                                        <span className="text-white text-sm">단계리셋</span>
                                      </label>
                                      <label className="flex items-center cursor-pointer">
                                        <input type="radio" name={`shoe-end-${i}`} value="maintain" className="sr-only peer" />
                                        <div className="w-4 h-4 rounded-full border border-white/40 mr-2 flex items-center justify-center transition-all duration-200 peer-checked:border-brand [input:checked+&_.dot]:opacity-100">
                                          <div className="dot w-2 h-2 rounded-full bg-brand opacity-0 transition-opacity duration-200"></div>
                                        </div>
                                        <span className="text-white text-sm">단계유지</span>
                                      </label>
                                    </div>
                                  </div>
                                  <div>
                                    <label className="block text-white/80 text-xs mb-2">라운드 승리 시</label>
                                    <div className="flex gap-4">
                                      <label className="flex items-center cursor-pointer">
                                        <input type="radio" name={`round-win-${i}`} value="reset" defaultChecked className="sr-only peer" />
                                        <div className="w-4 h-4 rounded-full border border-white/40 mr-2 flex items-center justify-center transition-all duration-200 peer-checked:border-brand [input:checked+&_.dot]:opacity-100">
                                          <div className="dot w-2 h-2 rounded-full bg-brand opacity-0 transition-opacity duration-200"></div>
                                        </div>
                                        <span className="text-white text-sm">로직리셋</span>
                                      </label>
                                      <label className="flex items-center cursor-pointer">
                                        <input type="radio" name={`round-win-${i}`} value="maintain" className="sr-only peer" />
                                        <div className="w-4 h-4 rounded-full border border-white/40 mr-2 flex items-center justify-center transition-all duration-200 peer-checked:border-brand [input:checked+&_.dot]:opacity-100">
                                          <div className="dot w-2 h-2 rounded-full bg-brand opacity-0 transition-opacity duration-200"></div>
                                        </div>
                                        <span className="text-white text-sm">로직유지</span>
                                      </label>
                                    </div>
                                  </div>
                                  <div>
                                    <label className="block text-white/80 text-xs mb-2">최대 단계 초과 시</label>
                                    <div className="flex gap-4">
                                      <label className="flex items-center cursor-pointer">
                                        <input type="radio" name={`max-level-${i}`} value="stop" defaultChecked className="sr-only peer" />
                                        <div className="w-4 h-4 rounded-full border border-white/40 mr-2 flex items-center justify-center transition-all duration-200 peer-checked:border-brand [input:checked+&_.dot]:opacity-100">
                                          <div className="dot w-2 h-2 rounded-full bg-brand opacity-0 transition-opacity duration-200"></div>
                                        </div>
                                        <span className="text-white text-sm">정지</span>
                                      </label>
                                      <label className="flex items-center cursor-pointer">
                                        <input type="radio" name={`max-level-${i}`} value="continue" className="sr-only peer" />
                                        <div className="w-4 h-4 rounded-full border border-white/40 mr-2 flex items-center justify-center transition-all duration-200 peer-checked:border-brand [input:checked+&_.dot]:opacity-100">
                                          <div className="dot w-2 h-2 rounded-full bg-brand opacity-0 transition-opacity duration-200"></div>
                                        </div>
                                        <span className="text-white text-sm">연속</span>
                                      </label>
                                    </div>
                                  </div>
                                </div>
                                
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end p-4">
              <div className="flex items-center gap-2">
                <button className="px-8 py-2 bg-[#ffffff1a] text-white hover:bg-[#ffffff1a] transition-colors">
                  초기화
                </button>
                <button className="px-8 py-2 bg-brand text-white hover:bg-[#ffffff2a] transition-colors">
                  저장하기
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}