import React, { useState } from 'react';
import { FileText, Plus, Search } from 'lucide-react';
import { HealthLog, PetProfile } from '../types';

interface HealthLogsViewProps {
  petProfile: PetProfile;
  logs: HealthLog[];
  onAddLog: (log: HealthLog) => void;
}

export const HealthLogsView: React.FC<HealthLogsViewProps> = ({
  petProfile,
  logs,
  onAddLog,
}) => {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showAddModal, setShowAddModal] = useState<boolean>(false);

  // Form states for new log
  const [newTitle, setNewTitle] = useState<string>('');
  const [newCategory, setNewCategory] = useState<'food' | 'walk' | 'bowel' | 'medication' | 'weight' | 'note'>('food');
  const [newDesc, setNewDesc] = useState<string>('');
  const [newValue, setNewValue] = useState<string>('');

  const filteredLogs = logs.filter(log => {
    const matchesCat = filterCategory === 'all' || log.category === filterCategory;
    const matchesSearch = log.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          log.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleCreateLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const created: HealthLog = {
      id: `log-${Date.now()}`,
      timestamp: '방금 전',
      category: newCategory,
      title: newTitle,
      description: newDesc || '정상적으로 기록되었습니다.',
      statusTag: newCategory === 'food' ? '식사 완료' : newCategory === 'walk' ? '산책 완료' : '기록 완료',
      statusColor: 'green',
      value: newValue || undefined,
    };

    onAddLog(created);
    setNewTitle('');
    setNewDesc('');
    setNewValue('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 pb-12 font-sans">
      {/* Header */}
      <div className="bg-[#FFFFFF] p-6 border border-[#1A1A1A]/15 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-[#1A1A1A] text-[#D4A373]">
              <FileText className="w-5 h-5" />
            </span>
            <h2 className="font-serif-kr text-xl font-bold text-[#1A1A1A]">{petProfile.name} 스마트 케어 일기</h2>
          </div>
          <p className="text-xs text-[#8C8273] mt-1 font-sans">
            식사량, 배변 상태, 산책 거리, 체중 변화를 체계적으로 기록하고 관리합니다.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 bg-[#D4A373] hover:bg-[#c29364] text-[#1A1A1A] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 border border-[#1A1A1A] transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>새 일기 작성하기</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#FFFFFF] p-6 border border-[#1A1A1A]/15 space-y-4">
        <div className="flex flex-col md:flex-row gap-3 justify-between border-b border-[#1A1A1A]/10 pb-4">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#8C8273] absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="일기 제목, 키워드 검색 (예: 넥스가드, 바나나형, 2.1km)..."
              className="w-full pl-10 pr-4 py-2.5 border border-[#1A1A1A]/20 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] bg-[#F4F1EA]"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {[
              { id: 'all', label: '전체' },
              { id: 'food', label: '식사' },
              { id: 'walk', label: '산책' },
              { id: 'bowel', label: '배변' },
              { id: 'medication', label: '투약' },
              { id: 'weight', label: '체중' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFilterCategory(tab.id)}
                className={`px-3.5 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                  filterCategory === tab.id
                    ? 'bg-[#1A1A1A] text-[#F4F1EA]'
                    : 'bg-[#F4F1EA] text-[#8C8273] hover:bg-[#E8E4D8] border border-[#1A1A1A]/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Logs List */}
        <div className="space-y-2.5 pt-1">
          {filteredLogs.length === 0 ? (
            <div className="text-center py-12 text-[#8C8273] text-xs font-mono">
              NO CARE LOGS MATCHING CRITERIA
            </div>
          ) : (
            filteredLogs.map(log => (
              <div
                key={log.id}
                className="p-4 bg-[#F4F1EA] border border-[#1A1A1A]/15 hover:bg-[#E8E4D8] transition-all flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#E8E4D8] border border-[#1A1A1A]/20 flex items-center justify-center font-bold text-lg shrink-0 text-[#1A1A1A]">
                    {log.category === 'food' && '🍖'}
                    {log.category === 'walk' && '🐾'}
                    {log.category === 'medication' && '💊'}
                    {log.category === 'bowel' && '💩'}
                    {log.category === 'weight' && '⚖️'}
                    {log.category === 'note' && '📝'}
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
            ))
          )}
        </div>
      </div>

      {/* Create Log Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-[#1A1A1A]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFFFF] max-w-md w-full p-6 space-y-4 border-2 border-[#1A1A1A] animate-scale-up">
            <div className="flex items-center justify-between border-b border-[#1A1A1A]/15 pb-3">
              <h3 className="font-serif-kr font-bold text-[#1A1A1A] text-base">새 케어 일기 작성</h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-[#1A1A1A] hover:text-[#D4A373] font-mono font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateLog} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">카테고리</label>
                <select
                  value={newCategory}
                  onChange={(e: any) => setNewCategory(e.target.value)}
                  className="w-full p-2.5 border border-[#1A1A1A]/20 bg-[#F4F1EA] text-[#1A1A1A] font-medium"
                >
                  <option value="food">🍖 식사 급여</option>
                  <option value="walk">🐾 산책/운동</option>
                  <option value="bowel">💩 배변/소변</option>
                  <option value="medication">💊 투약/예방약</option>
                  <option value="weight">⚖️ 체중 측정</option>
                  <option value="note">📝 일반 건강 메모</option>
                </select>
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">일기 제목</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="예: 저녁 식사 및 유산균 급여 완료"
                  className="w-full p-2.5 border border-[#1A1A1A]/20 bg-[#FFFFFF] text-[#1A1A1A]"
                />
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">수치 / 상세량 (선택)</label>
                <input
                  type="text"
                  value={newValue}
                  onChange={(e) => setNewValue(e.target.value)}
                  placeholder="예: 1.1 컵, 32.4 kg, 2.5 km"
                  className="w-full p-2.5 border border-[#1A1A1A]/20 bg-[#FFFFFF] text-[#1A1A1A]"
                />
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">메모 내용</label>
                <textarea
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="특이 증상이나 관찰 내용을 적어주세요."
                  className="w-full p-2.5 border border-[#1A1A1A]/20 bg-[#FFFFFF] text-[#1A1A1A]"
                ></textarea>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 bg-[#E8E4D8] font-bold text-[#1A1A1A] border border-[#1A1A1A]/20 uppercase tracking-wider"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-[#D4A373] hover:bg-[#c29364] text-[#1A1A1A] font-bold border border-[#1A1A1A] uppercase tracking-wider"
                >
                  저장하기
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

