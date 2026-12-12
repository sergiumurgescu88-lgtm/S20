import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  FileWarning,
  HelpCircle,
  Lock,
  SearchCheck,
  Shield,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { GoldButton, PremiumCard, StudioInput } from '@/packages/ui';
import {
  generatePlatformSeoBio,
  runLeakScanAndDmca,
  type LeakScanResult,
  type SeoProfileResult,
  type TargetPlatform,
} from '@/apps/api/productivityClient';

const PLATFORMS: TargetPlatform[] = [
  'LiveJasmin',
  'Chaturbate',
  'Stripchat',
  'OnlyFans',
];

interface SecurityQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const PRIVACY_QUIZ: SecurityQuizQuestion[] = [
  {
    id: 'q1',
    question: 'Știi că membrii din România sunt blocați automat?',
    options: [
      'Da, accesul din România este blocat implicit pe platforme prin geo-blocking',
      'Nu, trebuie să blochez manual fiecare utilizator',
      'Doar la cerere după prima lună',
    ],
    correctIndex: 0,
    explanation:
      'Echipa tehnică Studio20 activează geo-blocking pentru România și alte regiuni dorite înainte de prima ta transmisiune.',
  },
  {
    id: 'q2',
    question: 'Ce se întâmplă cu datele EXIF (locație GPS, model telefon) din pozele încărcate prin Media Studio20?',
    options: [
      'Rămân atașate fișierului original',
      'Sunt eliminate automat înainte de publicare',
      'Sunt vizibile doar pentru utilizatorii VIP',
    ],
    correctIndex: 1,
    explanation:
      'Toate imaginile procesate în ecosistemul Studio20 sunt curățate automat de metadate EXIF pentru protecție 100%.',
  },
  {
    id: 'q3',
    question: 'Cum intervine Studio20 dacă apare conținut neautorizat pe un site extern?',
    options: [
      'Modelul trebuie să contacteze singur site-ul',
      'Departamentul legal Studio20 emite notificări DMCA și cere dezindexarea imediată',
      'Nu se poate face nimic după publicare',
    ],
    correctIndex: 1,
    explanation:
      'Beneficiezi de monitorizare continuă și notificări DMCA oficiale gestionate de echipa juridică Studio20.',
  },
];

export default function SecurityOptimization() {
  // SEO Profile generator state
  const [stageName, setStageName] = useState('Elena');
  const [selectedPlatform, setSelectedPlatform] =
    useState<TargetPlatform>('LiveJasmin');
  const [isGeneratingSeo, setIsGeneratingSeo] = useState(false);
  const [seoResult, setSeoResult] = useState<SeoProfileResult | null>(null);
  const [copiedSeo, setCopiedSeo] = useState(false);

  // Leak Scanner & DMCA state
  const [isScanningLeaks, setIsScanningLeaks] = useState(false);
  const [leakResult, setLeakResult] = useState<LeakScanResult | null>(null);
  const [copiedDmca, setCopiedDmca] = useState(false);

  // Security Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>(
    {}
  );

  const handleGenerateSeo = async () => {
    setIsGeneratingSeo(true);
    setCopiedSeo(false);
    try {
      const res = await generatePlatformSeoBio(selectedPlatform, stageName);
      setSeoResult(res);
    } finally {
      setIsGeneratingSeo(false);
    }
  };

  const handleScanLeaks = async () => {
    setIsScanningLeaks(true);
    setCopiedDmca(false);
    try {
      const res = await runLeakScanAndDmca(stageName);
      setLeakResult(res);
    } finally {
      setIsScanningLeaks(false);
    }
  };

  const copyToClipboard = async (text: string, type: 'seo' | 'dmca') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // ignore clipboard errors inside restricted frames
    }
    if (type === 'seo') {
      setCopiedSeo(true);
      window.setTimeout(() => setCopiedSeo(false), 1200);
    } else {
      setCopiedDmca(true);
      window.setTimeout(() => setCopiedDmca(false), 1200);
    }
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = PRIVACY_QUIZ.reduce((acc, q) => {
    return selectedAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  return (
    <section className="mx-auto max-w-[1160px] space-y-8 px-6 py-10 lg:px-10 lg:py-14">
      {/* Header Secțiune */}
      <div className="flex flex-col gap-5 border-b border-[#2A2A2A] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#D4AF37]">
            Studio20 Profile · Siguranță & Optimizare
          </p>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
            Siguranță & Optimizare Profil
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[#A3A3A3]">
            Optimizează descrierea contului pentru încasări mai mari și verifică protecția activă a identității tale. Confidențialitate 100% garantată Studio20.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-2 text-xs font-medium text-[#D4AF37] self-start lg:self-auto">
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Protejat de Studio20 · Confidențialitate 100%</span>
        </div>
      </div>

      {/* GRID PRINCIPAL: SEO Generator + DMCA Leak Scanner */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
        {/* 1. Generator Descriere Profil SEO */}
        <PremiumCard padding="md" className="space-y-5">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-semibold text-[#F5F5F5]">
              Optimizare Profil SEO
            </h2>
            <p className="text-xs leading-relaxed text-[#A3A3A3]">
              Alege platforma și numele de scenă (pseudonim protejat) pentru a genera o descriere optimizată pentru vizibilitate și conversie.
            </p>
          </div>

          <StudioInput
            label="Pseudonim / Nume de scenă"
            value={stageName}
            onChange={(e) => setStageName(e.target.value)}
            hint="Folosește exclusiv numele de scenă; numele real rămâne confidențial."
          />

          <div className="space-y-2">
            <span className="block text-xs font-medium text-[#A3A3A3]">
              Platformă țintă
            </span>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {PLATFORMS.map((platform) => {
                const active = selectedPlatform === platform;
                return (
                  <button
                    key={platform}
                    type="button"
                    onClick={() => setSelectedPlatform(platform)}
                    className={[
                      'rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap',
                      active
                        ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37] font-semibold'
                        : 'border-[#2A2A2A] bg-[#0B0B0B] text-[#A3A3A3] hover:text-[#F5F5F5]',
                    ].join(' ')}
                  >
                    {platform}
                  </button>
                );
              })}
            </div>
          </div>

          <GoldButton
            size="lg"
            fullWidth
            isLoading={isGeneratingSeo}
            onClick={() => void handleGenerateSeo()}
            icon={<Sparkles className="h-4 w-4" aria-hidden="true" />}
          >
            Generează Descriere Profil SEO
          </GoldButton>

          {seoResult && (
            <div className="space-y-3 rounded-xl border border-[#2A2A2A] bg-[#0B0B0B] p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-medium text-[#D4AF37]">
                    {seoResult.platform} · Optimizat SEO
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#F5F5F5]">
                    {seoResult.headline}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    void copyToClipboard(
                      `${seoResult.headline}\n\n${seoResult.bioEnglish}`,
                      'seo'
                    )
                  }
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-[#2A2A2A] bg-[#141414] px-2.5 text-xs text-[#F5F5F5] hover:border-[#D4AF37]/50 cursor-pointer"
                >
                  {copiedSeo ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#10B981]" />
                      <span>Copiat</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#D4AF37]" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-xs leading-relaxed text-[#F5F5F5]">
                {seoResult.bioEnglish}
              </p>

              <p className="border-t border-[#222222] pt-2.5 text-[11px] text-[#A3A3A3]">
                Sfat Studio20: {seoResult.roTip}
              </p>
            </div>
          )}
        </PremiumCard>

        {/* 2. Scanner Leak-uri & DMCA Generator */}
        <PremiumCard padding="md" className="space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-semibold text-[#F5F5F5]">
                Protecție Anti-Leak & DMCA
              </h2>
              <p className="text-xs leading-relaxed text-[#A3A3A3]">
                Verifică indexarea pseudonimului tău și generează instant o notificare oficială DMCA de eliminare.
              </p>
            </div>

            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-2.5 py-1 text-[11px] font-medium text-[#D4AF37] whitespace-nowrap">
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              Protejat de Studio20
            </span>
          </div>

          <div className="rounded-xl border border-[#2A2A2A] bg-[#0B0B0B] p-4 space-y-2 text-xs text-[#A3A3A3]">
            <p className="flex items-center gap-2 text-[#F5F5F5] font-medium">
              <Lock className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span>Monitorizare juridică inclusă în fiecare contract</span>
            </p>
            <p className="leading-relaxed">
              Echipa tehnică și juridică Studio20 scanează constant motoarele de căutare și arhivele publice pentru a-ți proteja 100% imaginea și viața privată.
            </p>
          </div>

          <GoldButton
            variant="outline"
            size="lg"
            fullWidth
            isLoading={isScanningLeaks}
            onClick={() => void handleScanLeaks()}
            icon={<SearchCheck className="h-4 w-4" aria-hidden="true" />}
          >
            Scanner Leak-uri & DMCA Generator
          </GoldButton>

          {leakResult && (
            <div className="space-y-3 rounded-xl border border-[#2A2A2A] bg-[#0B0B0B] p-4">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#10B981]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  {leakResult.statusLabel}
                </span>
                <span className="font-mono text-[11px] tabular-nums text-[#A3A3A3]">
                  {leakResult.domainsChecked} surse · {leakResult.scannedAt}
                </span>
              </div>

              <div className="space-y-2 border-t border-[#222222] pt-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5F5F5]">
                    <FileWarning className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                    Șablon Notificare DMCA pregătit
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      void copyToClipboard(leakResult.dmcaTemplate, 'dmca')
                    }
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#2A2A2A] bg-[#141414] px-2.5 text-xs text-[#F5F5F5] hover:border-[#D4AF37]/50 cursor-pointer"
                  >
                    {copiedDmca ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#10B981]" />
                        <span>Copiat</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#D4AF37]" />
                        <span>Copiază DMCA</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="max-h-40 overflow-y-auto whitespace-pre-wrap rounded-lg border border-[#222222] bg-[#111111] p-3 font-mono text-[11px] leading-relaxed text-[#A3A3A3]">
                  {leakResult.dmcaTemplate}
                </pre>
              </div>
            </div>
          )}
        </PremiumCard>
      </div>

      {/* 3. QUIZ DE SIGURANȚĂ RAPID (3 ÎNTREBĂRI) */}
      <PremiumCard padding="lg" elevated className="space-y-6">
        <div className="flex flex-col gap-3 border-b border-[#2A2A2A] pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <h2 className="font-display text-2xl font-semibold text-[#F5F5F5]">
                Quiz de Siguranță & Confidențialitate
              </h2>
            </div>
            <p className="text-xs text-[#A3A3A3]">
              3 întrebări rapide despre modul în care Studio20 îți protejează identitatea.
            </p>
          </div>

          <div className="font-mono text-xs tabular-nums text-[#D4AF37]">
            Scor: {correctCount} / {PRIVACY_QUIZ.length} ({answeredCount} răspunse)
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRIVACY_QUIZ.map((q, qIndex) => {
            const chosen = selectedAnswers[q.id];
            const hasAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;

            return (
              <div
                key={q.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-[#2A2A2A] bg-[#0B0B0B] p-5"
              >
                <div className="space-y-3">
                  <p className="font-mono text-[11px] tabular-nums text-[#D4AF37]">
                    Întrebarea 0{qIndex + 1}
                  </p>
                  <h3 className="text-sm font-semibold leading-snug text-[#F5F5F5]">
                    {q.question}
                  </h3>

                  <div className="space-y-2 pt-1">
                    {q.options.map((opt, optIdx) => {
                      const selected = chosen === optIdx;
                      const showCorrect = hasAnswered && optIdx === q.correctIndex;
                      const showWrong = selected && !isCorrect;

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setSelectedAnswers((prev) => ({
                              ...prev,
                              [q.id]: optIdx,
                            }))
                          }
                          className={[
                            'w-full rounded-lg border px-3.5 py-2.5 text-left text-xs leading-relaxed transition-colors cursor-pointer',
                            showCorrect
                              ? 'border-[#10B981] bg-[#10B981]/15 text-[#F5F5F5]'
                              : showWrong
                                ? 'border-[#EF4444] bg-[#EF4444]/15 text-[#F5F5F5]'
                                : selected
                                  ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F5F5F5]'
                                  : 'border-[#2A2A2A] bg-[#141414] text-[#A3A3A3] hover:border-[#3A3A3A] hover:text-[#F5F5F5]',
                          ].join(' ')}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {hasAnswered && (
                  <p
                    className={[
                      'border-t border-[#222222] pt-3 text-xs leading-relaxed',
                      isCorrect ? 'text-[#10B981]' : 'text-[#D4AF37]',
                    ].join(' ')}
                  >
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </PremiumCard>
    </section>
  );
}
