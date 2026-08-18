import React, { useState } from 'react';
import { Stethoscope, MapPin, CheckCircle2, X } from 'lucide-react';
import { PetProfile } from '../types';

interface VetConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
  petProfile: PetProfile;
}

export const VetConnectModal: React.FC<VetConnectModalProps> = ({
  isOpen,
  onClose,
  petProfile,
}) => {
  const [activeTab, setActiveTab] = useState<'consult' | 'hospital'>('consult');
  const [consultSymptom, setConsultSymptom] = useState<string>('');
  const [selectedHospital, setSelectedHospital] = useState<string>('');
  const [bookingSubmitted, setBookingSubmitted] = useState<boolean>(false);

  if (!isOpen) return null;

  const hospitals = [
    { id: 'h1', name: '강남 24시 동물의료센터', distance: '0.8 km', address: '서울 강남구 테헤란로 123', rating: '4.9 ★' },
    { id: 'h2', name: '스마트 동물병원 (피부 전문)', distance: '1.4 km', address: '서울 강남구 역삼로 456', rating: '4.8 ★' },
    { id: 'h3', name: '바른 반려견 내과 병원', distance: '2.1 km', address: '서울 서초구 반포대로 789', rating: '4.9 ★' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSubmitted(true);
    setTimeout(() => {
      setBookingSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1A1A1A]/70 backdrop-blur-xs flex items-center justify-center p-4 font-sans">
      <div className="bg-[#FFFFFF] max-w-lg w-full p-6 space-y-5 border-2 border-[#1A1A1A] relative animate-scale-up">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-[#1A1A1A] font-mono font-bold hover:text-[#D4A373] p-1"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5">
          <div className="p-2.5 bg-[#1A1A1A] text-[#D4A373] border border-[#1A1A1A]">
            <Stethoscope className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-serif-kr font-bold text-[#1A1A1A] text-base">수의사 전문 상담 & 병원 예약</h3>
            <p className="text-xs text-[#8C8273] font-sans">Pawsitive AI 스캔 데이터를 전문 수의사와 공유합니다.</p>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex bg-[#F4F1EA] p-1 border border-[#1A1A1A]/20">
          <button
            onClick={() => setActiveTab('consult')}
            className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === 'consult' ? 'bg-[#1A1A1A] text-[#F4F1EA]' : 'text-[#8C8273]'
            }`}
          >
            💬 온라인 수의사 1:1 상담
          </button>
          <button
            onClick={() => setActiveTab('hospital')}
            className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === 'hospital' ? 'bg-[#1A1A1A] text-[#F4F1EA]' : 'text-[#8C8273]'
            }`}
          >
            🏥 가까운 동물의료센터 예약
          </button>
        </div>

        {bookingSubmitted ? (
          <div className="py-8 text-center space-y-2">
            <CheckCircle2 className="w-12 h-12 text-[#1A1A1A] mx-auto animate-bounce" />
            <h4 className="font-serif-kr font-bold text-[#1A1A1A] text-base">상담 및 예약 요청 완료!</h4>
            <p className="text-xs text-[#8C8273] font-sans">담당 수의사 확인 후 10분 이내 안내 문자가 발송됩니다.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold text-[#1A1A1A]">
            {activeTab === 'consult' ? (
              <div className="space-y-3">
                <div>
                  <label className="block mb-1 uppercase tracking-wider">상담 희망 증상 설명</label>
                  <textarea
                    rows={4}
                    required
                    value={consultSymptom}
                    onChange={(e) => setConsultSymptom(e.target.value)}
                    placeholder="예: 2일 전 복부 AI 스캔에서 미세 홍반이 관찰되었는데, 가려움증 약 복용이 필요한지 알고 싶습니다."
                    className="w-full p-3 border border-[#1A1A1A]/20 bg-[#FFFFFF] font-medium"
                  ></textarea>
                </div>
                <div className="p-3 bg-[#E8E4D8] border border-[#1A1A1A]/20 text-[#1A1A1A] text-[11px] font-sans">
                  ✓ {petProfile.name}의 최근 AI 건강 스캔 리포트 및 활동 로그가 자동으로 첨부됩니다.
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <label className="block mb-1 uppercase tracking-wider">병원 선택</label>
                <div className="space-y-2">
                  {hospitals.map((h) => (
                    <div
                      key={h.id}
                      onClick={() => setSelectedHospital(h.id)}
                      className={`p-3.5 border cursor-pointer transition-all flex items-center justify-between ${
                        selectedHospital === h.id ? 'bg-[#E8E4D8] border-2 border-[#1A1A1A]' : 'bg-[#FFFFFF] border-[#1A1A1A]/20'
                      }`}
                    >
                      <div>
                        <h5 className="font-serif-kr font-bold text-[#1A1A1A] text-xs">{h.name}</h5>
                        <p className="text-[11px] text-[#8C8273] font-sans flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-[#1A1A1A]" />
                          <span>{h.address} ({h.distance})</span>
                        </p>
                      </div>
                      <span className="text-xs font-mono font-bold text-[#D4A373]">{h.rating}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-[#D4A373] hover:bg-[#c29364] text-[#1A1A1A] font-bold text-xs uppercase tracking-wider border border-[#1A1A1A] transition-colors"
            >
              {activeTab === 'consult' ? '상담 접수하기' : '진료 예약 확정'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

