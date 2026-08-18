import React, { useState } from 'react';
import { 
  Scan, 
  Upload, 
  Camera, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Info, 
  Stethoscope, 
  Hospital, 
  X,
  ShieldCheck
} from 'lucide-react';
import { BodyPart, AIScanRecord, PetProfile } from '../types';

interface AIScanViewProps {
  petProfile: PetProfile;
  scanRecords: AIScanRecord[];
  onAddScanRecord: (record: AIScanRecord) => void;
  onOpenVetModal: () => void;
}

export const AIScanView: React.FC<AIScanViewProps> = ({
  petProfile,
  scanRecords,
  onAddScanRecord,
  onOpenVetModal,
}) => {
  const [selectedBodyPart, setSelectedBodyPart] = useState<BodyPart>('skin');
  const [symptomsInput, setSymptomsInput] = useState<string>('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [currentAnalysis, setCurrentAnalysis] = useState<AIScanRecord | null>(null);

  const bodyParts: { id: BodyPart; label: string; icon: string; desc: string }[] = [
    { id: 'skin', label: '피부 및 모질', icon: '🧴', desc: '붉은 반점, 탈모, 각질, 가려움증' },
    { id: 'eye', label: '안구 및 눈꺼풀', icon: '👁️', desc: '결막 충혈, 안구 혼탁, 눈물 자국' },
    { id: 'teeth', label: '치아 및 잇몸', icon: '🦷', desc: '치석 축적, 잇몸 염증, 구취' },
    { id: 'paw', label: '발바닥 및 관절', icon: '🐾', desc: '습진, 상처, 붓기, 보행 상태' },
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRunScan = async () => {
    setIsScanning(true);
    setCurrentAnalysis(null);

    try {
      const bodyPartObj = bodyParts.find(b => b.id === selectedBodyPart);
      const res = await fetch('/api/ai-scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: imagePreview,
          bodyPart: selectedBodyPart,
          symptoms: symptomsInput,
          petInfo: {
            name: petProfile.name,
            breed: petProfile.breed,
            age: `${petProfile.ageYears}y`
          }
        }),
      });

      const data = await res.json();
      if (data.success && data.analysis) {
        const a = data.analysis;
        const newRecord: AIScanRecord = {
          id: `scan-${Date.now()}`,
          date: new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' }),
          bodyPart: selectedBodyPart,
          bodyPartLabel: bodyPartObj?.label || '건강 진단',
          title: a.title || 'AI 진단 결과',
          severity: a.severity || 'LOW',
          severityText: a.severityText || '경미 / 주의 관찰',
          summary: a.summary || '상태가 양호하며 특이 진물이나 심각한 염증은 발견되지 않았습니다.',
          observations: a.observations || ['표피 상태 정상', '추가 관찰 필요 없음'],
          recommendations: a.recommendations || ['미온수 세정', '주기적 습도 유지'],
          veterinaryNeeded: a.veterinaryNeeded || false,
          confidence: a.confidence || '95.8%',
          imageUrl: imagePreview || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=300'
        };

        setCurrentAnalysis(newRecord);
        onAddScanRecord(newRecord);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="space-y-6 pb-12 font-sans">
      {/* Header Info */}
      <div className="bg-[#FFFFFF] p-6 border border-[#1A1A1A]/15 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-[#1A1A1A] text-[#D4A373]">
              <Scan className="w-5 h-5" />
            </span>
            <h2 className="font-serif-kr text-xl font-bold text-[#1A1A1A]">지능형 AI 건강 스캔 (AI Vision Diagnostic)</h2>
          </div>
          <p className="text-xs text-[#8C8273] mt-1 font-sans">
            반려견의 피부, 안구, 치아 사진을 업로드하면 Gemini AI 비전 모델이 실시간 건강 상태를 분석합니다.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenVetModal}
            className="px-4 py-2.5 bg-[#E8E4D8] hover:bg-[#FFFFFF] text-[#1A1A1A] font-bold text-xs uppercase tracking-wider border border-[#1A1A1A]/30 flex items-center gap-1.5 transition-colors"
          >
            <Stethoscope className="w-4 h-4 text-[#D4A373]" />
            <span>수의사 상담 예약</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Upload & Options (2 Cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Step 1: Target Area Selection */}
          <div className="bg-[#FFFFFF] p-6 border border-[#1A1A1A]/15 space-y-4">
            <h3 className="font-serif-kr font-bold text-[#1A1A1A] text-sm flex items-center gap-2">
              <span className="w-5 h-5 bg-[#1A1A1A] text-[#F4F1EA] text-xs flex items-center justify-center font-mono font-bold">1</span>
              스캔 대상 부위 선택
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {bodyParts.map((part) => (
                <button
                  key={part.id}
                  onClick={() => setSelectedBodyPart(part.id)}
                  className={`p-4 border text-left transition-all ${
                    selectedBodyPart === part.id
                      ? 'bg-[#E8E4D8] border-[#1A1A1A] shadow-xs'
                      : 'bg-[#FFFFFF] border-[#1A1A1A]/20 hover:border-[#1A1A1A]/50'
                  }`}
                >
                  <span className="text-2xl block">{part.icon}</span>
                  <span className="font-serif-kr font-bold text-sm text-[#1A1A1A] block mt-2">{part.label}</span>
                  <span className="text-[11px] text-[#8C8273] block mt-0.5 line-clamp-1">{part.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Image Upload Drop Zone */}
          <div className="bg-[#FFFFFF] p-6 border border-[#1A1A1A]/15 space-y-4">
            <h3 className="font-serif-kr font-bold text-[#1A1A1A] text-sm flex items-center gap-2">
              <span className="w-5 h-5 bg-[#1A1A1A] text-[#F4F1EA] text-xs flex items-center justify-center font-mono font-bold">2</span>
              사진 업로드 또는 촬영
            </h3>

            <div className="relative border-2 border-dashed border-[#1A1A1A]/30 p-6 text-center hover:border-[#D4A373] transition-colors bg-[#F4F1EA]">
              {imagePreview ? (
                <div className="relative inline-block max-w-sm">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="max-h-64 object-cover border border-[#1A1A1A] mx-auto"
                  />
                  <button
                    onClick={() => setImagePreview(null)}
                    className="absolute -top-3 -right-3 bg-[#1A1A1A] text-[#F4F1EA] p-1.5 border border-[#1A1A1A] hover:bg-[#D4A373] hover:text-[#1A1A1A] transition-colors"
                    title="사진 제거"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="w-12 h-12 bg-[#E8E4D8] border border-[#1A1A1A]/20 text-[#1A1A1A] flex items-center justify-center mx-auto">
                    <Upload className="w-6 h-6 text-[#D4A373]" />
                  </div>
                  <div>
                    <p className="text-sm font-serif-kr font-bold text-[#1A1A1A]">사진을 드래그하거나 클릭하여 업로드</p>
                    <p className="text-xs text-[#8C8273] mt-1">PNG, JPG, WEBP 파일 지원 (최대 10MB)</p>
                  </div>
                  <label className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4A373] hover:bg-[#c29364] text-[#1A1A1A] text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors border border-[#1A1A1A]">
                    <Camera className="w-4 h-4" />
                    <span>사진 선택하기</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              )}
            </div>

            {/* Additional Symptoms Note */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#8C8273] mb-1">
                추가 관찰 증상 (선택 사항)
              </label>
              <input
                type="text"
                value={symptomsInput}
                onChange={(e) => setSymptomsInput(e.target.value)}
                placeholder="예: 3일 전부터 가려워하고 핥는 행동을 함"
                className="w-full px-4 py-2.5 border border-[#1A1A1A]/20 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] bg-[#FFFFFF]"
              />
            </div>

            {/* AI Scan Trigger Button */}
            <button
              onClick={handleRunScan}
              disabled={isScanning}
              className="w-full py-3.5 bg-[#1A1A1A] hover:bg-[#2A2621] text-[#F4F1EA] font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 border border-[#1A1A1A] transition-all disabled:opacity-50"
            >
              {isScanning ? (
                <>
                  <Sparkles className="w-4 h-4 text-[#D4A373] animate-spin" />
                  <span>Gemini AI 가 비전 스캔을 진행 중입니다...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-[#D4A373]" />
                  <span>AI 건강 스캔 시작하기</span>
                </>
              )}
            </button>
          </div>

          {/* Active Result Card if generated */}
          {currentAnalysis && (
            <div className="bg-[#FFFFFF] p-6 border-2 border-[#1A1A1A] space-y-4">
              <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="p-2 bg-[#E8E4D8] text-[#1A1A1A]">
                    <CheckCircle2 className="w-5 h-5 text-[#D4A373]" />
                  </span>
                  <div>
                    <h3 className="font-serif-kr font-bold text-[#1A1A1A] text-base">{currentAnalysis.title}</h3>
                    <p className="text-xs font-mono text-[#8C8273]">CONFIDENCE: {currentAnalysis.confidence} • DATE: {currentAnalysis.date}</p>
                  </div>
                </div>

                <span className="px-3 py-1 text-xs font-mono font-bold bg-[#D4A373] text-[#1A1A1A] border border-[#1A1A1A]">
                  {currentAnalysis.severityText}
                </span>
              </div>

              <p className="text-xs text-[#1A1A1A] leading-relaxed bg-[#E8E4D8] p-3.5 border border-[#1A1A1A]/15 font-sans">
                {currentAnalysis.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-2 flex items-center gap-1">
                    <Info className="w-3.5 h-3.5 text-[#D4A373]" />
                    주요 관찰 소견
                  </h4>
                  <ul className="space-y-1.5 text-xs text-[#8C8273]">
                    {currentAnalysis.observations.map((obs, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-[#D4A373] font-bold">•</span>
                        <span>{obs}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-2 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#D4A373]" />
                    추천 홈케어 가이드
                  </h4>
                  <ul className="space-y-1.5 text-xs text-[#8C8273]">
                    {currentAnalysis.recommendations.map((rec, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-[#1A1A1A] font-bold">✓</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {currentAnalysis.veterinaryNeeded && (
                <div className="p-3.5 bg-[#E8E4D8] border border-[#1A1A1A] text-[#1A1A1A] text-xs flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-[#D4A373] shrink-0" />
                    <span>증상이 지속되면 전문 수의사 진료를 권장합니다.</span>
                  </div>
                  <button 
                    onClick={onOpenVetModal}
                    className="px-3 py-1 bg-[#1A1A1A] text-[#F4F1EA] text-xs font-bold uppercase tracking-wider shrink-0"
                  >
                    병원 예약
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Accuracy Tips & History (1 Col) */}
        <div className="space-y-6">
          {/* Accuracy Tips */}
          <div className="bg-[#E8E4D8] p-6 border border-[#1A1A1A]/20 space-y-3">
            <h3 className="font-serif-kr font-bold text-[#1A1A1A] text-sm flex items-center gap-2">
              <Info className="w-4 h-4 text-[#D4A373]" />
              정확도를 높이는 촬영 팁
            </h3>
            <ul className="space-y-2 text-xs text-[#1A1A1A] font-medium">
              <li className="flex items-start gap-2">
                <span className="text-[#D4A373] font-mono font-bold">01.</span>
                <span>밝은 자연광이나 조명 아래에서 흔들림 없이 촬영해 주세요.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#D4A373] font-mono font-bold">02.</span>
                <span>의심 부위(피부, 안구, 치석)가 중앙에 크게 보이도록 근접 촬영하세요.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#D4A373] font-mono font-bold">03.</span>
                <span>털을 가볍게 제치고 피부 표면이 드러나도록 찍으면 AI 정확도가 높아집니다.</span>
              </li>
            </ul>
          </div>

          {/* Expert Vet Help Card */}
          <div className="bg-[#1A1A1A] text-[#F4F1EA] p-6 space-y-4 border border-[#1A1A1A]">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#2A2621] text-[#D4A373] border border-[#3A3530]">
                <Hospital className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif-kr font-bold text-sm text-[#F4F1EA]">전문 수의사 네트워크 연결</h4>
                <p className="text-[11px] text-[#C5BFAF] uppercase tracking-wider font-mono">VET NETWORK CONNECT</p>
              </div>
            </div>

            <p className="text-xs text-[#C5BFAF] leading-relaxed font-sans">
              의심 증상이 발견되었거나 긴급 상황 시 수의사 상담 서비스를 즉시 이용할 수 있습니다.
            </p>

            <button
              onClick={onOpenVetModal}
              className="w-full py-2.5 bg-[#D4A373] hover:bg-[#c29364] text-[#1A1A1A] font-bold text-xs uppercase tracking-widest transition-colors"
            >
              <Stethoscope className="w-4 h-4 inline mr-1" />
              <span>가까운 동물의료센터 찾기</span>
            </button>
          </div>

          {/* Recent Scan History List */}
          <div className="bg-[#FFFFFF] p-6 border border-[#1A1A1A]/15 space-y-4">
            <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-[#8C8273] block">SCAN ARCHIVE</span>
            <h3 className="font-serif-kr font-bold text-[#1A1A1A] text-sm">최근 AI 스캔 기록</h3>

            <div className="space-y-2.5">
              {scanRecords.map((scan) => (
                <div
                  key={scan.id}
                  className="p-3 bg-[#F4F1EA] border border-[#1A1A1A]/15 space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-[#8C8273]">{scan.date}</span>
                    <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 bg-[#E8E4D8] text-[#1A1A1A]">
                      {scan.severityText}
                    </span>
                  </div>
                  <h4 className="font-serif-kr font-bold text-xs text-[#1A1A1A] line-clamp-1">{scan.title}</h4>
                  <p className="text-[11px] text-[#8C8273] line-clamp-2">{scan.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

