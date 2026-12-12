import { useRef, useState } from 'react';
import { Check, ChevronDown, Copy, Info, Wand2 } from 'lucide-react';
import { GoldButton, PremiumCard } from '@/packages/ui';

export type RoomVibe = 'Relaxat' | 'Intens' | 'Joc de rol';

const ROOM_VIBES: RoomVibe[] = ['Relaxat', 'Intens', 'Joc de rol'];

const HOOK_TITLES_BY_VIBE: Record<RoomVibe, string[]> = {
  Relaxat: [
    "Can't sleep? Let me keep you company 😈 [New Show]",
    'Cozy wine night & deep conversation — come unwind with me ✨',
    'Late night chill & sweet teasing? Step into my suite 🥂',
  ],
  Intens: [
    'Can you handle 100% of my attention tonight? 🔥 [VIP Goal]',
    'No rules, just pure chemistry — ready to play? 😈 [Interactive]',
    'High tension & fast surprises right now ⚡ Join my private',
  ],
  'Joc de rol': [
    'Your private CEO is working overtime tonight... 👠 [Roleplay]',
    'Late night hotel check-in? Tell me your secret fantasy 🔑✨',
    'Strict teacher or sweet temptation? You decide tonight 🖤 [RP]',
  ],
};

async function copyText(text: string): Promise<void> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Fallback pentru medii cu restricții clipboard
    }
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

export default function HookGenerator() {
  const [selectedVibe, setSelectedVibe] = useState<RoomVibe>('Relaxat');
  const [titleIndex, setTitleIndex] = useState<number>(0);
  const [generatedTitle, setGeneratedTitle] = useState<string>(
    HOOK_TITLES_BY_VIBE.Relaxat[0]
  );
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const copyTimerRef = useRef<number | null>(null);

  const handleGenerateTitle = async () => {
    setIsGenerating(true);
    setIsCopied(false);

    await new Promise((resolve) => setTimeout(resolve, 260));
    const pool = HOOK_TITLES_BY_VIBE[selectedVibe];
    const nextIdx = (titleIndex + 1) % pool.length;
    setTitleIndex(nextIdx);
    setGeneratedTitle(pool[nextIdx]);
    setIsGenerating(false);
  };

  const handleVibeChange = (vibe: RoomVibe) => {
    setSelectedVibe(vibe);
    setTitleIndex(0);
    setGeneratedTitle(HOOK_TITLES_BY_VIBE[vibe][0]);
    setIsCopied(false);
  };

  const handleCopyTitle = async () => {
    await copyText(generatedTitle);
    setIsCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setIsCopied(false);
      copyTimerRef.current = null;
    }, 1200);
  };

  return (
    <PremiumCard padding="md" className="space-y-5">
      <div className="space-y-1 border-b border-[#2A2A2A] pb-4">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#D4AF37]">
          Conversie Trafic Cameră
        </p>
        <h2 className="font-display text-2xl font-semibold text-[#F5F5F5]">
          Optimizator Titlu Cameră (Hook Generator)
        </h2>
      </div>

      {/* Dropdown Vibe-ul Camerei */}
      <div className="space-y-2">
        <label
          htmlFor="room-vibe-select"
          className="block text-xs font-medium text-[#A3A3A3]"
        >
          Vibe-ul Camerei
        </label>
        <div className="relative">
          <select
            id="room-vibe-select"
            value={selectedVibe}
            onChange={(e) => handleVibeChange(e.target.value as RoomVibe)}
            className="h-12 w-full appearance-none rounded-lg border border-[#2A2A2A] bg-[#0B0B0B] px-4 pr-10 text-sm text-[#F5F5F5] transition-colors hover:border-[#3A3A3A] focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/25 cursor-pointer"
          >
            {ROOM_VIBES.map((vibe) => (
              <option key={vibe} value={vibe} className="bg-[#141414]">
                {vibe}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A3A3A3]"
          />
        </div>
      </div>

      {/* Buton mare Generează Titlu Optimizat */}
      <div className="space-y-2">
        <GoldButton
          size="lg"
          fullWidth
          isLoading={isGenerating}
          onClick={() => void handleGenerateTitle()}
          icon={<Wand2 className="h-4 w-4" aria-hidden="true" />}
        >
          Generează Titlu Optimizat
        </GoldButton>

        <p className="flex items-center gap-1.5 text-xs text-[#A3A3A3]">
          <Info className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
          <span>
            Titlurile cu emoji și întrebări cresc rata de click cu 35%.
          </span>
        </p>
      </div>

      {/* Zona de rezultat + Buton Copy Title */}
      <div className="space-y-2 rounded-xl border border-[#2A2A2A] bg-[#0B0B0B] p-4">
        <span className="block text-[11px] font-medium uppercase tracking-wider text-[#A3A3A3]">
          Titlu generat ({selectedVibe})
        </span>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm sm:text-base font-medium leading-relaxed text-[#F5F5F5]">
            {generatedTitle}
          </p>

          <button
            type="button"
            onClick={() => void handleCopyTitle()}
            className={[
              'inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap',
              isCopied
                ? 'border-[#10B981] bg-[#10B981] text-[#0A0A0A]'
                : 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A0A0A]',
            ].join(' ')}
          >
            {isCopied ? (
              <>
                <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                <span>Copiat!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy Title</span>
              </>
            )}
          </button>
        </div>
      </div>
    </PremiumCard>
  );
}
