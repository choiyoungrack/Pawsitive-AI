import React, { useState } from 'react';
import { Heart, ChevronRight, X } from 'lucide-react';
import { PetProfile } from '../types';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (profile: PetProfile) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onClose,
  onComplete,
}) => {
  const [step, setStep] = useState<number>(1);
  const [name, setName] = useState<string>('버디');
  const [breed, setBreed] = useState<string>('골든 리트리버');
  const [ageYears, setAgeYears] = useState<number>(3);
  const [weightKg, setWeightKg] = useState<number>(32.4);
  const [gender, setGender] = useState<'male' | 'female'>('male');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      onComplete({
        id: `pet-${Date.now()}`,
        name,
        breed,
        ageYears,
        gender,
        isNeutered: true,
        weightKg,
        targetWeightKg: Math.round((weightKg - 1.4) * 10) / 10,
        avatarUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=400',
        birthday: '2023-04-15',
        chipId: '410100012345678',
        allergies: ['닭고기'],
      });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1A1A1A]/70 backdrop-blur-xs flex items-center justify-center p-4 font-sans">
      <div className="bg-[#FFFFFF] max-w-lg w-full p-8 space-y-6 border-2 border-[#1A1A1A] relative animate-scale-up">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-[#1A1A1A] font-mono font-bold hover:text-[#D4A373] p-1"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-[#1A1A1A] text-[#D4A373] flex items-center justify-center mx-auto border border-[#1A1A1A]">
            <Heart className="w-6 h-6 fill-[#D4A373]" />
          </div>
          <h2 className="font-serif-kr text-xl font-bold text-[#1A1A1A]">Welcome to Pawsitive AI</h2>
          <p className="text-xs text-[#8C8273] font-sans">
            지능형 AI 건강 스캔 & 맞춤 소모품 케어를 시작하기 위해 반려견 정보를 입력하세요.
          </p>
        </div>

        {/* Step dots */}
        <div className="flex items-center justify-center gap-2">
          <span className={`w-8 h-1.5 ${step === 1 ? 'bg-[#1A1A1A]' : 'bg-[#E8E4D8]'}`}></span>
          <span className={`w-8 h-1.5 ${step === 2 ? 'bg-[#1A1A1A]' : 'bg-[#E8E4D8]'}`}></span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold text-[#1A1A1A]">
          {step === 1 ? (
            <div className="space-y-3">
              <div>
                <label className="block mb-1 uppercase tracking-wider">반려견 이름</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="예: 버디"
                  className="w-full p-3 border border-[#1A1A1A]/20 bg-[#FFFFFF] font-medium"
                />
              </div>

              <div>
                <label className="block mb-1 uppercase tracking-wider">견종 (Breed)</label>
                <input
                  type="text"
                  required
                  value={breed}
                  onChange={(e) => setBreed(e.target.value)}
                  placeholder="예: 골든 리트리버, 푸들, 말티즈"
                  className="w-full p-3 border border-[#1A1A1A]/20 bg-[#FFFFFF] font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 uppercase tracking-wider">나이 (세)</label>
                  <input
                    type="number"
                    value={ageYears}
                    onChange={(e) => setAgeYears(Number(e.target.value))}
                    className="w-full p-3 border border-[#1A1A1A]/20 bg-[#FFFFFF] font-medium"
                  />
                </div>
                <div>
                  <label className="block mb-1 uppercase tracking-wider">성별</label>
                  <select
                    value={gender}
                    onChange={(e: any) => setGender(e.target.value)}
                    className="w-full p-3 border border-[#1A1A1A]/20 bg-[#F4F1EA] font-medium"
                  >
                    <option value="male">남아 (수컷)</option>
                    <option value="female">여아 (암컷)</option>
                  </select>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <label className="block mb-1 uppercase tracking-wider">현재 체중 (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-full p-3 border border-[#1A1A1A]/20 bg-[#FFFFFF] font-medium"
                />
              </div>

              <div className="p-4 bg-[#E8E4D8] border border-[#1A1A1A]/20 text-[#1A1A1A] space-y-1">
                <span className="font-serif-kr font-bold block text-xs">✨ AI 스마트 케어 자동 활성화</span>
                <p className="text-[11px] text-[#8C8273] font-sans">
                  입력된 체중과 나이를 기반으로 AI 가 일일 사료 권장량과 산책 운동 목표를 자동으로 산출합니다.
                </p>
              </div>
            </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 bg-[#D4A373] hover:bg-[#c29364] text-[#1A1A1A] font-bold border border-[#1A1A1A] uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition-all"
            >
              <span>{step === 1 ? '다음 단계로' : 'Pawsitive AI 시작하기'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

