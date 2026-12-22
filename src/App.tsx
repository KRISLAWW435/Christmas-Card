import { useEffect, useState } from 'react';
import { FinalView } from './components/FinalView';
import { HomeView } from './components/HomeView';
import { ProgressTracker, ScreenRoute } from './components/ProgressTracker';
import { StageFourView } from './components/StageFourView';
import { StageOneView } from './components/StageOneView';
import { StageThreeView } from './components/StageThreeView';
import { StageTwoView } from './components/StageTwoView';
import { TopNav } from './components/TopNav';
import { MISSION_STAGES } from './data/missionData';

const STORAGE_COMPLETED_KEY = 'design_lab_completed_stages_v1';
const STORAGE_ROUTE_KEY = 'design_lab_current_route_v1';
const STORAGE_FINISHED_KEY = 'design_lab_mission_finished_v1';

const VALID_ROUTES: ScreenRoute[] = [
  'home',
  'stage-1',
  'stage-2',
  'stage-3',
  'stage-4',
  'final',
];

export default function App() {
  const [completedStages, setCompletedStages] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_COMPLETED_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter(
            (id): id is number =>
              typeof id === 'number' && id >= 1 && id <= MISSION_STAGES.length
          );
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [missionFinished, setMissionFinished] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_FINISHED_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [showAwardCeremony, setShowAwardCeremony] = useState<boolean>(false);

  const [currentRoute, setCurrentRoute] = useState<ScreenRoute>(() => {
    try {
      const savedRoute = localStorage.getItem(STORAGE_ROUTE_KEY) as ScreenRoute | null;
      const finished = localStorage.getItem(STORAGE_FINISHED_KEY) === 'true';
      if (savedRoute && VALID_ROUTES.includes(savedRoute)) {
        if (savedRoute === 'final' && !finished) {
          return 'stage-4';
        }
        return savedRoute;
      }
    } catch {
      // Ignore storage read errors
    }
    return 'home';
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify(completedStages));
    } catch {
      // Ignore storage write errors
    }
  }, [completedStages]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FINISHED_KEY, String(missionFinished));
    } catch {
      // Ignore storage write errors
    }
  }, [missionFinished]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ROUTE_KEY, currentRoute);
    } catch {
      // Ignore storage write errors
    }
  }, [currentRoute]);

  const navigateTo = (route: ScreenRoute) => {
    if (route === 'final' && !missionFinished) {
      setCurrentRoute('stage-4');
    } else {
      setCurrentRoute(route);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleStageCompletion = (stageId: number) => {
    setCompletedStages((prev) =>
      prev.includes(stageId)
        ? prev.filter((id) => id !== stageId)
        : [...prev, stageId].sort((a, b) => a - b)
    );
  };

  const handleStartMission = () => {
    const firstIncomplete = MISSION_STAGES.find(
      (stage) => !completedStages.includes(stage.id)
    );
    if (firstIncomplete) {
      navigateTo(`stage-${firstIncomplete.id}` as ScreenRoute);
    } else {
      navigateTo('stage-1');
    }
  };

  const handleCompleteMission = () => {
    setCompletedStages(MISSION_STAGES.map((stage) => stage.id));
    setMissionFinished(true);
    setShowAwardCeremony(true);
    setCurrentRoute('final');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetMission = () => {
    setCompletedStages([]);
    setMissionFinished(false);
    setShowAwardCeremony(false);
    setCurrentRoute('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeStageNumber = currentRoute.startsWith('stage-')
    ? Number(currentRoute.replace('stage-', ''))
    : null;

  const activeStage = activeStageNumber
    ? MISSION_STAGES.find((s) => s.id === activeStageNumber) ?? null
    : null;

  return (
    <div className="min-h-screen flex flex-col">
      <TopNav
        currentRoute={currentRoute}
        missionFinished={missionFinished}
        onNavigate={navigateTo}
      />

      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* Persistent Progress Tracker across screens */}
        <ProgressTracker
          stages={MISSION_STAGES}
          completedStages={completedStages}
          currentRoute={currentRoute}
          onNavigate={navigateTo}
        />

        {currentRoute === 'home' && (
          <HomeView
            completedStages={completedStages}
            missionFinished={missionFinished}
            onStartMission={handleStartMission}
            onNavigate={navigateTo}
          />
        )}

        {activeStage && activeStage.id === 1 && (
          <StageOneView
            stage={activeStage}
            totalStages={MISSION_STAGES.length}
            isCompleted={completedStages.includes(activeStage.id)}
            onToggleComplete={toggleStageCompletion}
            onPrev={() => navigateTo('home')}
            onNext={() => navigateTo('stage-2')}
            onGoHome={() => navigateTo('home')}
          />
        )}

        {activeStage && activeStage.id === 2 && (
          <StageTwoView
            stage={activeStage}
            totalStages={MISSION_STAGES.length}
            isCompleted={completedStages.includes(activeStage.id)}
            onToggleComplete={toggleStageCompletion}
            onPrev={() => navigateTo('stage-1')}
            onNext={() => navigateTo('stage-3')}
            onGoHome={() => navigateTo('home')}
          />
        )}

        {activeStage && activeStage.id === 3 && (
          <StageThreeView
            stage={activeStage}
            totalStages={MISSION_STAGES.length}
            isCompleted={completedStages.includes(activeStage.id)}
            onToggleComplete={toggleStageCompletion}
            onPrev={() => navigateTo('stage-2')}
            onNext={() => navigateTo('stage-4')}
            onGoHome={() => navigateTo('home')}
          />
        )}

        {activeStage && activeStage.id === 4 && (
          <StageFourView
            stage={activeStage}
            totalStages={MISSION_STAGES.length}
            isCompleted={completedStages.includes(activeStage.id)}
            onToggleComplete={toggleStageCompletion}
            onPrev={() => navigateTo('stage-3')}
            onCompleteMission={handleCompleteMission}
            onGoHome={() => navigateTo('home')}
          />
        )}

        {currentRoute === 'final' && missionFinished && (
          <FinalView
            completedStages={completedStages}
            showAwardCeremony={showAwardCeremony}
            onCloseAwardCeremony={() => setShowAwardCeremony(false)}
            onReplayAwardCeremony={() => setShowAwardCeremony(true)}
            onNavigate={navigateTo}
            onToggleStage={toggleStageCompletion}
            onResetMission={handleResetMission}
          />
        )}
      </main>

      <footer className="border-t border-[#0e383a]/12 bg-[#efe5d5]/70 mt-8">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[#4b5d5f]">
          <div className="flex items-center gap-2">
            <span className="font-display font-semibold text-[#0b2e30]">
              DESIGN LAB
            </span>
            <span aria-hidden="true">·</span>
            <span>Академия цифровой магии</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="hover:text-[#0b2e30] transition-colors"
            >
              Главная
            </button>
            <button
              type="button"
              onClick={() => navigateTo(missionFinished ? 'final' : 'stage-4')}
              className="hover:text-[#0b2e30] transition-colors"
            >
              {missionFinished ? 'Финал миссии' : 'Этап 04'}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
