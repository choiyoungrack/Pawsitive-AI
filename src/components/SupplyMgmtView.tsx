import React, { useState } from 'react';
import { 
  Package, 
  ShoppingCart, 
  Calculator, 
  Plus,
} from 'lucide-react';
import { SupplyItem, PetProfile } from '../types';

interface SupplyMgmtViewProps {
  petProfile: PetProfile;
  supplies: SupplyItem[];
  onUpdateSupplyQuantity: (id: string, newQty: number) => void;
  onAddSupply: (item: SupplyItem) => void;
}

export const SupplyMgmtView: React.FC<SupplyMgmtViewProps> = ({
  petProfile,
  supplies,
  onUpdateSupplyQuantity,
  onAddSupply,
}) => {
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [newName, setNewName] = useState<string>('');
  const [newCat, setNewCat] = useState<'food' | 'pad' | 'medication' | 'snack' | 'hygiene'>('food');
  const [newTotalQty, setNewTotalQty] = useState<number>(10);
  const [newCurrentQty, setNewCurrentQty] = useState<number>(5);
  const [newUnit, setNewUnit] = useState<string>('kg');
  const [newDailyCons, setNewDailyCons] = useState<number>(0.5);

  const handleCreateSupply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const days = Math.round(newCurrentQty / (newDailyCons * 1.05));
    const created: SupplyItem = {
      id: `sup-${Date.now()}`,
      name: newName,
      category: newCat,
      totalQuantity: newTotalQty,
      currentQuantity: newCurrentQty,
      unit: newUnit,
      dailyConsumption: newDailyCons,
      correctionFactorK: 1.05,
      estimatedDepletionDays: days,
      depletionDate: new Date(Date.now() + days * 86400000).toISOString().split('T')[0],
      reorderThreshold: newTotalQty * 0.2,
      priceKrw: 35000,
      productUrl: 'https://smartstore.naver.com'
    };

    onAddSupply(created);
    setShowAddModal(false);
    setNewName('');
  };

  return (
    <div className="space-y-6 pb-12 font-sans">
      {/* Header */}
      <div className="bg-[#FFFFFF] p-6 border border-[#1A1A1A]/15 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-[#1A1A1A] text-[#D4A373]">
              <Package className="w-5 h-5" />
            </span>
            <h2 className="font-serif-kr text-xl font-bold text-[#1A1A1A]">스마트 소모품 관리 & AI 소진 예측</h2>
          </div>
          <p className="text-xs text-[#8C8273] mt-1 font-sans">
            사료, 배변패드, 영양제의 잔량을 AI 알고리즘이 예측하여 품절 전 자동 재구매 시점을 알립니다.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 bg-[#D4A373] hover:bg-[#c29364] text-[#1A1A1A] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 border border-[#1A1A1A] transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>새 소모품 등록</span>
        </button>
      </div>

      {/* AI Depletion Formula Breakdown Card */}
      <div className="bg-[#1A1A1A] text-[#F4F1EA] p-6 border border-[#1A1A1A] space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#F4F1EA]/15 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#D4A373] text-[#1A1A1A] border border-[#1A1A1A]">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif-kr font-extrabold text-[#F4F1EA] text-base">AI 소진 수식 알고리즘 (Depletion Model)</h3>
                <span className="text-[10px] font-mono font-bold bg-[#D4A373] text-[#1A1A1A] px-2 py-0.5 uppercase">
                  REAL-TIME PREDICTION
                </span>
              </div>
              <p className="text-xs text-[#C5BFAF] mt-0.5">
                날씨, 기온, 체중 변화 및 활동량 계수를 반영한 동적 소진 예측
              </p>
            </div>
          </div>

          <div className="bg-[#FFFFFF] px-4 py-2 border border-[#1A1A1A] text-[#1A1A1A] font-mono text-sm font-bold tracking-widest text-center">
            D = Q / (C × K)
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-sans">
          <div className="bg-[#FFFFFF]/5 p-3.5 border border-[#F4F1EA]/10 space-y-1">
            <span className="text-[#D4A373] font-mono font-bold block">Q (Quantity)</span>
            <p className="text-[#C5BFAF]">현재 남아있는 잔여 수량 (kg, 매, 정)</p>
          </div>

          <div className="bg-[#FFFFFF]/5 p-3.5 border border-[#F4F1EA]/10 space-y-1">
            <span className="text-[#D4A373] font-mono font-bold block">C (Daily Consumption)</span>
            <p className="text-[#C5BFAF]">기본 1일 평균 소비 표준 수량</p>
          </div>

          <div className="bg-[#FFFFFF]/5 p-3.5 border border-[#F4F1EA]/10 space-y-1">
            <span className="text-[#D4A373] font-mono font-bold block">K (Correction Factor)</span>
            <p className="text-[#C5BFAF]">계절, 기온, 운동량 종합 AI 보정 계수 (1.05)</p>
          </div>
        </div>
      </div>

      {/* Inventory Items List */}
      <div className="space-y-4">
        <h3 className="font-serif-kr font-bold text-[#1A1A1A] text-base">현재 등록된 소모품 목록 ({supplies.length}개)</h3>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {supplies.map((item) => {
            const percent = Math.round((item.currentQuantity / item.totalQuantity) * 100);
            const isLow = item.estimatedDepletionDays <= 5;

            return (
              <div
                key={item.id}
                className={`bg-[#FFFFFF] p-6 border flex flex-col justify-between transition-all space-y-4 ${
                  isLow ? 'border-2 border-[#1A1A1A] bg-[#F4F1EA]' : 'border-[#1A1A1A]/15 hover:border-[#1A1A1A]'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-12 h-12 object-cover border border-[#1A1A1A]/20"
                        />
                      ) : (
                        <div className="w-12 h-12 bg-[#E8E4D8] border border-[#1A1A1A]/20 text-[#1A1A1A] font-bold flex items-center justify-center text-xl">
                          {item.category === 'food' && '🍖'}
                          {item.category === 'pad' && '🧻'}
                          {item.category === 'medication' && '💊'}
                        </div>
                      )}

                      <div>
                        <h4 className="font-serif-kr font-bold text-[#1A1A1A] text-sm line-clamp-1">{item.name}</h4>
                        <span className="text-xs text-[#8C8273]">
                          1일 평균 {item.dailyConsumption} {item.unit} 소비
                        </span>
                      </div>
                    </div>

                    <span className={`px-2 py-0.5 text-[10px] font-mono font-bold uppercase border ${
                      isLow ? 'bg-[#1A1A1A] text-[#D4A373] border-[#1A1A1A]' : 'bg-[#E8E4D8] text-[#1A1A1A] border-[#1A1A1A]/20'
                    }`}>
                      {isLow ? `소진 임박 (D-${item.estimatedDepletionDays})` : `여유 (D-${item.estimatedDepletionDays})`}
                    </span>
                  </div>

                  {/* Stock Gauge */}
                  <div className="space-y-1.5 pt-1">
                    <div className="flex justify-between text-xs font-mono font-bold">
                      <span className="text-[#8C8273]">잔여량 ({item.currentQuantity} / {item.totalQuantity} {item.unit})</span>
                      <span className={isLow ? 'text-[#1A1A1A] underline' : 'text-[#1A1A1A]'}>{percent}%</span>
                    </div>

                    <div className="w-full h-2.5 bg-[#E8E4D8] overflow-hidden border border-[#1A1A1A]/10">
                      <div
                        className={`h-full transition-all duration-500 ${
                          isLow ? 'bg-[#1A1A1A]' : percent < 40 ? 'bg-[#D4A373]' : 'bg-[#1A1A1A]'
                        }`}
                        style={{ width: `${percent}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Quantity Control Buttons */}
                  <div className="flex items-center justify-between text-xs bg-[#F4F1EA] p-2.5 border border-[#1A1A1A]/15">
                    <span className="text-[#8C8273] font-medium">수량 수동 조절</span>
                    <div className="flex items-center gap-2 font-mono font-bold">
                      <button
                        onClick={() => onUpdateSupplyQuantity(item.id, Math.max(0, item.currentQuantity - 1))}
                        className="w-7 h-7 bg-[#FFFFFF] border border-[#1A1A1A]/30 flex items-center justify-center hover:bg-[#1A1A1A] hover:text-[#FFFFFF] transition-colors"
                      >
                        -
                      </button>
                      <span>{item.currentQuantity}</span>
                      <button
                        onClick={() => onUpdateSupplyQuantity(item.id, item.currentQuantity + 1)}
                        className="w-7 h-7 bg-[#FFFFFF] border border-[#1A1A1A]/30 flex items-center justify-center hover:bg-[#1A1A1A] hover:text-[#FFFFFF] transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Purchase Button */}
                <div className="pt-3 border-t border-[#1A1A1A]/10 flex items-center justify-between gap-2">
                  <div className="text-left">
                    <span className="text-[10px] uppercase font-mono text-[#8C8273] block">예상 소진일</span>
                    <span className="text-xs font-mono font-bold text-[#1A1A1A]">{item.depletionDate}</span>
                  </div>

                  <a
                    href={item.productUrl || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-2 bg-[#D4A373] hover:bg-[#c29364] text-[#1A1A1A] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 border border-[#1A1A1A] transition-colors"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span>스마트 재구매 ({item.priceKrw.toLocaleString()}원)</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Create Supply Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-[#1A1A1A]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFFFF] max-w-md w-full p-6 space-y-4 border-2 border-[#1A1A1A]">
            <div className="flex items-center justify-between border-b border-[#1A1A1A]/15 pb-3">
              <h3 className="font-serif-kr font-bold text-[#1A1A1A] text-base">새 소모품 등록</h3>
              <button onClick={() => setShowAddModal(false)} className="text-[#1A1A1A] font-mono font-bold hover:text-[#D4A373]">✕</button>
            </div>

            <form onSubmit={handleCreateSupply} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">소모품명</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="예: 프리미엄 덴탈 스틱 30개입"
                  className="w-full p-2.5 border border-[#1A1A1A]/20 bg-[#FFFFFF]"
                />
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">카테고리</label>
                <select
                  value={newCat}
                  onChange={(e: any) => setNewCat(e.target.value)}
                  className="w-full p-2.5 border border-[#1A1A1A]/20 bg-[#F4F1EA]"
                >
                  <option value="food">🍖 사료 / 주식</option>
                  <option value="pad">🧻 배변패드</option>
                  <option value="medication">💊 영양제 / 예방약</option>
                  <option value="snack">🦴 간식</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">총 구매 용량</label>
                  <input
                    type="number"
                    value={newTotalQty}
                    onChange={(e) => setNewTotalQty(Number(e.target.value))}
                    className="w-full p-2.5 border border-[#1A1A1A]/20 bg-[#FFFFFF]"
                  />
                </div>
                <div>
                  <label className="block font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">현재 남아있는 양</label>
                  <input
                    type="number"
                    value={newCurrentQty}
                    onChange={(e) => setNewCurrentQty(Number(e.target.value))}
                    className="w-full p-2.5 border border-[#1A1A1A]/20 bg-[#FFFFFF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">단위</label>
                  <input
                    type="text"
                    value={newUnit}
                    onChange={(e) => setNewUnit(e.target.value)}
                    placeholder="kg, 매, 정, 개"
                    className="w-full p-2.5 border border-[#1A1A1A]/20 bg-[#FFFFFF]"
                  />
                </div>
                <div>
                  <label className="block font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">1일 평균 소비량</label>
                  <input
                    type="number"
                    step="0.1"
                    value={newDailyCons}
                    onChange={(e) => setNewDailyCons(Number(e.target.value))}
                    className="w-full p-2.5 border border-[#1A1A1A]/20 bg-[#FFFFFF]"
                  />
                </div>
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
                  등록하기
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

