import { useState } from 'react';
import {
  BatteryCharging,
  BatteryMedium,
  Flame,
  Lightbulb,
  RotateCcw,
  Trophy,
} from 'lucide-react';
import { PremiumCard } from '@/packages/ui';

export interface ShiftGamificationProps {
  initialCurrentUsd?: number;
  targetUsd?: number;
  energyPercent?: number;
}

export default function ShiftGamification({
  initialCurrentUsd = 340,
  targetUsd = 500,
  energyPercent = 75,
}: ShiftGamificationProps) {
  const [currentUsd, setCurrentUsd] = useState<number>(initialCurrentUsd);

  const rawPercent = Math.round((currentUsd / targetUsd) * 100);
  const clampedPercent = Math.min(100, Math.max(0, rawPercent));
  const isGoalReached = clampedPercent >= 100;

  return (
    <PremiumCard
      padding="sm"
      className={[
        'space-y-4 transition-colors duration-300',
        isGoalReached ? 'border-[#D4AF37]/60' : 'border-[#2A2A2A]',
      ].join(' ')}
    >
      {/* Header Widget */}
      <div className="flex items-center justify-between gap-3 border-b border-[#2A2A2A] pb-3">
        <div className="flex items-center gap-2">
          {isGoalReached ? (
            <Trophy className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
          ) : (
            <Flame className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
          )}
          <h2 className="text-sm font-semibold text-[#F5F5F5]">
            Obiectivele Turei
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          {!isGoalReached ? (
            <button
              type="button"
              onClick={() =>
                setCurrentUsd((prev) => Math.min(targetUsd, prev + 80))
              }
              className="rounded border border-[#2A2A2A] bg-[#0E0E0E] px-2 py-0.5 font-mono text-[11px] tabular-nums text-[#A3A3A3] transition-colors hover:border-[#D4AF37]/50 hover:text-[#D4AF37] cursor-pointer"
            >
              +$80 test
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setCurrentUsd(initialCurrentUsd)}
              aria-label="Resetează obiectivul la valoarea inițială"
              className="inline-flex items-center gap-1 rounded border border-[#2A2A2A] bg-[#0E0E0E] px-2 py-0.5 text-[11px] text-[#A3A3A3] transition-colors hover:border-[#D4AF37]/50 hover:text-[#F5F5F5] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Progres Bonus Zilnic */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="text-[#A3A3A3]">Progres Bonus Zilnic</span>
          <span
            className={[
              'inline-flex items-center gap-1.5 font-mono font-semibold tabular-nums',
              isGoalReached ? 'text-[#D4AF37]' : 'text-[#F5F5F5]',
            ].join(' ')}
          >
            {isGoalReached && (
              <Trophy className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
            )}
            <span>
              ${currentUsd} / ${targetUsd} ({clampedPercent}%)
            </span>
          </span>
        </div>

        <div
          role="progressbar"
          aria-valuenow={clampedPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progres Bonus Zilnic"
          className="h-2.5 w-full overflow-hidden rounded-full bg-[#222222]"
        >
          <div
            className={[
              'h-full rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
              isGoalReached
                ? 'bg-[#D4AF37] shadow-[0_0_14px_rgba(212,175,55,0.65)]'
                : 'bg-gradient-to-r from-[#8E7221] via-[#B5952F] to-[#D4AF37]',
            ].join(' ')}
            style={{ width: `${clampedPercent}%` }}
          />
        </div>
      </div>

      {/* Energy Tracker & Sfat Ecosistem AI */}
      <div className="space-y-2 rounded-lg border border-[#2A2A2A] bg-[#0D0D0D] p-3">
        <div className="flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#F5F5F5]">
            {energyPercent >= 70 ? (
              <BatteryCharging className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
            ) : (
              <BatteryMedium className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
            )}
            <span>Baterie / Energie</span>
          </span>
          <span className="font-mono font-semibold tabular-nums text-[#D4AF37]">
            Energie: {energyPercent}%
          </span>
        </div>

        <p className="flex items-start gap-2 text-xs leading-relaxed text-[#A3A3A3]">
          <Lightbulb
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF37]"
            aria-hidden="true"
          />
          <span>
            Ești online de 3h. Sugestie: Fă o pauză de 5 min și schimbă lumina pe &apos;Warm&apos;.
          </span>
        </p>
      </div>
    </PremiumCard>
  );
}
