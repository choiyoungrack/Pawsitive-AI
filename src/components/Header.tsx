import React from 'react';
import { Bell, Sparkles, Heart, ShieldCheck, Stethoscope } from 'lucide-react';
import { ActiveTab, PetProfile } from '../types';

interface HeaderProps {
  petProfile: PetProfile;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  unreadAlertCount: number;
  loveScore: number;
  onOpenNewScan: () => void;
  onOpenVetModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  petProfile,
  activeTab,
  setActiveTab,
  unreadAlertCount,
  loveScore,
  onOpenNewScan,
  onOpenVetModal,
}) => {
  const getTabTitle = () => {
    switch (activeTab) {
      case 'home': return `좋은 아침입니다, ${petProfile.name}! 오늘의 데일리 케어 요약입니다.`;
      case 'scan': return '지능형 AI 건강 스캔 (피부 • 안구 • 치아 • 발바닥 진단)';
      case 'logs': return `${petProfile.name}의 스마트 케어 일기 & 활동 기록`;
      case 'reports': return '주간/월간 종합 건강 리포트 & 사랑 지수 분석';
      case 'supplies': return '소모품 관리 & AI 소진 예측 자동 주문 시스템';
      case 'alerts': return '알림 센터 & 긴급 케어 가이드';
      case 'settings': return '환경 설정 & AI 어조 설정';
      default: return 'Pawsitive AI';
    }
  };

  return (
    <header className="bg-[#F4F1EA] border-b border-[#1A1A1A]/15 sticky top-0 z-20 px-6 py-4 flex items-center justify-between gap-4">
      {/* Title / Greeting */}
      <div className="flex-1 min-w-0">
        <h1 className="font-serif-kr text-lg md:text-xl font-bold text-[#1A1A1A] tracking-tight flex items-center gap-2 truncate">
          <span>{getTabTitle()}</span>
        </h1>
        <p className="text-[11px] font-sans text-[#8C8273] uppercase tracking-[0.15em] flex items-center gap-2 mt-1">
          <span className="inline-flex items-center gap-1 text-[#1A1A1A] font-bold bg-[#E8E4D8] px-2 py-0.5 border border-[#1A1A1A]/20">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D4A373]" /> AI MONITORING ACTIVE
          </span>
          <span className="hidden sm:inline font-mono">• LAST SCAN: 2 DAYS AGO (HEALTHY)</span>
        </p>
      </div>

      {/* Header Controls */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {/* Love Score Chip */}
        <button
          onClick={() => setActiveTab('reports')}
          className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-[#E8E4D8] border border-[#1A1A1A]/30 text-[#1A1A1A] text-xs font-bold hover:border-[#1A1A1A] transition-colors"
        >
          <Heart className="w-3.5 h-3.5 fill-[#D4A373] text-[#D4A373]" />
          <span className="font-mono text-[11px]">LOVE SCORE {loveScore}</span>
        </button>

        {/* Vet Consult Button */}
        <button
          onClick={onOpenVetModal}
          className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 bg-[#F4F1EA] hover:bg-[#E8E4D8] text-[#1A1A1A] text-xs font-bold transition-colors border border-[#1A1A1A]/30"
        >
          <Stethoscope className="w-3.5 h-3.5 text-[#D4A373]" />
          <span>수의사 상담</span>
        </button>

        {/* AI Scan CTA */}
        <button
          onClick={onOpenNewScan}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#D4A373] hover:bg-[#c29364] text-[#1A1A1A] font-bold text-xs uppercase tracking-wider transition-colors border border-[#1A1A1A]"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#1A1A1A]" />
          <span className="hidden sm:inline">AI 스캔</span>
        </button>

        {/* Notification Bell */}
        <button
          onClick={() => setActiveTab('alerts')}
          className="relative p-2 text-[#1A1A1A] hover:bg-[#E8E4D8] transition-colors border border-[#1A1A1A]/20"
          title="알림 센터"
        >
          <Bell className="w-4 h-4" />
          {unreadAlertCount > 0 && (
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#D4A373] border border-[#1A1A1A]"></span>
          )}
        </button>
      </div>
    </header>
  );
};

