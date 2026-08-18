import React from 'react';
import { 
  Home, 
  Scan, 
  FileText, 
  BarChart3, 
  Package, 
  Bell, 
  Settings, 
  HelpCircle, 
  Heart, 
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { ActiveTab, PetProfile } from '../types';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  petProfile: PetProfile;
  unreadAlertCount: number;
  onOpenNewScan: () => void;
  onOpenOnboarding: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  petProfile,
  unreadAlertCount,
  onOpenNewScan,
  onOpenOnboarding,
}) => {
  const navItems: { id: ActiveTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'home', label: '대시보드 (Home)', icon: <Home className="w-4 h-4" /> },
    { id: 'scan', label: 'AI 건강 스캔', icon: <Scan className="w-4 h-4" /> },
    { id: 'logs', label: '스마트 일기 (Logs)', icon: <FileText className="w-4 h-4" /> },
    { id: 'reports', label: '건강 리포트', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'supplies', label: '소모품 관리', icon: <Package className="w-4 h-4" /> },
    { id: 'alerts', label: '알림 센터', icon: <Bell className="w-4 h-4" />, badge: unreadAlertCount },
    { id: 'settings', label: '설정 및 AI 톤', icon: <Settings className="w-4 h-4" /> },
    { id: 'admin', label: '백오피스 서버 관제', icon: <Sparkles className="w-4 h-4 text-[#D4A373]" /> },
  ];

  return (
    <aside id="sidebar-container" className="w-64 bg-[#1A1A1A] text-[#F4F1EA] flex flex-col h-screen border-r border-[#1A1A1A]/20 sticky top-0 z-30 shrink-0 font-sans">
      {/* Brand Header */}
      <div className="p-5 flex items-center justify-between border-b border-[#2D2A26]">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-none bg-[#D4A373] flex items-center justify-center text-[#1A1A1A]">
              <Heart className="w-4 h-4 fill-[#1A1A1A]" />
            </div>
            <span className="font-serif-kr font-bold text-lg tracking-tight text-[#F4F1EA]">PAWSITIVE</span>
            <span className="text-[9px] font-sans font-bold uppercase tracking-[0.2em] text-[#D4A373] border border-[#D4A373]/40 px-1.5 py-0.5">ARCHIVE</span>
          </div>
          <p className="text-[10px] font-sans uppercase tracking-[0.18em] text-[#8C8273] mt-1">Intelligent Pet Care Companion</p>
        </div>
      </div>

      {/* Pet Profile Card */}
      <div className="p-3.5 mx-3 my-3 bg-[#24211D] border border-[#3A3530] text-[#F4F1EA] relative">
        <div className="flex items-center gap-3">
          <img 
            src={petProfile.avatarUrl} 
            alt={petProfile.name}
            className="w-10 h-10 rounded-none object-cover border border-[#D4A373]"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h4 className="font-serif-kr font-bold text-sm text-[#F4F1EA] truncate">{petProfile.name}</h4>
              <button 
                onClick={onOpenOnboarding}
                title="프로필 수정 / 등록"
                className="text-[10px] uppercase font-bold tracking-widest text-[#D4A373] hover:underline"
              >
                EDIT
              </button>
            </div>
            <p className="text-[11px] text-[#8C8273] truncate">{petProfile.breed} • {petProfile.ageYears}세</p>
            <div className="mt-0.5 flex items-center gap-1.5 text-[10px] font-mono text-[#D4A373]">
              <span className="w-1.5 h-1.5 bg-[#D4A373] inline-block"></span>
              <span>WEIGHT: {petProfile.weightKg} KG</span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Scan CTA Button */}
      <div className="px-3 mb-2">
        <button
          onClick={onOpenNewScan}
          className="w-full py-2.5 px-4 bg-[#D4A373] hover:bg-[#c29364] text-[#1A1A1A] font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 border border-[#1A1A1A] transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#1A1A1A]" />
          <span>+ AI 스캔 실행</span>
        </button>
      </div>

      {/* Navigation links */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto py-2">
        <p className="text-[9px] uppercase tracking-[0.25em] text-[#8C8273] font-bold px-3 py-1">NAVIGATION INDEX</p>
        {navItems.map((item, idx) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2 text-xs font-medium transition-colors ${
                isActive
                  ? 'bg-[#2A2621] text-[#D4A373] font-bold border-l-2 border-[#D4A373]'
                  : 'text-[#C5BFAF] hover:bg-[#24211D] hover:text-[#F4F1EA]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[10px] text-[#8C8273]">0{idx + 1}</span>
                <span className={isActive ? 'text-[#D4A373]' : 'text-[#8C8273]'}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </div>
              {item.badge && item.badge > 0 ? (
                <span className="bg-[#D4A373] text-[#1A1A1A] text-[9px] font-bold px-1.5 py-0.2">
                  {item.badge}
                </span>
              ) : isActive ? (
                <ChevronRight className="w-3.5 h-3.5 text-[#D4A373]" />
              ) : null}
            </button>
          );
        })}
      </nav>

      {/* Footer Support */}
      <div className="p-4 border-t border-[#2D2A26] mt-auto bg-[#141414]">
        <div className="flex items-center justify-between text-[10px] text-[#8C8273] uppercase tracking-widest font-mono">
          <div className="flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-[#D4A373]" />
            <span>PAWSITIVE SYSTEM</span>
          </div>
          <span className="border border-[#3A3530] px-1 text-[9px]">V2.4</span>
        </div>
      </div>
    </aside>
  );
};

