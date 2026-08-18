import React, { useState } from 'react';
import { 
  BarChart3, 
  Heart, 
  Download, 
  Sparkles, 
  Stethoscope, 
} from 'lucide-react';
import { PetProfile, LoveScoreBreakdown } from '../types';

interface HealthReportsViewProps {
  petProfile: PetProfile;
  loveScoreData: LoveScoreBreakdown;
}

export const HealthReportsView: React.FC<HealthReportsViewProps> = ({
  petProfile,
  loveScoreData,
}) => {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'quarter'>('week');

  const activityDays = [
    { day: '월', km: 2.1, mins: 40 },
    { day: '화', km: 2.5, mins: 45 },
    { day: '수', km: 1.8, mins: 30 },
    { day: '목', km: 2.8, mins: 50 },
    { day: '금', km: 3.0, mins: 55 },
    { day: '토', km: 4.2, mins: 80 },
    { day: '일', km: 3.5, mins: 60 },
  ];

  const weightHistory = [
    { date: '7/15', weight: 33.2 },
    { date: '7/22', weight: 33.0 },
    { date: '7/29', weight: 32.8 },
    { date: '8/05', weight: 32.6 },
    { date: '오늘', weight: 32.4 },
  ];

  return (
    <div className="space-y-6 pb-12 font-sans">
      {/* Header */}
      <div className="bg-[#FFFFFF] p-6 border border-[#1A1A1A]/15 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-[#1A1A1A] text-[#D4A373]">
              <BarChart3 className="w-5 h-5" />
            </span>
            <h2 className="font-serif-kr text-xl font-bold text-[#1A1A1A]">{petProfile.name} 건강 종합 리포트</h2>
          </div>
          <p className="text-xs text-[#8C8273] mt-1 font-sans">
            활동량, 체중 변화, 식사 일관성, 사랑 지수 세부 항목을 AI 분석 리포트로 제공합니다.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-[#F4F1EA] p-1 border border-[#1A1A1A]/20">
            {(['week', 'month', 'quarter'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setTimeRange(r)}
                className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
                  timeRange === r ? 'bg-[#1A1A1A] text-[#F4F1EA]' : 'text-[#8C8273] hover:text-[#1A1A1A]'
                }`}
              >
                {r === 'week' ? '이번 주' : r === 'month' ? '이번 달' : '3개월'}
              </button>
            ))}
          </div>

          <button
            onClick={() => alert('건강 리포트 PDF 다운로드 기능이 준비되었습니다.')}
            className="p-2.5 bg-[#E8E4D8] hover:bg-[#FFFFFF] text-[#1A1A1A] transition-colors border border-[#1A1A1A]/30"
            title="PDF 다운로드"
          >
            <Download className="w-4 h-4 text-[#1A1A1A]" />
          </button>
        </div>
      </div>

      {/* Top 4 Metric Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#FFFFFF] p-5 border border-[#1A1A1A]/15 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C8273] block">AVG DISTANCE</span>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-2xl font-extrabold text-[#1A1A1A]">2.8 km</span>
            <span className="text-xs font-mono font-bold text-[#D4A373]">↑ 15%</span>
          </div>
          <p className="text-[11px] text-[#8C8273]">일평균 48분 활동 달성</p>
        </div>

        <div className="bg-[#FFFFFF] p-5 border border-[#1A1A1A]/15 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C8273] block">CURRENT WEIGHT</span>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-2xl font-extrabold text-[#1A1A1A]">32.4 kg</span>
            <span className="text-xs font-mono text-[#8C8273]">/ 31.0kg</span>
          </div>
          <p className="text-[11px] text-[#1A1A1A] font-bold">지난달 대비 -0.8kg 감량</p>
        </div>

        <div className="bg-[#FFFFFF] p-5 border border-[#1A1A1A]/15 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C8273] block">MEAL CONSISTENCY</span>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-2xl font-extrabold text-[#1A1A1A]">98%</span>
            <span className="text-xs font-mono font-bold text-[#D4A373]">OPTIMAL</span>
          </div>
          <p className="text-[11px] text-[#8C8273]">일일 평균 2.2 컵 섭취</p>
        </div>

        <div className="bg-[#FFFFFF] p-5 border border-[#1A1A1A]/15 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C8273] block">DIGESTION SCORE</span>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-2xl font-extrabold text-[#1A1A1A]">98 pts</span>
          </div>
          <p className="text-[11px] text-[#8C8273]">정상 경도 & 소화 상태</p>
        </div>
      </div>

      {/* Love Score Detailed Analysis Card */}
      <div className="bg-[#E8E4D8] p-6 border border-[#1A1A1A]/20 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1A1A1A]/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#1A1A1A] text-[#D4A373] flex items-center justify-center border border-[#1A1A1A]">
              <Heart className="w-5 h-5 fill-[#D4A373]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif-kr font-extrabold text-[#1A1A1A] text-lg">사랑 지수 (LOVE SCORE) 상세 분석</h3>
                <span className="bg-[#1A1A1A] text-[#F4F1EA] text-[10px] font-mono font-bold px-2 py-0.5 uppercase">
                  {loveScoreData.titleBadge}
                </span>
              </div>
              <p className="text-xs text-[#8C8273] mt-0.5">
                영양, 활동, 건강 점검, 교감 4개 영역의 종합 케어 가중치 지수
              </p>
            </div>
          </div>

          <div className="text-right">
            <span className="font-display text-3xl font-extrabold text-[#1A1A1A]">{loveScoreData.totalScore}</span>
            <span className="text-xs font-mono text-[#8C8273] font-bold"> / 100 PTS</span>
          </div>
        </div>

        {/* Category Weight Distribution */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-[#FFFFFF] p-4 border border-[#1A1A1A]/15 space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-[#1A1A1A]">
              <span>🍗 영양 케어 (40%)</span>
              <span className="font-mono text-[#D4A373]">40/40</span>
            </div>
            <div className="w-full h-2 bg-[#E8E4D8]">
              <div className="h-full bg-[#1A1A1A]" style={{ width: '100%' }}></div>
            </div>
            <p className="text-[11px] text-[#8C8273]">정량 정시 급여 100% 달성</p>
          </div>

          <div className="bg-[#FFFFFF] p-4 border border-[#1A1A1A]/15 space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-[#1A1A1A]">
              <span>🏃 신체 활동 (35%)</span>
              <span className="font-mono text-[#D4A373]">32/35</span>
            </div>
            <div className="w-full h-2 bg-[#E8E4D8]">
              <div className="h-full bg-[#1A1A1A]" style={{ width: '91%' }}></div>
            </div>
            <p className="text-[11px] text-[#8C8273]">주간 목표 산책량 91% 충족</p>
          </div>

          <div className="bg-[#FFFFFF] p-4 border border-[#1A1A1A]/15 space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-[#1A1A1A]">
              <span>🩺 건강 점검 (15%)</span>
              <span className="font-mono text-[#D4A373]">12/15</span>
            </div>
            <div className="w-full h-2 bg-[#E8E4D8]">
              <div className="h-full bg-[#1A1A1A]" style={{ width: '80%' }}></div>
            </div>
            <p className="text-[11px] text-[#8C8273]">최근 AI 스캔 완료</p>
          </div>

          <div className="bg-[#FFFFFF] p-4 border border-[#1A1A1A]/15 space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-[#1A1A1A]">
              <span>❤️ 정서 교감 (10%)</span>
              <span className="font-mono text-[#D4A373]">6/10</span>
            </div>
            <div className="w-full h-2 bg-[#E8E4D8]">
              <div className="h-full bg-[#D4A373]" style={{ width: '60%' }}></div>
            </div>
            <p className="text-[11px] text-[#8C8273]">노즈워크 교감 권장</p>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Activity Volume Bar Chart */}
        <div className="bg-[#FFFFFF] p-6 border border-[#1A1A1A]/15 space-y-4">
          <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-3">
            <div>
              <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-[#8C8273] block">ACTIVITY GRAPH</span>
              <h3 className="font-serif-kr font-bold text-[#1A1A1A] text-sm">일별 산책 거리 (km)</h3>
            </div>
            <span className="text-xs font-mono font-bold text-[#1A1A1A] bg-[#E8E4D8] px-2.5 py-1 border border-[#1A1A1A]/20">
              TOTAL: 18.4 km
            </span>
          </div>

          {/* Simulated Bar Chart */}
          <div className="h-48 flex items-end justify-between gap-3 pt-6 border-b border-[#1A1A1A]/10 pb-2">
            {activityDays.map((item, idx) => {
              const maxKm = 5.0;
              const heightPercent = Math.min(100, (item.km / maxKm) * 100);
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                  <span className="text-[10px] font-mono font-bold text-[#1A1A1A] opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.km}km
                  </span>
                  <div className="w-full bg-[#F4F1EA] h-36 flex items-end overflow-hidden border border-[#1A1A1A]/10">
                    <div
                      className="w-full bg-[#D4A373] transition-all duration-500 group-hover:bg-[#1A1A1A]"
                      style={{ height: `${heightPercent}%` }}
                    ></div>
                  </div>
                  <span className="text-xs font-bold text-[#1A1A1A] font-serif-kr">{item.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Weight Trend Line Chart */}
        <div className="bg-[#FFFFFF] p-6 border border-[#1A1A1A]/15 space-y-4">
          <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-3">
            <div>
              <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-[#8C8273] block">WEIGHT METRIC</span>
              <h3 className="font-serif-kr font-bold text-[#1A1A1A] text-sm">체중 변화 추이 (kg)</h3>
            </div>
            <span className="text-xs font-mono font-bold text-[#1A1A1A] bg-[#E8E4D8] px-2.5 py-1 border border-[#1A1A1A]/20">
              TARGET: 31.0 kg
            </span>
          </div>

          <div className="h-48 flex items-end justify-between gap-4 pt-6 border-b border-[#1A1A1A]/10 pb-2">
            {weightHistory.map((item, idx) => {
              const minWeight = 30.0;
              const maxWeight = 34.0;
              const heightPercent = ((item.weight - minWeight) / (maxWeight - minWeight)) * 100;
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-xs font-mono font-bold text-[#1A1A1A]">{item.weight}kg</span>
                  <div className="w-full bg-[#F4F1EA] h-32 flex items-end relative overflow-hidden border border-[#1A1A1A]/10">
                    <div
                      className="w-full bg-[#1A1A1A]"
                      style={{ height: `${heightPercent}%` }}
                    ></div>
                  </div>
                  <span className="text-xs font-mono text-[#8C8273]">{item.date}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* AI Trend Analysis & Veterinary Advisor Note */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#1A1A1A] text-[#F4F1EA] p-6 space-y-3 border border-[#1A1A1A]">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#D4A373]" />
            <h3 className="font-serif-kr font-bold text-base text-[#F4F1EA]">Pawsitive AI 종합 건강 총평</h3>
          </div>
          <p className="text-xs text-[#C5BFAF] leading-relaxed font-sans">
            "버디의 신체 활동량이 지난주 대비 15% 증가하여 근력 향상과 심폐 기능 강화에 긍정적인 영향을 주고 있습니다. 체중 감량 목표(31.0kg)까지 1.4kg 남아있으며, 현재의 식단 조절과 산책 루틴을 유지하면 4주 이내 달성이 기대됩니다."
          </p>
        </div>

        <div className="bg-[#FFFFFF] p-6 border border-[#1A1A1A]/15 space-y-3">
          <div className="flex items-center gap-2">
            <Stethoscope className="w-4 h-4 text-[#D4A373]" />
            <h3 className="font-serif-kr font-bold text-base text-[#1A1A1A]">수의사 자문 코멘트 (Dr. Sarah Jenkins)</h3>
          </div>
          <p className="text-xs text-[#1A1A1A] leading-relaxed font-sans">
            "골든 리트리버 종의 특성상 관절 부담을 줄이기 위한 지속적 체중 관리가 필수적입니다. 현재 체중 감소 속도는 주당 0.2kg으로 매우 이상적입니다. 2일 전 복부 피부 스캔 소견도 경미하므로 당분간 미온수 보습만 유지하세요."
          </p>
        </div>
      </div>
    </div>
  );
};

