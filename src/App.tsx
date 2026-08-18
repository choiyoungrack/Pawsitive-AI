import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { HomeDashboard } from './components/HomeDashboard';
import { AIScanView } from './components/AIScanView';
import { HealthLogsView } from './components/HealthLogsView';
import { HealthReportsView } from './components/HealthReportsView';
import { SupplyMgmtView } from './components/SupplyMgmtView';
import { AlertCenterView } from './components/AlertCenterView';
import { SettingsView } from './components/SettingsView';
import { BackofficeAdminView } from './components/BackofficeAdminView';
import { OnboardingModal } from './components/OnboardingModal';
import { VetConnectModal } from './components/VetConnectModal';

import {
  initialPetProfile,
  initialCareTasks,
  initialHealthLogs,
  initialScanRecords,
  initialSupplyItems,
  initialAlerts,
  initialLoveScore,
  defaultSettings,
} from './data/initialData';

import {
  ActiveTab,
  PetProfile,
  CareTask,
  HealthLog,
  AIScanRecord,
  SupplyItem,
  NotificationAlert,
  LoveScoreBreakdown,
  UserSettings,
} from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [petProfile, setPetProfile] = useState<PetProfile>(initialPetProfile);
  const [careTasks, setCareTasks] = useState<CareTask[]>(initialCareTasks);
  const [healthLogs, setHealthLogs] = useState<HealthLog[]>(initialHealthLogs);
  const [scanRecords, setScanRecords] = useState<AIScanRecord[]>(initialScanRecords);
  const [supplies, setSupplies] = useState<SupplyItem[]>(initialSupplyItems);
  const [alerts, setAlerts] = useState<NotificationAlert[]>(initialAlerts);
  const [loveScoreData, setLoveScoreData] = useState<LoveScoreBreakdown>(initialLoveScore);
  const [settings, setSettings] = useState<UserSettings>(defaultSettings);

  const [aiInsights, setAiInsights] = useState<string[]>([
    '오늘 날씨가 다소 건조합니다. 산책 후 발바닥 수분 보습 밤을 발라주시면 습진 예방에 도움이 됩니다.',
    '버디의 사랑 지수가 90점이에요! 지능형 노즈워크 파즐 토이를 함께하면 스트레스 해소 효과가 뛰어납니다.',
    '심장사상충 예방약 투여 예정일이 3일 남았습니다. 미리 일정을 체크해 주세요!'
  ]);
  const [isLoadingInsights, setIsLoadingInsights] = useState<boolean>(false);

  // Modals
  const [showOnboarding, setShowOnboarding] = useState<boolean>(false);
  const [showVetModal, setShowVetModal] = useState<boolean>(false);

  // Unread Alert Count
  const unreadAlertCount = alerts.filter((a) => !a.isRead).length;

  // Toggle Care Task Completion
  const handleToggleTask = (taskId: string) => {
    setCareTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          const nextCompleted = !t.completed;
          const nextCount = nextCompleted ? t.targetCount : 0;
          return { ...t, completed: nextCompleted, currentCount: nextCount };
        }
        return t;
      })
    );

    // Dynamic Love Score Boost
    setLoveScoreData((prev) => {
      const newScore = Math.min(100, prev.totalScore + 1);
      return { ...prev, totalScore: newScore };
    });
  };

  // Add Log
  const handleAddLog = (log: HealthLog) => {
    setHealthLogs((prev) => [log, ...prev]);
  };

  // Add Scan Record
  const handleAddScanRecord = (record: AIScanRecord) => {
    setScanRecords((prev) => [record, ...prev]);
  };

  // Update Supply Quantity
  const handleUpdateSupplyQty = (id: string, newQty: number) => {
    setSupplies((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const days = Math.round(newQty / (item.dailyConsumption * item.correctionFactorK));
          return {
            ...item,
            currentQuantity: newQty,
            estimatedDepletionDays: days,
          };
        }
        return item;
      })
    );
  };

  // Add New Supply
  const handleAddSupply = (item: SupplyItem) => {
    setSupplies((prev) => [item, ...prev]);
  };

  // Mark Alert Read
  const handleMarkAlertRead = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, isRead: true } : a))
    );
  };

  // Clear Alerts
  const handleClearAlerts = () => {
    setAlerts((prev) => prev.map((a) => ({ ...a, isRead: true })));
  };

  // Refresh AI Insights via API
  const handleRefreshInsights = async () => {
    setIsLoadingInsights(true);
    try {
      const res = await fetch('/api/ai-insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          petName: petProfile.name,
          breed: petProfile.breed,
          tone: settings.aiTone,
          loveScore: loveScoreData.totalScore,
        }),
      });
      const data = await res.json();
      if (data.success && data.insights) {
        setAiInsights(data.insights);
      }
    } catch (err) {
      console.error('Insights refresh failed:', err);
    } finally {
      setIsLoadingInsights(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100/70 font-sans text-slate-800 flex antialiased">
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        petProfile={petProfile}
        unreadAlertCount={unreadAlertCount}
        onOpenNewScan={() => setActiveTab('scan')}
        onOpenOnboarding={() => setShowOnboarding(true)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Top Header */}
        <Header
          petProfile={petProfile}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          unreadAlertCount={unreadAlertCount}
          loveScore={loveScoreData.totalScore}
          onOpenNewScan={() => setActiveTab('scan')}
          onOpenVetModal={() => setShowVetModal(true)}
        />

        {/* Tab View Switcher */}
        <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">
          {activeTab === 'home' && (
            <HomeDashboard
              petProfile={petProfile}
              careTasks={careTasks}
              onToggleTask={handleToggleTask}
              healthLogs={healthLogs}
              scanRecords={scanRecords}
              loveScoreData={loveScoreData}
              aiInsights={aiInsights}
              isLoadingInsights={isLoadingInsights}
              onRefreshInsights={handleRefreshInsights}
              onOpenNewScan={() => setActiveTab('scan')}
              onOpenAddLog={() => setActiveTab('logs')}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === 'scan' && (
            <AIScanView
              petProfile={petProfile}
              scanRecords={scanRecords}
              onAddScanRecord={handleAddScanRecord}
              onOpenVetModal={() => setShowVetModal(true)}
            />
          )}

          {activeTab === 'logs' && (
            <HealthLogsView
              petProfile={petProfile}
              logs={healthLogs}
              onAddLog={handleAddLog}
            />
          )}

          {activeTab === 'reports' && (
            <HealthReportsView
              petProfile={petProfile}
              loveScoreData={loveScoreData}
            />
          )}

          {activeTab === 'supplies' && (
            <SupplyMgmtView
              petProfile={petProfile}
              supplies={supplies}
              onUpdateSupplyQuantity={handleUpdateSupplyQty}
              onAddSupply={handleAddSupply}
            />
          )}

          {activeTab === 'alerts' && (
            <AlertCenterView
              alerts={alerts}
              onMarkRead={handleMarkAlertRead}
              onClearAlerts={handleClearAlerts}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsView
              petProfile={petProfile}
              settings={settings}
              onUpdateSettings={setSettings}
              onUpdatePetProfile={setPetProfile}
            />
          )}

          {activeTab === 'admin' && (
            <BackofficeAdminView
              scans={scanRecords}
              supplies={supplies}
              onReviewScan={(scanId, notes) => {
                setScanRecords((prev) =>
                  prev.map((s) => (s.id === scanId ? { ...s, summary: `${s.summary} (수의사 확인: ${notes})` } : s))
                );
              }}
            />
          )}
        </main>
      </div>

      {/* Onboarding Wizard Modal */}
      <OnboardingModal
        isOpen={showOnboarding}
        onClose={() => setShowOnboarding(false)}
        onComplete={(newProfile) => {
          setPetProfile(newProfile);
          setShowOnboarding(false);
        }}
      />

      {/* Veterinary Connect Modal */}
      <VetConnectModal
        isOpen={showVetModal}
        onClose={() => setShowVetModal(false)}
        petProfile={petProfile}
      />
    </div>
  );
}
