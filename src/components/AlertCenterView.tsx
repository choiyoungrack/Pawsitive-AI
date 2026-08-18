import React, { useState } from 'react';
import { Bell, AlertTriangle, Package, Calendar, Award, CheckCircle2, ChevronRight, Trash2 } from 'lucide-react';
import { NotificationAlert, ActiveTab } from '../types';

interface AlertCenterViewProps {
  alerts: NotificationAlert[];
  onMarkRead: (id: string) => void;
  onClearAlerts: () => void;
  setActiveTab: (tab: ActiveTab) => void;
}

export const AlertCenterView: React.FC<AlertCenterViewProps> = ({
  alerts,
  onMarkRead,
  onClearAlerts,
  setActiveTab,
}) => {
  const [filterType, setFilterType] = useState<string>('all');

  const filteredAlerts = filterType === 'all'
    ? alerts
    : alerts.filter(a => a.type === filterType);

  return (
    <div className="space-y-6 pb-12 font-sans">
      {/* Header */}
      <div className="bg-[#FFFFFF] p-6 border border-[#1A1A1A]/15 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-[#1A1A1A] text-[#D4A373]">
              <Bell className="w-5 h-5" />
            </span>
            <h2 className="font-serif-kr text-xl font-bold text-[#1A1A1A]">알림 센터 (Alert Center)</h2>
          </div>
          <p className="text-xs text-[#8C8273] mt-1 font-sans">
            긴급 투약 알림, 소모품 품절 미리보기, 주간 목표 달성 소식을 전달합니다.
          </p>
        </div>

        <button
          onClick={onClearAlerts}
          className="px-3.5 py-2 bg-[#E8E4D8] hover:bg-[#FFFFFF] text-[#1A1A1A] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 border border-[#1A1A1A]/30 transition-colors"
        >
          <Trash2 className="w-4 h-4 text-[#1A1A1A]" />
          <span>모두 읽음 처리</span>
        </button>
      </div>

      {/* Filter Tabs & Alert List */}
      <div className="bg-[#FFFFFF] p-6 border border-[#1A1A1A]/15 space-y-4">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-[#1A1A1A]/10">
          {[
            { id: 'all', label: '전체' },
            { id: 'urgent', label: '🔴 긴급 케어' },
            { id: 'supply', label: '📦 소모품 소진' },
            { id: 'schedule', label: '📅 예방 접종' },
            { id: 'achievement', label: '🎉 사랑 지수' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setFilterType(tab.id)}
              className={`px-3.5 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                filterType === tab.id
                  ? 'bg-[#1A1A1A] text-[#F4F1EA]'
                  : 'bg-[#F4F1EA] text-[#8C8273] hover:bg-[#E8E4D8] border border-[#1A1A1A]/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="space-y-3 pt-2">
          {filteredAlerts.length === 0 ? (
            <div className="text-center py-12 text-[#8C8273] font-mono text-xs uppercase">
              NO RECENT NOTIFICATIONS
            </div>
          ) : (
            filteredAlerts.map(alert => (
              <div
                key={alert.id}
                className={`p-4 border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  alert.isRead ? 'bg-[#F4F1EA] border-[#1A1A1A]/10 opacity-60' : 'bg-[#FFFFFF] border-2 border-[#1A1A1A]'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div className="p-2 bg-[#E8E4D8] text-[#1A1A1A] border border-[#1A1A1A]/20 shrink-0 mt-0.5">
                    {alert.type === 'urgent' && <AlertTriangle className="w-5 h-5 text-[#1A1A1A]" />}
                    {alert.type === 'supply' && <Package className="w-5 h-5 text-[#1A1A1A]" />}
                    {alert.type === 'schedule' && <Calendar className="w-5 h-5 text-[#1A1A1A]" />}
                    {alert.type === 'achievement' && <Award className="w-5 h-5 text-[#1A1A1A]" />}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-serif-kr font-bold text-[#1A1A1A] text-sm">{alert.title}</h4>
                      <span className="text-[10px] font-mono text-[#8C8273]">{alert.timestamp}</span>
                    </div>
                    <p className="text-xs text-[#8C8273] mt-1 leading-relaxed font-sans">{alert.message}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end md:self-auto shrink-0">
                  {alert.actionLabel && alert.actionTab && (
                    <button
                      onClick={() => {
                        onMarkRead(alert.id);
                        setActiveTab(alert.actionTab!);
                      }}
                      className="px-3.5 py-1.5 bg-[#D4A373] hover:bg-[#c29364] text-[#1A1A1A] font-bold text-xs uppercase tracking-wider flex items-center gap-1 border border-[#1A1A1A]"
                    >
                      <span>{alert.actionLabel}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {!alert.isRead && (
                    <button
                      onClick={() => onMarkRead(alert.id)}
                      className="p-1.5 text-[#8C8273] hover:text-[#1A1A1A]"
                      title="읽음 표시"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

