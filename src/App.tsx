import { useCallback, useEffect, useState } from 'react';
import { MainMenu } from './components/MainMenu';
import { GameScreen } from './components/GameScreen';
import { HelpModal } from './components/HelpModal';
import { MISSIONS_BY_ID } from './data/missions';
import type { Progress } from './types';

const STORAGE_KEY = 'cephe-hatti-progress-v1';

function loadProgress(): Progress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const out: Progress = {};
    for (const [id, value] of Object.entries(parsed)) {
      if (!MISSIONS_BY_ID[id] || typeof value !== 'object' || value === null) continue;
      const v = value as { stars?: unknown; bestTime?: unknown };
      const stars = Math.max(1, Math.min(3, Math.floor(Number(v.stars) || 1)));
      const bestTime = Math.max(0, Number(v.bestTime) || 0);
      out[id] = { stars, bestTime };
    }
    return out;
  } catch {
    return {};
  }
}

export default function App() {
  const [progress, setProgress] = useState<Progress>(() => loadProgress());
  const [missionId, setMissionId] = useState<string | null>(null);
  const [showHelp, setShowHelp] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // The game still works when storage is blocked.
    }
  }, [progress]);

  const mission = missionId ? MISSIONS_BY_ID[missionId] ?? null : null;

  const handleComplete = useCallback((id: string, stars: number, time: number) => {
    setProgress((prev) => {
      const old = prev[id];
      if (!old) return { ...prev, [id]: { stars, bestTime: time } };
      return {
        ...prev,
        [id]: {
          stars: Math.max(old.stars, stars),
          bestTime: Math.min(old.bestTime, time),
        },
      };
    });
  }, []);

  const handleStart = useCallback((id: string) => {
    setMissionId(id);
    window.scrollTo(0, 0);
  }, []);

  const handleExit = useCallback(() => {
    setMissionId(null);
    setShowHelp(false);
    window.scrollTo(0, 0);
  }, []);

  const handleNextMission = useCallback((id: string) => {
    setMissionId(id);
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {mission ? (
        <GameScreen
          key={mission.id}
          mission={mission}
          onComplete={handleComplete}
          onExit={handleExit}
          onNextMission={handleNextMission}
        />
      ) : (
        <MainMenu
          progress={progress}
          onStartMission={handleStart}
          onOpenHelp={() => setShowHelp(true)}
        />
      )}
      {showHelp && !mission && <HelpModal onClose={() => setShowHelp(false)} />}
    </>
  );
}
