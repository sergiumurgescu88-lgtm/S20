import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import {
  AlertCircle,
  CalendarClock,
  Check,
  Copy,
  Crown,
  Gem,
  Heart,
  RefreshCw,
  Target,
  UserCheck,
  Wallet,
  Wand2,
  Zap,
} from 'lucide-react';
import {
  fetchEcosistemSuggestions,
  type EcosistemGenerateResponse,
  type ModelVibe,
} from '@/apps/api/ecosistemClient';
import ShiftGamification from '@/apps/main-hub/src/components/ShiftGamification';
import HookGenerator from '@/apps/main-hub/src/components/HookGenerator';

export interface FanDossierProfile {
  statusBadge: string;
  preferences: string;
  personalContext: string;
  spendingHistory: string;
  triggerInsight: string;
}

export interface IncomingMemberMessage {
  id: string;
  sender: string;
  text: string;
  receivedAt: string;
  dossier: FanDossierProfile;
}

export interface UpsellTriggerAction {
  id: 'ppv' | 'goal';
  label: string;
  copyText: string;
  icon: 'gem' | 'target';
}

const UPSELL_TRIGGERS: UpsellTriggerAction[] = [
  {
    id: 'ppv',
    label: '💎 Sugerează PPV (50 tokeni)',
    copyText:
      "I made a special video just for you, unlock it to see what I'm wearing under this...",
    icon: 'gem',
  },
  {
    id: 'goal',
    label: '🎯 Cere un Goal (200$)',
    copyText:
      "If we hit 200 tokens in the next 5 mins, I'll take off my silk robe...",
    icon: 'target',
  },
];

const MEMBER_MESSAGES: IncomingMemberMessage[] = [
  {
    id: 'msg-1',
    sender: 'Daniel_VIP92',
    text: 'Hey gorgeous, how is your night going? Are you free for something private?',
    receivedAt: 'Acum',
    dossier: {
      statusBadge: '🐋 High Spender',
      preferences: 'Îi plac picioarele, dominare ușoară',
      personalContext: 'Soția e în deplasare, online marțea și joia',
      spendingHistory: 'A cheltuit 500$ luna trecută',
      triggerInsight:
        'A întrebat direct de o sesiune privată. Moment ideal pentru un PPV teaser de 50 tokeni sau lansarea unui Goal rapid.',
    },
  },
  {
    id: 'msg-2',
    sender: 'Marcus_LDN',
    text: 'You look amazing tonight. What do I need to do to see more of you?',
    receivedAt: 'Acum 1 min',
    dossier: {
      statusBadge: '🐋 High Spender',
      preferences: 'Complimente directe, lenjerie de mătase, roleplay VIP',
      personalContext: 'Executiv din Londra, intră regulat după ora 23:00',
      spendingHistory: 'A cheltuit 1.250$ în ultimele 30 de zile',
      triggerInsight:
        'Caută escaladare vizuală imediată. Folosește declanșatorul PPV sau propune un Goal de 200$.',
    },
  },
  {
    id: 'msg-3',
    sender: 'Alex_TX',
    text: 'I only have 10 minutes left, make it worth my while',
    receivedAt: 'Acum 2 min',
    dossier: {
      statusBadge: '🐋 High Spender',
      preferences: 'Sesiuni scurte și intense, reacție rapidă la provocări',
      personalContext: 'Călătorește frecvent în interes de serviciu',
      spendingHistory: 'A cheltuit 740$ luna trecută',
      triggerInsight:
        'Fereastră de timp limitată (10 min) — conversie ridicată pe Goal urgent de 5 minute.',
    },
  },
  {
    id: 'msg-4',
    sender: 'Chris_NYC',
    text: 'Can we talk somewhere quiet? I had a crazy day at work',
    receivedAt: 'Acum 4 min',
    dossier: {
      statusBadge: '🐋 High Spender',
      preferences: 'Conversație GFE caldă, atenție exclusivă în cameră privată',
      personalContext: 'Lucrează în finanțe, preferă seri relaxate',
      spendingHistory: 'A cheltuit 620$ luna trecută',
      triggerInsight:
        'Stare de stres după muncă — combină răspunsul calm cu un video PPV exclusiv de relaxare.',
    },
  },
];

const VIBES: ModelVibe[] = ['Friendly', 'Seductive', 'Dominant'];

async function copyToClipboard(text: string): Promise<void> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Fallback dacă permisiunea clipboard este restricționată în iframe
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

export interface EcosistemCockpitProps {
  onFinishShift?: () => void;
}

export default function EcosistemCockpit({
  onFinishShift,
}: EcosistemCockpitProps) {
  const [cockpitTab, setCockpitTab] = useState<'chat' | 'tools'>('chat');
  const [activeVibe, setActiveVibe] = useState<ModelVibe>('Seductive');
  const [messageIndex, setMessageIndex] = useState<number>(0);
  const [data, setData] = useState<EcosistemGenerateResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [triggeredUpsellId, setTriggeredUpsellId] = useState<'ppv' | 'goal' | null>(
    null
  );

  const resetTimerRef = useRef<number | null>(null);
  const upsellTimerRef = useRef<number | null>(null);
  const currentMessage = MEMBER_MESSAGES[messageIndex];

  const loadSuggestions = useCallback(
    async (messageText: string, vibe: ModelVibe) => {
      setIsLoading(true);
      setError(null);
      setCopiedIndex(null);

      try {
        const result = await fetchEcosistemSuggestions({
          member_message: messageText,
          model_vibe: vibe,
        });
        setData(result);
      } catch {
        setError('Nu am putut genera sugestiile Ecosistem AI. Încearcă din nou.');
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    void loadSuggestions(currentMessage.text, activeVibe);
  }, [currentMessage.text, activeVibe, loadSuggestions]);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
      if (upsellTimerRef.current !== null) {
        window.clearTimeout(upsellTimerRef.current);
      }
    };
  }, []);

  const handleCopySuggestion = async (text: string, index: number) => {
    await copyToClipboard(text);
    setCopiedIndex(index);

    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }

    resetTimerRef.current = window.setTimeout(() => {
      setCopiedIndex(null);
      resetTimerRef.current = null;
    }, 1000);
  };

  const handleTriggerUpsell = async (trigger: UpsellTriggerAction) => {
    await copyToClipboard(trigger.copyText);
    setTriggeredUpsellId(trigger.id);

    if (upsellTimerRef.current !== null) {
      window.clearTimeout(upsellTimerRef.current);
    }

    upsellTimerRef.current = window.setTimeout(() => {
      setTriggeredUpsellId(null);
      upsellTimerRef.current = null;
    }, 1000);
  };

  const handleNextMessage = () => {
    setMessageIndex((prev) => (prev + 1) % MEMBER_MESSAGES.length);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[calc(100vh-8rem)] bg-[#0A0A0A] px-6 py-10 text-[#F5F5F5] lg:px-10 lg:py-12">
        <div className="mx-auto max-w-[1360px] space-y-6">
          {/* Header Cockpit */}
          <div className="flex flex-col gap-4 border-b border-[#2A2A2A] pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#D4AF37]">
                Studio20 Ecosistem · Zero Typing
              </p>
              <h1 className="font-display text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
                Ecosistem Cockpit
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
              <div
                role="tablist"
                aria-label="Secțiuni Ecosistem Cockpit"
                className="inline-flex items-center gap-1 rounded-lg border border-[#2A2A2A] bg-[#141414] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={cockpitTab === 'chat'}
                  onClick={() => setCockpitTab('chat')}
                  className={[
                    'rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap',
                    cockpitTab === 'chat'
                      ? 'bg-[#D4AF37] text-[#0A0A0A] font-semibold'
                      : 'text-[#A3A3A3] hover:text-[#F5F5F5]',
                  ].join(' ')}
                >
                  Chat &amp; Fan Dossier
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={cockpitTab === 'tools'}
                  onClick={() => setCockpitTab('tools')}
                  className={[
                    'rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap',
                    cockpitTab === 'tools'
                      ? 'bg-[#D4AF37] text-[#0A0A0A] font-semibold'
                      : 'text-[#A3A3A3] hover:text-[#F5F5F5]',
                  ].join(' ')}
                >
                  Obiective &amp; Hook Generator
                </button>
              </div>

              {cockpitTab === 'chat' && (
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={handleNextMessage}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#D4AF37] bg-transparent px-4 text-xs font-medium text-[#D4AF37] transition-colors hover:bg-[#D4AF37]/10 disabled:opacity-50 cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Simulează mesaj următor</span>
                </button>
              )}

              {onFinishShift && (
                <button
                  type="button"
                  onClick={onFinishShift}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#2A2A2A] bg-[#141414] px-4 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#D4AF37]/60 hover:text-[#D4AF37] cursor-pointer"
                >
                  <span>Deconectare &amp; Briefing</span>
                </button>
              )}
            </div>
          </div>

          {cockpitTab === 'tools' ? (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <ShiftGamification />
              </div>
              <div className="lg:col-span-7">
                <HookGenerator />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start">
            {/* COLOANELE 1 & 2: ZERO TYPING */}
            <div className="space-y-5 lg:col-span-2">
              {/* Vibe Selector */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-xs text-[#A3A3A3]">
                  <Wand2 className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>Alege tonul (Vibe Selector):</span>
                </div>

                <div
                  role="radiogroup"
                  aria-label="Vibe Selector"
                  className="flex flex-wrap items-center gap-2.5"
                >
                  {VIBES.map((vibe) => {
                    const isActive = activeVibe === vibe;
                    return (
                      <button
                        key={vibe}
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        disabled={isLoading}
                        onClick={() => setActiveVibe(vibe)}
                        className={[
                          'rounded-full px-5 py-2 text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0',
                          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]',
                          'disabled:opacity-60 disabled:cursor-not-allowed',
                          isActive
                            ? 'border border-[#D4AF37] bg-[#D4AF37] text-[#0A0A0A] font-semibold shadow-[0_6px_20px_-6px_rgba(212,175,55,0.45)]'
                            : 'border border-[#D4AF37] bg-transparent text-[#D4AF37] hover:bg-[#D4AF37]/10',
                        ].join(' ')}
                      >
                        {vibe}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Card Principal Mesaj Tradus + 3 Sugestii AI */}
              <div className="rounded-2xl border border-[#2A2A2A] bg-[#141414] p-6 sm:p-8 space-y-6 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.9)]">
                {/* Mesajul Membrului (tradus automat în română - mic, gri #A3A3A3) */}
                <div className="space-y-3 border-b border-[#2A2A2A] pb-6">
                  <div className="flex items-center justify-between text-xs text-[#A3A3A3]">
                    <span>
                      Membru activ:{' '}
                      <strong className="font-medium text-[#F5F5F5]">
                        {currentMessage.sender}
                      </strong>
                    </span>
                    <span>{currentMessage.receivedAt}</span>
                  </div>

                  <p className="text-base font-medium leading-relaxed text-[#F5F5F5]">
                    „{currentMessage.text}”
                  </p>

                  {isLoading ? (
                    <div
                      aria-label="Se încarcă traducerea"
                      className="h-4 w-3/4 rounded bg-[#222222] animate-pulse"
                    />
                  ) : error ? (
                    <div className="flex items-center justify-between gap-4 rounded-lg border border-[#EF4444]/40 bg-[#EF4444]/10 p-3 text-xs text-[#EF4444]">
                      <span className="flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {error}
                      </span>
                      <button
                        type="button"
                        onClick={() => void loadSuggestions(currentMessage.text, activeVibe)}
                        className="rounded border border-[#EF4444]/50 px-2.5 py-1 text-[#F5F5F5] hover:bg-[#EF4444]/20 cursor-pointer"
                      >
                        Reîncearcă
                      </button>
                    </div>
                  ) : (
                    <p className="text-xs sm:text-sm leading-relaxed text-[#A3A3A3]">
                      Traducere RO: {data?.translation_ro}
                    </p>
                  )}

                  {!isLoading && data?.action_tip && (
                    <div className="flex items-center gap-2 rounded-lg border border-[#D4AF37]/30 bg-[#0D0D0D] px-3.5 py-2 text-xs text-[#F5F5F5]">
                      <Zap className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                      <span>
                        <strong className="text-[#D4AF37]">Sugestie Ecosistem AI:</strong>{' '}
                        {data.action_tip}
                      </span>
                    </div>
                  )}
                </div>

                {/* 3 Sugestii AI Stivuite Vertical */}
                <div className="space-y-3" aria-live="polite">
                  <div className="flex items-center justify-between text-xs text-[#A3A3A3]">
                    <span>Apasă pe un răspuns pentru copiere instantanee</span>
                    <span className="font-mono text-[#D4AF37]">Vibe: {activeVibe}</span>
                  </div>

                  {isLoading ? (
                    <div className="space-y-3">
                      {[0, 1, 2].map((slot) => (
                        <div
                          key={slot}
                          className="flex min-h-[78px] w-full items-center justify-between rounded-xl border border-[#2A2A2A] bg-[#0E0E0E] px-5 py-4"
                        >
                          <div className="w-full space-y-2 pr-6">
                            <div className="h-4 w-5/6 rounded bg-[#222222] animate-pulse" />
                            <div className="h-3.5 w-1/2 rounded bg-[#1B1B1B] animate-pulse" />
                          </div>
                          <div className="h-9 w-9 shrink-0 rounded-lg bg-[#222222] animate-pulse" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      {data?.suggestions.map((replyText, idx) => {
                        const isCopied = copiedIndex === idx;

                        return (
                          <motion.button
                            key={`${currentMessage.id}-${activeVibe}-${idx}`}
                            type="button"
                            onClick={() => void handleCopySuggestion(replyText, idx)}
                            initial={false}
                            animate={{
                              backgroundColor: isCopied ? '#D4AF37' : '#0E0E0E',
                              borderColor: isCopied ? '#D4AF37' : '#2A2A2A',
                              color: isCopied ? '#0A0A0A' : '#F5F5F5',
                              scale: isCopied ? 1.005 : 1,
                            }}
                            whileHover={
                              isCopied
                                ? undefined
                                : { borderColor: 'rgba(212, 175, 55, 0.6)' }
                            }
                            whileTap={{ scale: 0.99 }}
                            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            className="w-full min-h-[78px] rounded-xl border px-5 py-4 text-left flex items-center justify-between gap-5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
                          >
                            <div className="space-y-1">
                              <span
                                className={[
                                  'block font-mono text-[11px] tabular-nums transition-colors duration-200',
                                  isCopied
                                    ? 'text-[#0A0A0A]/80 font-semibold'
                                    : 'text-[#A3A3A3]',
                                ].join(' ')}
                              >
                                Răspuns 0{idx + 1}
                              </span>
                              <span className="block text-sm sm:text-base font-medium leading-relaxed">
                                {replyText}
                              </span>
                            </div>

                            <span
                              className={[
                                'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200',
                                isCopied
                                  ? 'border-[#0A0A0A]/25 bg-[#0A0A0A]/10 text-[#0A0A0A]'
                                  : 'border-[#2A2A2A] bg-[#141414] text-[#D4AF37]',
                              ].join(' ')}
                            >
                              <AnimatePresence mode="wait" initial={false}>
                                {isCopied ? (
                                  <motion.span
                                    key="check-icon"
                                    initial={{ opacity: 0, scale: 0.6, rotate: -15 }}
                                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                    exit={{ opacity: 0, scale: 0.6 }}
                                    transition={{ duration: 0.16 }}
                                    className="inline-flex items-center justify-center"
                                  >
                                    <Check
                                      className="h-5 w-5 stroke-[2.5]"
                                      aria-hidden="true"
                                    />
                                  </motion.span>
                                ) : (
                                  <motion.span
                                    key="copy-icon"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    transition={{ duration: 0.16 }}
                                    className="inline-flex items-center justify-center"
                                  >
                                    <Copy className="h-4 w-4" aria-hidden="true" />
                                  </motion.span>
                                )}
                              </AnimatePresence>
                            </span>
                          </motion.button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* COLOANA 3 (dreapta pe desktop, sub mesaj pe mobil): FAN DOSSIER + UPSELL TRIGGERS */}
            <aside className="space-y-6 lg:col-span-1">
              {/* SARCINA 1: FAN DOSSIER (CRM Inteligent) */}
              <motion.div
                key={currentMessage.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-[#D4AF37]/45 bg-[#141414] p-6 space-y-5 shadow-[0_16px_40px_-20px_rgba(212,175,55,0.18)]"
              >
                <div className="flex items-start justify-between gap-3 border-b border-[#2A2A2A] pb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#D4AF37]">
                      <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Fan Dossier</span>
                    </div>
                    <h2 className="font-display text-2xl font-semibold text-[#F5F5F5]">
                      {currentMessage.sender}
                    </h2>
                  </div>

                  {/* 1. Status: 🐋 High Spender (badge auriu) */}
                  <span className="inline-flex shrink-0 items-center rounded-full border border-[#D4AF37]/60 bg-[#D4AF37]/15 px-3 py-1 text-xs font-semibold text-[#D4AF37] whitespace-nowrap">
                    {currentMessage.dossier.statusBadge}
                  </span>
                </div>

                <div className="space-y-4">
                  {/* 2. Preferințe */}
                  <div className="flex items-start gap-3">
                    <Heart
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                      aria-hidden="true"
                    />
                    <div className="space-y-0.5">
                      <span className="block text-xs text-[#A3A3A3]">
                        Preferințe
                      </span>
                      <span className="block text-sm font-medium leading-snug text-[#F5F5F5]">
                        {currentMessage.dossier.preferences}
                      </span>
                    </div>
                  </div>

                  {/* 3. Context Personal */}
                  <div className="flex items-start gap-3">
                    <CalendarClock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                      aria-hidden="true"
                    />
                    <div className="space-y-0.5">
                      <span className="block text-xs text-[#A3A3A3]">
                        Context Personal
                      </span>
                      <span className="block text-sm font-medium leading-snug text-[#F5F5F5]">
                        {currentMessage.dossier.personalContext}
                      </span>
                    </div>
                  </div>

                  {/* 4. Istoric */}
                  <div className="flex items-start gap-3">
                    <Wallet
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                      aria-hidden="true"
                    />
                    <div className="space-y-0.5">
                      <span className="block text-xs text-[#A3A3A3]">
                        Istoric
                      </span>
                      <span className="block text-sm font-medium leading-snug text-[#F5F5F5]">
                        {currentMessage.dossier.spendingHistory}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* SARCINA 2: UPSELL TRIGGERS (Oportunități de Venit) */}
              <div className="rounded-2xl border border-[#2A2A2A] bg-[#141414] p-6 space-y-4">
                <div className="space-y-1.5 border-b border-[#2A2A2A] pb-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="flex items-center gap-2 text-base font-semibold text-[#F5F5F5]">
                      <Crown
                        className="h-4 w-4 text-[#D4AF37]"
                        aria-hidden="true"
                      />
                      <span>Oportunități de Venit</span>
                    </h2>
                    <span className="text-[11px] font-medium text-[#D4AF37]">
                      Ecosistem AI
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#A3A3A3]">
                    {currentMessage.dossier.triggerInsight}
                  </p>
                </div>

                {/* 2 Quick Actions */}
                <div className="space-y-3">
                  {UPSELL_TRIGGERS.map((trigger) => {
                    const isTriggered = triggeredUpsellId === trigger.id;
                    const IconComp = trigger.icon === 'gem' ? Gem : Target;

                    return (
                      <motion.button
                        key={trigger.id}
                        type="button"
                        onClick={() => void handleTriggerUpsell(trigger)}
                        initial={false}
                        animate={{
                          backgroundColor: isTriggered ? '#10B981' : '#0E0E0E',
                          borderColor: isTriggered ? '#10B981' : '#2A2A2A',
                          color: isTriggered ? '#0A0A0A' : '#F5F5F5',
                          scale: isTriggered ? 1.01 : 1,
                        }}
                        whileHover={
                          isTriggered
                            ? undefined
                            : { borderColor: 'rgba(212, 175, 55, 0.6)' }
                        }
                        whileTap={{ scale: 0.985 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className="w-full rounded-xl border p-4 text-left cursor-pointer space-y-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="flex items-center gap-2 text-sm font-semibold">
                            <IconComp
                              className={[
                                'h-4 w-4 shrink-0',
                                isTriggered ? 'text-[#0A0A0A]' : 'text-[#D4AF37]',
                              ].join(' ')}
                              aria-hidden="true"
                            />
                            <span>
                              {isTriggered ? 'Copiat și trimis!' : trigger.label}
                            </span>
                          </span>

                          <AnimatePresence mode="wait" initial={false}>
                            {isTriggered ? (
                              <motion.span
                                key="upsell-check"
                                initial={{ opacity: 0, scale: 0.6 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.6 }}
                                transition={{ duration: 0.15 }}
                              >
                                <Check className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                              </motion.span>
                            ) : (
                              <motion.span
                                key="upsell-copy"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                              >
                                <Copy
                                  className="h-3.5 w-3.5 text-[#A3A3A3]"
                                  aria-hidden="true"
                                />
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </div>

                        <p
                          className={[
                            'text-xs leading-relaxed transition-colors',
                            isTriggered ? 'text-[#0A0A0A]/85' : 'text-[#A3A3A3]',
                          ].join(' ')}
                        >
                          „{trigger.copyText}”
                        </p>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </aside>
          </div>
          )}
        </div>
      </div>
    </MotionConfig>
  );
}
