export type ActiveTab = 
  | 'home' 
  | 'scan' 
  | 'logs' 
  | 'reports' 
  | 'supplies' 
  | 'alerts' 
  | 'settings'
  | 'admin';

export type UserRole = 'USER' | 'VET' | 'ADMIN' | 'SUPER_ADMIN';

export interface BackofficeOverview {
  totalPets: number;
  totalUsers: number;
  totalScans: number;
  pendingVetReviews: number;
  highSeverityScans: number;
  pendingConsultations: number;
  lowSupplies: number;
}

export type BodyPart = 'skin' | 'eye' | 'teeth' | 'paw';

export type AITone = 'dog' | 'veterinarian';

export interface PetProfile {
  id: string;
  name: string;
  breed: string;
  ageYears: number;
  gender: 'male' | 'female';
  isNeutered: boolean;
  weightKg: number;
  targetWeightKg: number;
  avatarUrl: string;
  birthday: string;
  chipId: string;
  allergies: string[];
}

export interface CareTask {
  id: string;
  title: string;
  category: 'meal' | 'walk' | 'med' | 'grooming' | 'water';
  currentCount: number;
  targetCount: number;
  unit: string;
  completed: boolean;
  timeLabel?: string;
}

export interface HealthLog {
  id: string;
  timestamp: string;
  category: 'food' | 'walk' | 'bowel' | 'medication' | 'weight' | 'note';
  title: string;
  description: string;
  statusTag?: string;
  statusColor?: string; // green, yellow, blue, purple
  value?: string;
}

export interface AIScanRecord {
  id: string;
  date: string;
  bodyPart: BodyPart;
  bodyPartLabel: string;
  title: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH';
  severityText: string;
  summary: string;
  observations: string[];
  recommendations: string[];
  veterinaryNeeded: boolean;
  confidence: string;
  imageUrl?: string;
}

export interface SupplyItem {
  id: string;
  name: string;
  category: 'food' | 'pad' | 'medication' | 'snack' | 'hygiene';
  totalQuantity: number;
  currentQuantity: number;
  unit: string;
  dailyConsumption: number;
  correctionFactorK: number; // Weather / growth offset factor
  estimatedDepletionDays: number;
  depletionDate: string;
  reorderThreshold: number;
  priceKrw: number;
  productUrl?: string;
  imageUrl?: string;
}

export interface NotificationAlert {
  id: string;
  type: 'urgent' | 'supply' | 'schedule' | 'achievement';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  actionLabel?: string;
  actionTab?: ActiveTab;
}

export interface LoveScoreBreakdown {
  totalScore: number; // e.g. 90
  maxScore: number;   // 100
  titleBadge: string; // e.g. "수호천사 멍집사"
  nutritionScore: number; // 40% weight
  activityScore: number;  // 35% weight
  healthCheckScore: number; // 15% weight
  bondingScore: number;   // 10% weight
  weeklyTrend: number[];  // [82, 85, 87, 88, 90]
  perks: string[];
}

export interface UserSettings {
  aiTone: AITone;
  pushNotifications: boolean;
  supplyDepletionAlerts: boolean;
  healthScanReminders: boolean;
  dailyDiaryPrompts: boolean;
  weatherSync: boolean;
}
