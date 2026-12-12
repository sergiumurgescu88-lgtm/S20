import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Building2,
  Check,
  CheckCircle2,
  HeartHandshake,
  MapPin,
  TrendingUp,
} from 'lucide-react';
import { GoldButton, PremiumCard } from '@/packages/ui';
import { STUDIO20_BRAND } from '@/apps/main-hub';
import { ROMANIA_LOCATIONS, type StudioLocation } from '@/apps/studio';
import { STUDIO20_LEADERSHIP } from '@/apps/profile';
import { MEDIA_ASSETS } from '@/apps/media';
import { WHY_STUDIO20_PILLARS } from '@/apps/jobs/data/studioContent';
import TestimonialsCarousel from '@/apps/jobs/components/TestimonialsCarousel';
import ApplicationForm, {
  type StudioOption,
} from '@/apps/jobs/components/ApplicationForm';
import EcosistemSellingPoint from '@/apps/jobs/src/components/EcosistemSellingPoint';

interface CommissionTier {
  id: 'debut' | 'avansat' | 'top';
  label: string;
  rate: number;
  rangeLabel: string;
}

const COMMISSION_TIERS: CommissionTier[] = [
  { id: 'debut', label: 'Debutant', rate: 0.55, rangeLabel: '50% – 55%' },
  { id: 'avansat', label: 'Avansat', rate: 0.65, rangeLabel: '60% – 65%' },
  { id: 'top', label: 'Top Performer', rate: 0.7, rangeLabel: '70%' },
];

const PILLAR_ICONS = [Award, TrendingUp, HeartHandshake] as const;

function StudioImageFrame({
  src,
  alt,
  fallbackTitle,
}: {
  src: string | null;
  alt: string;
  fallbackTitle: string;
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#2A2A2A] bg-[#101010]">
      {src && !hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#181818] via-[#121212] to-[#0A0A0A] p-6 text-center">
          <Building2 className="h-7 w-7 text-[#D4AF37]" aria-hidden="true" />
          <span className="font-display text-lg font-medium text-[#F5F5F5]">
            {fallbackTitle}
          </span>
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-[#0A0A0A]/15 to-transparent"
      />
    </div>
  );
}

export default function JobsPage() {
  const [tierId, setTierId] = useState<CommissionTier['id']>('top');
  const [workingDays, setWorkingDays] = useState<number>(20);
  const [dailyGross, setDailyGross] = useState<number>(2200);
  const [selectedStudio, setSelectedStudio] = useState<StudioOption>(
    'București — Piața Unirii'
  );

  const selectedTier = useMemo(
    () => COMMISSION_TIERS.find((t) => t.id === tierId) ?? COMMISSION_TIERS[2],
    [tierId]
  );

  const calculatorProjection = useMemo(() => {
    const rawMonthlyGross = workingDays * dailyGross;
    const commissionEarnings = Math.round(rawMonthlyGross * selectedTier.rate);
    const minimumFloorActive =
      commissionEarnings < STUDIO20_BRAND.minimumGuaranteedRon;
    const guaranteedTotal = Math.max(
      commissionEarnings,
      STUDIO20_BRAND.minimumGuaranteedRon
    );

    return {
      rawMonthlyGross,
      commissionEarnings,
      minimumFloorActive,
      guaranteedTotal,
    };
  }, [workingDays, dailyGross, selectedTier]);

  const scrollToApply = (location?: StudioLocation) => {
    if (location?.formOptionValue) {
      setSelectedStudio(location.formOptionValue);
    }
    const section = document.getElementById('aplica');
    section?.scrollIntoView({ behavior: 'smooth' });
  };

  const formatRon = (value: number) =>
    new Intl.NumberFormat('ro-RO').format(value);

  return (
    <div className="bg-[#0A0A0A] text-[#F5F5F5]">
      {/* 1. HERO PROPOSITION */}
      <section className="mx-auto max-w-[1280px] px-6 pt-12 pb-16 lg:px-10 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div className="space-y-6">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF37]">
                Studio20 · Din anul 2000
              </p>

              <h1 className="font-display text-[clamp(2.25rem,3.8vw,3.5rem)] font-semibold leading-[1.12] tracking-tight text-[#F5F5F5]">
                {STUDIO20_BRAND.heroHeadline}
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
                {STUDIO20_BRAND.heroSubtitle}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <GoldButton
                size="xl"
                onClick={() => scrollToApply()}
                icon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
              >
                {STUDIO20_BRAND.primaryCta}
              </GoldButton>

              <GoldButton
                variant="outline"
                size="xl"
                onClick={() => {
                  document
                    .getElementById('sedii')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Descoperă Sediile
              </GoldButton>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative w-full overflow-hidden rounded-xl border border-[#2A2A2A] bg-[#141414] min-h-[320px] lg:min-h-[460px]">
              <img
                src={MEDIA_ASSETS.heroPenthouse}
                alt="Interior de lux Studio20 cu finisaje închise și iluminare caldă aurie"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-[#0A0A0A]/15 to-transparent"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <p className="text-xs text-[#A3A3A3]">
                  București · Cluj-Napoca · Pitești · LA · Bogotá
                </p>
                <p className="mt-1 font-display text-2xl font-medium text-[#F5F5F5]">
                  Încredere, lux și siguranță în fiecare detaliu
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-column metric strip */}
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          <PremiumCard padding="sm" className="flex flex-col justify-between">
            <span className="text-xs text-[#A3A3A3]">Minim garantat</span>
            <span className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#D4AF37]">
              10.000 lei
            </span>
          </PremiumCard>

          <PremiumCard padding="sm" className="flex flex-col justify-between">
            <span className="text-xs text-[#A3A3A3]">Comision maxim</span>
            <span className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#F5F5F5]">
              70%
            </span>
          </PremiumCard>

          <PremiumCard padding="sm" className="flex flex-col justify-between">
            <span className="text-xs text-[#A3A3A3]">Experiență</span>
            <span className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#F5F5F5]">
              26 de ani
            </span>
          </PremiumCard>

          <PremiumCard padding="sm" className="flex flex-col justify-between">
            <span className="text-xs text-[#A3A3A3]">Infrastructură</span>
            <span className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#F5F5F5]">
              5 sedii de lux
            </span>
          </PremiumCard>
        </div>
      </section>

      {/* 2. SECȚIUNEA "DE CE STUDIO20" — 3 Carduri cu iconițe aurii */}
      <section
        id="beneficii"
        className="border-t border-[#2A2A2A] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF37]">
              De ce Studio20
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
              Partenerul tău pentru o carieră stabilă și respectată
            </h2>
            <p className="text-base leading-relaxed text-[#A3A3A3]">
              Trei piloni pe care am construit cel mai longeviv standard de excelență din România.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {WHY_STUDIO20_PILLARS.map((pillar, idx) => {
              const IconComponent = PILLAR_ICONS[idx];
              return (
                <PremiumCard
                  key={pillar.id}
                  interactive
                  className="flex flex-col justify-between gap-8"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#D4AF37]">
                        <IconComponent className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs tabular-nums text-[#A3A3A3]">
                        {pillar.index}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-display text-2xl font-semibold leading-snug text-[#F5F5F5]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#A3A3A3]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>

                  <p className="border-t border-[#2A2A2A] pt-4 text-xs font-medium text-[#D4AF37]">
                    {pillar.detail}
                  </p>
                </PremiumCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2B. SECȚIUNEA "ECOSISTEM AI" — Avantajul competitiv Studio20 */}
      <EcosistemSellingPoint />

      {/* 3. SECȚIUNEA "LOCAȚII" — Grid cu 3 carduri pentru sediile din România */}
      <section
        id="sedii"
        className="border-t border-[#2A2A2A] bg-[#0D0D0D] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF37]">
                Locații Premium în România
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
                Spații proiectate pentru confort, intimitate și performanță
              </h2>
              <p className="text-base leading-relaxed text-[#A3A3A3]">
                Alege sediul cel mai aproape de tine sau optează pentru colaborare Remote. Rețeaua noastră include și hub-urile internaționale din LA și Bogotá.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ROMANIA_LOCATIONS.map((loc) => (
              <PremiumCard
                key={loc.id}
                padding="none"
                interactive
                className="group flex flex-col overflow-hidden"
              >
                <div className="p-4 pb-0">
                  <StudioImageFrame
                    src={loc.imageUrl}
                    alt={`Sediu Studio20 ${loc.city} — ${loc.exactAddress}`}
                    fallbackTitle={loc.city}
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <p className="text-xs text-[#A3A3A3]">
                        {loc.city} · {loc.capacityLabel}
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-[#F5F5F5]">
                        {loc.city}
                      </h3>
                      <p className="text-sm font-medium leading-relaxed text-[#D4AF37]">
                        {loc.exactAddress}
                      </p>
                    </div>

                    <ul className="space-y-2 border-t border-[#2A2A2A] pt-4 text-xs text-[#A3A3A3]">
                      {loc.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF37]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <GoldButton
                      variant="outline"
                      size="md"
                      fullWidth
                      onClick={() => scrollToApply(loc)}
                      icon={<MapPin className="h-3.5 w-3.5" aria-hidden="true" />}
                      iconPosition="left"
                    >
                      Alege {loc.city}
                    </GoldButton>
                  </div>
                </div>
              </PremiumCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE EARNINGS CALCULATOR */}
      <section
        id="calculator"
        className="border-t border-[#2A2A2A] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-6 lg:col-span-7">
              <div className="space-y-3">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF37]">
                  Transparență Financiară
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
                  Calculator estimativ de câștiguri lunare
                </h2>
                <p className="max-w-xl text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
                  Estimează câștigul tău lunar în funcție de ritmul de lucru. Indiferent de rezultate, beneficiezi contractual de pragul minim garantat de 10.000 lei.
                </p>
              </div>

              <div className="space-y-2.5">
                <span className="block text-xs font-medium text-[#A3A3A3]">
                  Treaptă de comision
                </span>
                <div className="grid grid-cols-1 gap-2 rounded-xl border border-[#2A2A2A] bg-[#141414] p-1.5 sm:grid-cols-3">
                  {COMMISSION_TIERS.map((tier) => {
                    const active = tier.id === tierId;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setTierId(tier.id)}
                        className={[
                          'flex items-center justify-between rounded-lg px-4 py-2.5 text-left text-xs font-medium transition-all duration-200 cursor-pointer whitespace-nowrap',
                          active
                            ? 'bg-[#D4AF37] text-[#0A0A0A] font-semibold'
                            : 'text-[#A3A3A3] hover:text-[#F5F5F5] hover:bg-[#1C1C1C]',
                        ].join(' ')}
                      >
                        <span>{tier.label}</span>
                        <span className="font-mono tabular-nums">
                          {tier.rangeLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-3 rounded-xl border border-[#2A2A2A] bg-[#141414] p-5">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="working-days-slider" className="text-[#A3A3A3]">
                      Zile lucrate / lună
                    </label>
                    <span className="font-mono font-semibold tabular-nums text-[#F5F5F5]">
                      {workingDays} zile
                    </span>
                  </div>
                  <input
                    id="working-days-slider"
                    type="range"
                    min={12}
                    max={24}
                    step={1}
                    value={workingDays}
                    onChange={(e) => setWorkingDays(Number(e.target.value))}
                    className="w-full accent-[#D4AF37] cursor-pointer"
                  />
                  <div className="flex justify-between font-mono text-[11px] tabular-nums text-[#A3A3A3]">
                    <span>12 zile</span>
                    <span>24 zile</span>
                  </div>
                </div>

                <div className="space-y-3 rounded-xl border border-[#2A2A2A] bg-[#141414] p-5">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="daily-gross-slider" className="text-[#A3A3A3]">
                      Generare zilnică estimată
                    </label>
                    <span className="font-mono font-semibold tabular-nums text-[#F5F5F5]">
                      {formatRon(dailyGross)} lei
                    </span>
                  </div>
                  <input
                    id="daily-gross-slider"
                    type="range"
                    min={700}
                    max={5000}
                    step={100}
                    value={dailyGross}
                    onChange={(e) => setDailyGross(Number(e.target.value))}
                    className="w-full accent-[#D4AF37] cursor-pointer"
                  />
                  <div className="flex justify-between font-mono text-[11px] tabular-nums text-[#A3A3A3]">
                    <span>700 lei</span>
                    <span>5.000 lei</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <PremiumCard padding="lg" elevated className="space-y-6">
                <div className="space-y-1">
                  <p className="text-xs text-[#A3A3A3]">Venit lunar estimat</p>
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-4xl font-semibold tabular-nums text-[#D4AF37] sm:text-5xl">
                      {formatRon(calculatorProjection.guaranteedTotal)}
                    </span>
                    <span className="font-mono text-sm font-medium text-[#D4AF37]">
                      LEI
                    </span>
                  </div>
                </div>

                <div className="space-y-3 border-t border-[#2A2A2A] pt-5 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[#A3A3A3]">Comision aplicat</span>
                    <span className="font-mono font-medium tabular-nums text-[#F5F5F5]">
                      {Math.round(selectedTier.rate * 100)}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#A3A3A3]">Volum brut lunar</span>
                    <span className="font-mono font-medium tabular-nums text-[#F5F5F5]">
                      {formatRon(calculatorProjection.rawMonthlyGross)} lei
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#A3A3A3]">Prag minim contractual</span>
                    <span className="font-mono font-medium tabular-nums text-[#10B981]">
                      10.000 lei
                    </span>
                  </div>
                </div>

                {calculatorProjection.minimumFloorActive && (
                  <div className="flex items-start gap-2.5 rounded-lg border border-[#10B981]/30 bg-[#10B981]/10 p-3.5 text-xs text-[#F5F5F5]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                      aria-hidden="true"
                    />
                    <span>
                      Calculul din comision ({formatRon(calculatorProjection.commissionEarnings)} lei) este sub pragul minim, astfel că primești automat{' '}
                      <strong className="text-[#10B981]">10.000 lei garantat</strong>.
                    </span>
                  </div>
                )}

                <GoldButton
                  size="lg"
                  fullWidth
                  onClick={() => scrollToApply()}
                  icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  Aplică Aici!
                </GoldButton>
              </PremiumCard>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALE — Carousel elegant Lavinia (25), Simona (22), Natalia (26) */}
      <section
        id="testimoniale"
        className="border-t border-[#2A2A2A] bg-[#0D0D0D] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="max-w-2xl space-y-3 mb-10">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF37]">
              Experiențe Reale
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
              Poveștile modelelor noastre
            </h2>
            <p className="text-base leading-relaxed text-[#A3A3A3]">
              Ce spun Lavinia, Simona și Natalia despre colaborarea cu echipa Studio20.
            </p>
          </div>

          <TestimonialsCarousel />
        </div>
      </section>

      {/* 6. CONDUCERE & GARANȚIE */}
      <section
        id="conducere"
        className="border-t border-[#2A2A2A] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <PremiumCard padding="lg">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-4">
                <div className="overflow-hidden rounded-xl border border-[#2A2A2A] bg-[#0A0A0A]">
                  <img
                    src={STUDIO20_LEADERSHIP.portraitUrl}
                    alt={STUDIO20_LEADERSHIP.name}
                    referrerPolicy="no-referrer"
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="space-y-6 lg:col-span-8">
                <div className="space-y-2">
                  <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF37]">
                    Leadership & Responsabilitate
                  </p>
                  <h2 className="font-display text-3xl font-semibold text-[#F5F5F5] sm:text-4xl">
                    {STUDIO20_LEADERSHIP.name}
                  </h2>
                  <p className="text-sm text-[#A3A3A3]">
                    {STUDIO20_LEADERSHIP.role} · Experiență continuă din anul{' '}
                    {STUDIO20_LEADERSHIP.experienceSince}
                  </p>
                </div>

                <blockquote className="font-display text-xl italic leading-relaxed text-[#F5F5F5] sm:text-2xl">
                  „{STUDIO20_LEADERSHIP.quote}”
                </blockquote>

                <div className="grid grid-cols-1 gap-4 border-t border-[#2A2A2A] pt-6 sm:grid-cols-3">
                  {STUDIO20_LEADERSHIP.guarantees.map((guarantee, idx) => (
                    <div key={guarantee} className="space-y-1.5">
                      <p className="font-mono text-xs tabular-nums text-[#D4AF37]">
                        0{idx + 1}.
                      </p>
                      <p className="text-xs leading-relaxed text-[#A3A3A3]">
                        {guarantee}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </PremiumCard>
        </div>
      </section>

      {/* 7. FORMULARUL DE APLICARE (ApplicationForm.tsx) */}
      <section
        id="aplica"
        className="border-t border-[#2A2A2A] bg-[#0D0D0D] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[920px] px-6 lg:px-10">
          <div className="mb-10 text-center space-y-3">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF37]">
              Primul Pas Spre Independență
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
              Aplică la Studio20
            </h2>
            <p className="mx-auto max-w-xl text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
              Completează formularul de mai jos pentru a programa un interviu privat cu Robert Vanderty sau un recruiter dedicat.
            </p>
          </div>

          <ApplicationForm preselectedStudio={selectedStudio} />
        </div>
      </section>
    </div>
  );
}
