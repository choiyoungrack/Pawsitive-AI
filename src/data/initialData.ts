import { PetProfile, CareTask, HealthLog, AIScanRecord, SupplyItem, NotificationAlert, LoveScoreBreakdown, UserSettings } from '../types';

export const initialPetProfile: PetProfile = {
  id: 'pet-1',
  name: '버디 (Buddy)',
  breed: '골든 리트리버 (Golden Retriever)',
  ageYears: 3,
  gender: 'male',
  isNeutered: true,
  weightKg: 32.4,
  targetWeightKg: 31.0,
  avatarUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=400',
  birthday: '2023-04-15',
  chipId: '410100012345678',
  allergies: ['닭고기 (Chicken)', '꽃가루 (Pollen)'],
};

export const initialCareTasks: CareTask[] = [
  {
    id: 'task-1',
    title: '아침/저녁 식사',
    category: 'meal',
    currentCount: 1,
    targetCount: 2,
    unit: '회',
    completed: false,
    timeLabel: '오전 8:00 / 오후 7:00'
  },
  {
    id: 'task-2',
    title: '일일 산책 (45분 이상)',
    category: 'walk',
    currentCount: 1,
    targetCount: 2,
    unit: '회',
    completed: false,
    timeLabel: '오전 7:30 (완료) / 오후 6:00'
  },
  {
    id: 'task-3',
    title: '심장사상충 예방약',
    category: 'med',
    currentCount: 1,
    targetCount: 1,
    unit: '회',
    completed: true,
    timeLabel: '월 1회 투여 완료'
  },
  {
    id: 'task-4',
    title: '일일 수분 섭취량',
    category: 'water',
    currentCount: 1200,
    targetCount: 1500,
    unit: 'ml',
    completed: false,
    timeLabel: '목표 1,500ml'
  }
];

export const initialHealthLogs: HealthLog[] = [
  {
    id: 'log-1',
    timestamp: '오늘 오전 08:15',
    category: 'food',
    title: '아침 식사 급여',
    description: '처방 사료 1.1 컵 + 덴탈 츄 1개 맛있게 섭취함',
    statusTag: '식사 완료',
    statusColor: 'green',
    value: '1.1 cup'
  },
  {
    id: 'log-2',
    timestamp: '오늘 오전 07:45',
    category: 'walk',
    title: '아침 산책 (35분)',
    description: '동네 공원 산책, 배변 상태 아주 양호 (황갈색 바나나형)',
    statusTag: '배변 정상',
    statusColor: 'blue',
    value: '2.1 km'
  },
  {
    id: 'log-3',
    timestamp: '어제 오후 08:00',
    category: 'medication',
    title: '심장사상충 츄어블 투여',
    description: '넥스가드 스펙트라 1정 복용',
    statusTag: '투약 완료',
    statusColor: 'purple',
    value: '1 정'
  },
  {
    id: 'log-4',
    timestamp: '2일 전',
    category: 'weight',
    title: '체중 측정 완료',
    description: '지난주 대비 -0.2kg 감량 달성 (목표 체중 31.0kg)',
    statusTag: '32.4 kg',
    statusColor: 'yellow',
    value: '32.4 kg'
  }
];

export const initialScanRecords: AIScanRecord[] = [
  {
    id: 'scan-1',
    date: '2026-08-10 (2일 전)',
    bodyPart: 'skin',
    bodyPartLabel: '복부 피부 및 모질',
    title: '복부 하단 경미한 홍반 및 피지 관찰',
    severity: 'LOW',
    severityText: '경미 / 보습 관찰',
    summary: '복부 표피에 미세한 건조성 붉은 반점이 관찰되나 염증 또는 진물 반응은 보이지 않습니다. 미온수 보습 케어가 추천됩니다.',
    observations: [
      '피부 표면 직경 3mm 내외 연한 붉은기 관찰',
      '털 빠짐(탈모) 현상 없음',
      '긁거나 깨물어 생긴 자해 상처 없음'
    ],
    recommendations: [
      '약용 보습 미스트 일 2회 도포',
      '산책 후 미온수로 발 및 복부 가볍게 헹구기',
      '가려움증 심해질 경우 내원 권장'
    ],
    veterinaryNeeded: false,
    confidence: '96.2%',
    imageUrl: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 'scan-2',
    date: '2026-07-28',
    bodyPart: 'eye',
    bodyPartLabel: '우측 안구 투명도',
    title: '각막 투명도 정상 및 눈곱 미세 관찰',
    severity: 'LOW',
    severityText: '양호 (정상)',
    summary: '안구 혼탁이나 결막 충혈 없이 매우 깨끗하고 건강한 상태입니다.',
    observations: [
      '각막 표면 긁힘 및 백내장 소견 없음',
      '눈물 자국 정상 범위 내'
    ],
    recommendations: [
      '외출 후 인공눈물 세정 1방울'
    ],
    veterinaryNeeded: false,
    confidence: '98.5%',
    imageUrl: 'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&q=80&w=300'
  }
];

export const initialSupplyItems: SupplyItem[] = [
  {
    id: 'sup-1',
    name: '프리미엄 리트리버 대형견 사료 (12kg)',
    category: 'food',
    totalQuantity: 12.0,
    currentQuantity: 2.8,
    unit: 'kg',
    dailyConsumption: 0.45,
    correctionFactorK: 1.05, // Weather is cool, slightly higher appetite
    estimatedDepletionDays: 6,
    depletionDate: '2026-08-18',
    reorderThreshold: 3.0,
    priceKrw: 89000,
    productUrl: 'https://smartstore.naver.com',
    imageUrl: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 'sup-2',
    name: '초대형 숯 성분 배변패드 (50매)',
    category: 'pad',
    totalQuantity: 50,
    currentQuantity: 6,
    unit: '매',
    dailyConsumption: 2.0,
    correctionFactorK: 1.0,
    estimatedDepletionDays: 3,
    depletionDate: '2026-08-15',
    reorderThreshold: 10,
    priceKrw: 24500,
    productUrl: 'https://smartstore.naver.com',
    imageUrl: 'https://images.unsplash.com/photo-1628134706135-52780896d032?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 'sup-3',
    name: '넥스가드 스펙트라 심장사상충약 (대형견용)',
    category: 'medication',
    totalQuantity: 3,
    currentQuantity: 1,
    unit: '정',
    dailyConsumption: 0.033, // 1 per 30 days
    correctionFactorK: 1.0,
    estimatedDepletionDays: 14,
    depletionDate: '2026-08-26',
    reorderThreshold: 1,
    priceKrw: 65000,
    productUrl: 'https://smartstore.naver.com',
    imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=300'
  }
];

export const initialAlerts: NotificationAlert[] = [
  {
    id: 'alert-1',
    type: 'urgent',
    title: '심장사상충약 투여 예정일 도래',
    message: '버디의 8월 심장사상충 약 투여가 3일 앞으로 다가왔습니다.',
    timestamp: '10분 전',
    isRead: false,
    actionLabel: '투약 일기 작성하기',
    actionTab: 'logs'
  },
  {
    id: 'alert-2',
    type: 'supply',
    title: '배변패드 소진 임박 (D-3 예측)',
    message: '현재 6매 남아있습니다. AI 소진 예측에 따라 재구매 쿠폰을 적용해보세요.',
    timestamp: '1시간 전',
    isRead: false,
    actionLabel: '스마트 재구매',
    actionTab: 'supplies'
  },
  {
    id: 'alert-3',
    type: 'achievement',
    title: '사랑 지수 90점 달성! 🎉',
    message: "'수호천사 멍집사' 칭호를 획득했습니다. 간식 10% 할인 쿠폰이 지급되었습니다.",
    timestamp: '어제',
    isRead: true,
    actionLabel: '쿠폰함 확인',
    actionTab: 'reports'
  }
];

export const initialLoveScore: LoveScoreBreakdown = {
  totalScore: 90,
  maxScore: 100,
  titleBadge: '수호천사 멍집사',
  nutritionScore: 40,
  activityScore: 35,
  healthCheckScore: 15,
  bondingScore: 10,
  weeklyTrend: [81, 84, 85, 87, 90],
  perks: [
    '무료 수의사 AI 2차 소견 제공',
    '스마트 소모품 재구매 10% 쿠폰',
    '반려견 케어 리포트 PDF 다운로드'
  ]
};

export const defaultSettings: UserSettings = {
  aiTone: 'dog',
  pushNotifications: true,
  supplyDepletionAlerts: true,
  healthScanReminders: true,
  dailyDiaryPrompts: true,
  weatherSync: true,
};
