import React, { useState } from 'react';
import { Settings, Sparkles, Bell, User, Check, Save } from 'lucide-react';
import { PetProfile, UserSettings, AITone } from '../types';

interface SettingsViewProps {
  petProfile: PetProfile;
  settings: UserSettings;
  onUpdateSettings: (newSettings: UserSettings) => void;
  onUpdatePetProfile: (newProfile: PetProfile) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  petProfile,
  settings,
  onUpdateSettings,
  onUpdatePetProfile,
}) => {
  const [tone, setTone] = useState<AITone>(settings.aiTone);
  const [push, setPush] = useState<boolean>(settings.pushNotifications);
  const [supplyAlerts, setSupplyAlerts] = useState<boolean>(settings.supplyDepletionAlerts);
  const [scanReminders, setScanReminders] = useState<boolean>(settings.healthScanReminders);

  // Pet Profile form
  const [petName, setPetName] = useState<string>(petProfile.name);
  const [breed, setBreed] = useState<string>(petProfile.breed);
  const [age, setAge] = useState<number>(petProfile.ageYears);
  const [weight, setWeight] = useState<number>(petProfile.weightKg);
  const [targetWeight, setTargetWeight] = useState<number>(petProfile.targetWeightKg);

  const handleSaveSettings = () => {
    onUpdateSettings({
      ...settings,
      aiTone: tone,
      pushNotifications: push,
      supplyDepletionAlerts: supplyAlerts,
      healthScanReminders: scanReminders,
    });

    onUpdatePetProfile({
      ...petProfile,
      name: petName,
      breed,
      ageYears: age,
      weightKg: weight,
      targetWeightKg: targetWeight,
    });

    alert('설정이 성공적으로 저장되었습니다!');
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl font-sans">
      {/* Header */}
      <div className="bg-[#FFFFFF] p-6 border border-[#1A1A1A]/15 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="p-2 bg-[#1A1A1A] text-[#D4A373]">
            <Settings className="w-5 h-5" />
          </span>
          <div>
            <h2 className="font-serif-kr text-xl font-bold text-[#1A1A1A]">환경 및 AI 톤 설정</h2>
            <p className="text-xs text-[#8C8273] mt-0.5 font-sans">AI 메시지 시점 및 푸시 알림 기본 환경을 맞춤 설정합니다.</p>
          </div>
        </div>

        <button
          onClick={handleSaveSettings}
          className="px-4 py-2.5 bg-[#D4A373] hover:bg-[#c29364] text-[#1A1A1A] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 border border-[#1A1A1A] transition-colors"
        >
          <Save className="w-4 h-4" />
          <span>설정 저장</span>
        </button>
      </div>

      {/* 1. AI Persona & Tone Manner Selection */}
      <div className="bg-[#FFFFFF] p-6 border border-[#1A1A1A]/15 space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#D4A373]" />
          <h3 className="font-serif-kr font-bold text-[#1A1A1A] text-base">AI 인사이트 페르소나 및 톤앤매너 설정</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            onClick={() => setTone('dog')}
            className={`p-5 border-2 cursor-pointer transition-all ${
              tone === 'dog'
                ? 'bg-[#E8E4D8] border-[#1A1A1A]'
                : 'bg-[#FFFFFF] border-[#1A1A1A]/15 hover:border-[#1A1A1A]/40'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xl">🐶</span>
                <h4 className="font-serif-kr font-bold text-[#1A1A1A] text-sm">친근한 반려견 시점</h4>
              </div>
              {tone === 'dog' && <Check className="w-5 h-5 text-[#1A1A1A] font-bold" />}
            </div>
            <p className="text-xs text-[#8C8273] leading-relaxed font-sans">
              "주인님! 오늘 산책하기 너무 좋은 날씨예요. 신나게 달려보고 싶어요~ 🐾"
            </p>
          </div>

          <div
            onClick={() => setTone('veterinarian')}
            className={`p-5 border-2 cursor-pointer transition-all ${
              tone === 'veterinarian'
                ? 'bg-[#E8E4D8] border-[#1A1A1A]'
                : 'bg-[#FFFFFF] border-[#1A1A1A]/15 hover:border-[#1A1A1A]/40'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xl">🩺</span>
                <h4 className="font-serif-kr font-bold text-[#1A1A1A] text-sm">전문 수의사 자문 시점</h4>
              </div>
              {tone === 'veterinarian' && <Check className="w-5 h-5 text-[#1A1A1A] font-bold" />}
            </div>
            <p className="text-xs text-[#8C8273] leading-relaxed font-sans">
              "버디의 오늘 산책 권장 시간 45분이 충족되었습니다. 보습 관리를 병행하세요."
            </p>
          </div>
        </div>
      </div>

      {/* 2. Notification Preferences */}
      <div className="bg-[#FFFFFF] p-6 border border-[#1A1A1A]/15 space-y-4">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-[#1A1A1A]" />
          <h3 className="font-serif-kr font-bold text-[#1A1A1A] text-base">알림 수신 설정</h3>
        </div>

        <div className="space-y-3 divide-y divide-[#1A1A1A]/10">
          <div className="pt-2 flex items-center justify-between text-xs font-semibold text-[#1A1A1A]">
            <div>
              <span>푸시 알림 수신 동의</span>
              <p className="text-[#8C8273] font-normal">주요 투약 및 케어 알림을 즉시 수신합니다.</p>
            </div>
            <input
              type="checkbox"
              checked={push}
              onChange={(e) => setPush(e.target.checked)}
              className="w-5 h-5 accent-[#1A1A1A] cursor-pointer"
            />
          </div>

          <div className="pt-3 flex items-center justify-between text-xs font-semibold text-[#1A1A1A]">
            <div>
              <span>소모품 D-Day 품절 예측 알림</span>
              <p className="text-[#8C8273] font-normal">사료 및 패드 잔여량이 20% 미만 시 알림</p>
            </div>
            <input
              type="checkbox"
              checked={supplyAlerts}
              onChange={(e) => setSupplyAlerts(e.target.checked)}
              className="w-5 h-5 accent-[#1A1A1A] cursor-pointer"
            />
          </div>

          <div className="pt-3 flex items-center justify-between text-xs font-semibold text-[#1A1A1A]">
            <div>
              <span>정기 AI 건강 스캔 리마인더</span>
              <p className="text-[#8C8273] font-normal">2주마다 안구, 피부 상태 촬영 권장 알림</p>
            </div>
            <input
              type="checkbox"
              checked={scanReminders}
              onChange={(e) => setScanReminders(e.target.checked)}
              className="w-5 h-5 accent-[#1A1A1A] cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* 3. Pet Profile Editing */}
      <div className="bg-[#FFFFFF] p-6 border border-[#1A1A1A]/15 space-y-4">
        <div className="flex items-center gap-2">
          <User className="w-4 h-4 text-[#1A1A1A]" />
          <h3 className="font-serif-kr font-bold text-[#1A1A1A] text-base">반려견 프로필 수정</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold text-[#1A1A1A]">
          <div>
            <label className="block mb-1 uppercase tracking-wider">반려견 이름</label>
            <input
              type="text"
              value={petName}
              onChange={(e) => setPetName(e.target.value)}
              className="w-full p-2.5 border border-[#1A1A1A]/20 bg-[#FFFFFF] font-medium"
            />
          </div>

          <div>
            <label className="block mb-1 uppercase tracking-wider">견종 (Breed)</label>
            <input
              type="text"
              value={breed}
              onChange={(e) => setBreed(e.target.value)}
              className="w-full p-2.5 border border-[#1A1A1A]/20 bg-[#FFFFFF] font-medium"
            />
          </div>

          <div>
            <label className="block mb-1 uppercase tracking-wider">나이 (세)</label>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              className="w-full p-2.5 border border-[#1A1A1A]/20 bg-[#FFFFFF] font-medium"
            />
          </div>

          <div>
            <label className="block mb-1 uppercase tracking-wider">현재 체중 (kg)</label>
            <input
              type="number"
              step="0.1"
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
              className="w-full p-2.5 border border-[#1A1A1A]/20 bg-[#FFFFFF] font-medium"
            />
          </div>

          <div>
            <label className="block mb-1 uppercase tracking-wider">목표 체중 (kg)</label>
            <input
              type="number"
              step="0.1"
              value={targetWeight}
              onChange={(e) => setTargetWeight(Number(e.target.value))}
              className="w-full p-2.5 border border-[#1A1A1A]/20 bg-[#FFFFFF] font-medium"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

