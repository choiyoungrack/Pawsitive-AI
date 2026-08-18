import React, { useState } from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  Circle, 
  Heart, 
  Activity, 
  Plus, 
  RefreshCw, 
  Utensils, 
  Footprints, 
  Pill, 
  Calendar, 
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import { PetProfile, CareTask, HealthLog, LoveScoreBreakdown, ActiveTab, AIScanRecord } from '../types';

interface HomeDashboardProps {
  petProfile: PetProfile;
  careTasks: CareTask[];
  onToggleTask: (taskId: string) => void;
  healthLogs: HealthLog[];
  scanRecords: AIScanRecord[];
  loveScoreData: LoveScoreBreakdown;
  aiInsights: string[];
  isLoadingInsights: boolean;
  onRefreshInsights: () => void;
  onOpenNewScan: () => void;
  onOpenAddLog: () => void;
  setActiveTab: (tab: ActiveTab) => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  petProfile,
  careTasks,
  onToggleTask,
  healthLogs,
  scanRecords,
  loveScoreData,
  aiInsights,
  isLoadingInsights,
  onRefreshInsights,
  onOpenNewScan,
  onOpenAddLog,
  setActiveTab,
}) => {
  const [selectedLogCategory, setSelectedLogCategory] = useState<string>('all');

  const latestScan = scanRecords[0];

  const filteredLogs = selectedLogCategory === 'all'
    ? healthLogs
    : healthLogs.filter(l => l.category === selectedLogCategory);

  return (
    <div className="space-y-6 pb-12 font-sans">
      {/* 1. Main Hero Pet Status Card */}
      <div className="relative overflow-hidden bg-[#1A1A1A] p-6 md:p-8 text-[#F4F1EA] border border-[#1A1A1A]/30">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5 w-full md:w-auto">
            <div className="relative">
              <img 
                src={petProfile.avatarUrl} 
                alt={petProfile.name}
                className="w-20 h-20 md:w-24 md:h-24 rounded-none object-cover border-2 border-[#D4A373]"
              />
              <span className="absolute -bottom-1 -right-1 bg-[#D4A373] text-[#1A1A1A] p-1 border border-[#1A1A1A]" title="건강 상태 매우 양호">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="bg-[#2A2621] text-[#D4A373] font-mono font-bold text-[10px] uppercase tracking-widest px-2.5 py-0.5 border border-[#D4A373]/40">
                  HEALTHY & ACTIVE
                </span>
                <span className="bg-[#E8E4D8] text-[#1A1A1A] font-mono font-bold text-[10px] uppercase tracking-widest px-2.5 py-0.5 border border-[#1A1A1A]">
                  LOVE SCORE {loveScoreData.totalScore}
                </span>
              </div>
              <h2 className="font-serif-kr text-2xl md:text-3xl font-extrabold mt-2 text-[#F4F1EA] tracking-tight">
                {petProfile.name} 컨디션 매우 양호
              </h2>
              <p className="text-[#C5BFAF] text-xs mt-1 flex items-center gap-1.5 font-sans">
                <ShieldCheck className="w-4 h-4 text-[#D4A373]" />
                <span>마지막 AI 건강 스캔: {latestScan?.date || '2일 전'} (이상 소견 없음)</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <button
              onClick={onOpenNewScan}
              className="flex-1 md:flex-none px-5 py-3 bg-[#D4A373] hover:bg-[#c29364] text-[#1A1A1A] font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 border border-[#1A1A1A] transition-colors"
            >
              <Sparkles className="w-4 h-4 text-[#1A1A1A]" />
              <span>+ AI 건강 스캔</span>
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className="px-4 py-3 bg-[#2A2621] hover:bg-[#38332C] text-[#F4F1EA] font-bold text-xs uppercase tracking-widest border border-[#3A3530] transition-colors"
            >
              리포트
            </button>
          </div>
        </div>
      </div>

      {/* Grid Layout for Today's Care & Love Score */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 2. Today's Care Progress (2 columns) */}
        <div className="lg:col-span-2 bg-[#FFFFFF] p-6 border border-[#1A1A1A]/15 space-y-4">
          <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-3">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-[#E8E4D8] text-[#1A1A1A]">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-[#8C8273] block">DAILY CHECKLIST</span>
                <h3 className="font-serif-kr font-bold text-[#1A1A1A] text-base">TODAY'S CARE (오늘의 케어)</h3>
              </div>
            </div>
            <button 
              onClick={onOpenAddLog}
              className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] hover:bg-[#E8E4D8] flex items-center gap-1 bg-[#F4F1EA] px-3 py-1.5 border border-[#1A1A1A]/30 transition-colors"
            >
              <Plus className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>기록 추가</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
            {careTasks.map((task) => (
              <div
                key={task.id}
                onClick={() => onToggleTask(task.id)}
                className={`p-4 border transition-all cursor-pointer flex items-center justify-between ${
                  task.completed
                    ? 'bg-[#F4F1EA] border-[#1A1A1A]/10 opacity-70'
                    : 'bg-[#FFFFFF] border-[#1A1A1A]/20 hover:border-[#D4A373]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 ${
                    task.category === 'meal' ? 'bg-[#E8E4D8] text-[#1A1A1A]' :
                    task.category === 'walk' ? 'bg-[#E8E4D8] text-[#1A1A1A]' :
                    task.category === 'med' ? 'bg-[#E8E4D8] text-[#1A1A1A]' : 'bg-[#E8E4D8] text-[#1A1A1A]'
                  }`}>
                    {task.category === 'meal' && <Utensils className="w-4 h-4 text-[#D4A373]" />}
                    {task.category === 'walk' && <Footprints className="w-4 h-4 text-[#D4A373]" />}
                    {task.category === 'med' && <Pill className="w-4 h-4 text-[#D4A373]" />}
                    {task.category === 'water' && <Activity className="w-4 h-4 text-[#D4A373]" />}
                  </div>
                  <div>
                    <h4 className={`font-serif-kr font-bold text-sm ${task.completed ? 'line-through text-[#8C8273]' : 'text-[#1A1A1A]'}`}>
                      {task.title}
                    </h4>
                    <p className="text-[11px] text-[#8C8273] font-mono">{task.timeLabel}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`text-[11px] font-mono font-bold px-2 py-0.5 ${
                    task.completed ? 'bg-[#D4A373] text-[#1A1A1A]' : 'bg-[#E8E4D8] text-[#1A1A1A]'
                  }`}>
                    {task.currentCount}/{task.targetCount} {task.unit}
                  </span>
                  {task.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-[#1A1A1A] fill-[#D4A373]" />
                  ) : (
                    <Circle className="w-5 h-5 text-[#8C8273]" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Love Score Ring Widget */}
        <div className="bg-[#FFFFFF] p-6 border border-[#1A1A1A]/15 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-3">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-[#E8E4D8] text-[#1A1A1A]">
                <Heart className="w-4 h-4 fill-[#D4A373] text-[#D4A373]" />
              </div>
              <div>
                <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-[#8C8273] block">CARE INDEX</span>
                <h3 className="font-serif-kr font-bold text-[#1A1A1A] text-base">사랑 지수</h3>
              </div>
            </div>
            <span className="bg-[#1A1A1A] text-[#F4F1EA] text-[10px] font-mono font-bold px-2 py-0.5 uppercase tracking-wider">
              {loveScoreData.titleBadge}
            </span>
          </div>

          <div className="flex items-center justify-center py-2 relative">
            {/* Score Ring */}
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-[#E8E4D8]"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-[#D4A373] transition-all duration-1000 ease-out"
                  strokeDasharray={`${loveScoreData.totalScore}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="square"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="font-display text-3xl font-extrabold text-[#1A1A1A]">
                  {loveScoreData.totalScore}
                </span>
                <span className="text-[10px] font-mono font-bold text-[#8C8273] uppercase tracking-widest">/ 100 SCORE</span>
              </div>
            </div>
          </div>

          <div className="bg-[#E8E4D8] p-3.5 border border-[#1A1A1A]/20 space-y-1.5 text-xs text-[#1A1A1A]">
            <div className="flex items-center justify-between font-bold">
              <span className="uppercase text-[10px] tracking-widest text-[#8C8273]">WEEKLY PERK</span>
              <button 
                onClick={() => setActiveTab('reports')}
                className="text-[10px] text-[#1A1A1A] underline font-bold flex items-center gap-0.5"
              >
                DETAILS <ChevronRight className="w-3 h-3 text-[#D4A373]" />
              </button>
            </div>
            <p className="text-[11px] text-[#1A1A1A] font-medium">• 소모품 재구매 10% 자동 할인 쿠폰 적용</p>
          </div>
        </div>
      </div>

      {/* 4. AI Recommendation & Daily Smart Tips */}
      <div className="bg-[#E8E4D8] p-6 border border-[#1A1A1A]/20 space-y-4">
        <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-[#1A1A1A] text-[#F4F1EA]">
              <Sparkles className="w-4 h-4 text-[#D4A373]" />
            </div>
            <div>
              <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-[#8C8273] block">ARTIFICIAL INTELLIGENCE</span>
              <h3 className="font-serif-kr font-bold text-[#1A1A1A] text-base">AI INSIGHT & RECOMMENDATIONS</h3>
            </div>
          </div>
          <button
            onClick={onRefreshInsights}
            disabled={isLoadingInsights}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#F4F1EA] hover:bg-[#FFFFFF] text-[#1A1A1A] text-xs font-bold uppercase tracking-wider border border-[#1A1A1A]/30 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#D4A373] ${isLoadingInsights ? 'animate-spin' : ''}`} />
            <span>새로고침</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {aiInsights.map((insight, idx) => (
            <div key={idx} className="bg-[#FFFFFF] p-4 border border-[#1A1A1A]/15 flex items-start gap-3">
              <span className="w-6 h-6 bg-[#1A1A1A] text-[#D4A373] font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                0{idx + 1}
              </span>
              <p className="text-xs text-[#1A1A1A] font-medium leading-relaxed">
                {insight}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Smart Diary / Recent Health Logs */}
      <div className="bg-[#FFFFFF] p-6 border border-[#1A1A1A]/15 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1A1A1A]/10 pb-3">
          <div>
            <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-[#8C8273] block">CARE ARCHIVE</span>
            <h3 className="font-serif-kr font-bold text-[#1A1A1A] text-base">SMART DIARY / RECENT LOGS</h3>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            {['all', 'food', 'walk', 'medication', 'weight'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedLogCategory(cat)}
                className={`px-3 py-1 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                  selectedLogCategory === cat
                    ? 'bg-[#1A1A1A] text-[#F4F1EA]'
                    : 'bg-[#F4F1EA] text-[#8C8273] hover:bg-[#E8E4D8] border border-[#1A1A1A]/10'
                }`}
              >
                {cat === 'all' && '전체'}
                {cat === 'food' && '식사'}
                {cat === 'walk' && '산책'}
                {cat === 'medication' && '투약'}
                {cat === 'weight' && '체중'}
              </button>
            ))}
            <button
              onClick={onOpenAddLog}
              className="px-3 py-1 bg-[#D4A373] text-[#1A1A1A] font-bold text-xs uppercase tracking-wider flex items-center gap-1 shrink-0 border border-[#1A1A1A]"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>새 일기</span>
            </button>
          </div>
        </div>

        <div className="space-y-2.5">
          {filteredLogs.map((log) => (
            <div
              key={log.id}
              className="p-3.5 bg-[#F4F1EA] border border-[#1A1A1A]/15 flex items-center justify-between hover:bg-[#E8E4D8] transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 bg-[#E8E4D8] border border-[#1A1A1A]/20 flex items-center justify-center font-bold text-sm text-[#1A1A1A]">
                  {log.category === 'food' && '🍖'}
                  {log.category === 'walk' && '🐾'}
                  {log.category === 'medication' && '💊'}
                  {log.category === 'weight' && '⚖️'}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-serif-kr font-bold text-[#1A1A1A] text-sm">{log.title}</h4>
                    {log.statusTag && (
                      <span className="text-[9px] font-mono font-bold px-2 py-0.2 bg-[#D4A373] text-[#1A1A1A]">
                        {log.statusTag}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#8C8273] mt-0.5">{log.description}</p>
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className="text-[10px] font-mono text-[#8C8273] block">{log.timestamp}</span>
                {log.value && <span className="text-xs font-mono font-bold text-[#1A1A1A] mt-0.5 block">{log.value}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

