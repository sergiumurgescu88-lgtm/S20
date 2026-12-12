import { useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Crown,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { GoldButton, PremiumCard } from '@/packages/ui';

export interface HourlyShiftPoint {
  hour: string;
  earningsUsd: number;
  isPeak?: boolean;
}

export interface TopShiftFan {
  id: string;
  username: string;
  amountUsd: number;
  badge?: string;
}

export interface ShiftScheduleSlot {
  id: string;
  dayLabel: string;
  dateLabel: string;
  shiftTime: string;
  aiRecommended?: boolean;
  note: string;
}

export interface PostShiftBriefingProps {
  onBackToDashboard?: () => void;
}

const HOURLY_EARNINGS: HourlyShiftPoint[] = [
  { hour: 'Ora 1', earningsUsd: 80 },
  { hour: 'Ora 2', earningsUsd: 120 },
  { hour: 'Ora 3', earningsUsd: 145, isPeak: true },
  { hour: 'Ora 4', earningsUsd: 105 },
];

const TOP_FANS: TopShiftFan[] = [
  {
    id: 'fan-1',
    username: 'Daniel_VIP92',
    amountUsd: 150,
    badge: '🐋 High Spender',
  },
  {
    id: 'fan-2',
    username: 'Mark_Smith',
    amountUsd: 80,
    badge: '💎 New Fan',
  },
  {
    id: 'fan-3',
    username: 'John_Doe',
    amountUsd: 40,
  },
];

const CALENDAR_SLOTS: ShiftScheduleSlot[] = [
  {
    id: 'slot-tue',
    dayLabel: 'Marți',
    dateLabel: 'Tură de Seară',
    shiftTime: '20:00 – 01:00',
    aiRecommended: true,
    note: 'Recomandat AI · Daniel_VIP92 intră regulat marțea seara',
  },
  {
    id: 'slot-wed',
    dayLabel: 'Miercuri',
    dateLabel: 'Tură de Noapte',
    shiftTime: '22:00 – 03:00',
    note: 'Trafic ridicat SUA & UK',
  },
  {
    id: 'slot-thu',
    dayLabel: 'Joi',
    dateLabel: 'Tură de Seară',
    shiftTime: '20:00 – 01:00',
    aiRecommended: true,
    note: 'Fereastră optimă pentru clienții VIP recurenți',
  },
  {
    id: 'slot-fri',
    dayLabel: 'Vineri',
    dateLabel: 'Tură Prime Time',
    shiftTime: '21:00 – 02:30',
    note: 'Volum maxim de tips-uri și Goal-uri de weekend',
  },
];

const EASE_SMOOTH = [0.16, 1, 0.3, 1] as const;

interface HourlyTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}

function HourlyChartTooltip({ active, payload, label }: HourlyTooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  return (
    <div className="rounded-lg border border-[#2A2A2A] bg-[#141414] px-3 py-2 shadow-xl">
      <p className="text-[11px] text-[#A3A3A3]">{label}</p>
      <p className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#D4AF37]">
        ${payload[0].value}.00
      </p>
    </div>
  );
}

export default function PostShiftBriefing({
  onBackToDashboard,
}: PostShiftBriefingProps) {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [selectedSlotId, setSelectedSlotId] = useState<string>('slot-tue');
  const [scheduledSlot, setScheduledSlot] = useState<ShiftScheduleSlot | null>(
    null
  );

  const handleConfirmSchedule = () => {
    const chosen =
      CALENDAR_SLOTS.find((s) => s.id === selectedSlotId) ?? CALENDAR_SLOTS[0];
    setScheduledSlot(chosen);
    setIsCalendarOpen(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[calc(100vh-8rem)] bg-[#0A0A0A] px-6 py-8 text-[#F5F5F5] lg:px-10 lg:py-12">
        <div className="mx-auto max-w-[1280px] space-y-8">
          {/* Top Bar: Back to Dashboard în colțul stânga sus */}
          <div className="flex flex-col gap-4 border-b border-[#2A2A2A] pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-3">
              <button
                type="button"
                onClick={onBackToDashboard}
                className="inline-flex items-center gap-2 rounded-lg border border-[#2A2A2A] bg-[#141414] px-3.5 py-2 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#D4AF37]/60 hover:text-[#D4AF37] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Dashboard</span>
              </button>

              <div>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#D4AF37]">
                  Studio20 Ecosistem · Rezumat Deconectare
                </p>
                <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
                  Post-Shift AI Briefing
                </h1>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 rounded-lg border border-[#10B981]/35 bg-[#10B981]/10 px-3.5 py-2 text-xs font-medium text-[#10B981] self-start sm:self-end">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Tură încheiată și sincronizată</span>
            </div>
          </div>

          {/* GRID CU 3 SECȚIUNI MAJORE */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* SECȚIUNEA 1: Rezumatul Financiar (The Wins) */}
            <motion.section
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_SMOOTH }}
              className="lg:col-span-7 flex"
            >
              <PremiumCard
                padding="lg"
                elevated
                className="flex w-full flex-col justify-between gap-6 border-[#D4AF37]/35"
              >
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#10B981]">
                      <Trophy className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                      <span>Rezumatul Financiar</span>
                    </div>

                    <h2 className="font-display text-3xl font-semibold text-[#F5F5F5] sm:text-4xl">
                      Tură Excelentă!
                    </h2>
                  </div>

                  <div className="sm:text-right">
                    <span className="block text-xs text-[#A3A3A3]">
                      Câștigul turei
                    </span>
                    <span className="mt-1 block font-mono text-4xl font-semibold tabular-nums text-[#D4AF37] sm:text-5xl">
                      $450.00
                    </span>
                  </div>
                </div>

                {/* Metrici secundare: Durata & Rata pe oră */}
                <div className="grid grid-cols-2 gap-4 rounded-xl border border-[#2A2A2A] bg-[#0B0B0B] p-4">
                  <div className="flex items-center gap-3">
                    <Clock
                      className="h-4 w-4 shrink-0 text-[#D4AF37]"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-[11px] text-[#A3A3A3]">
                        Durata
                      </span>
                      <span className="font-mono text-sm font-semibold tabular-nums text-[#F5F5F5]">
                        4h 20m
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 border-l border-[#2A2A2A] pl-4">
                    <TrendingUp
                      className="h-4 w-4 shrink-0 text-[#10B981]"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-[11px] text-[#A3A3A3]">
                        Rata pe oră
                      </span>
                      <span className="font-mono text-sm font-semibold tabular-nums text-[#10B981]">
                        $103/h
                      </span>
                    </div>
                  </div>
                </div>

                {/* Mini BarChart cu încasările pe fiecare oră */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#A3A3A3]">
                    <span>Încasări pe fiecare oră a turei</span>
                    <span className="font-mono text-[11px] text-[#D4AF37]">
                      Vârf: Ora 3 ($145)
                    </span>
                  </div>

                  <div className="h-[190px] w-full rounded-xl border border-[#242424] bg-[#0B0B0B] p-3">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={HOURLY_EARNINGS}
                        margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
                      >
                        <CartesianGrid
                          stroke="#1F1F1F"
                          strokeDasharray="3 3"
                          vertical={false}
                        />
                        <XAxis
                          dataKey="hour"
                          stroke="#737373"
                          tick={{ fill: '#A3A3A3', fontSize: 11 }}
                          axisLine={{ stroke: '#2A2A2A' }}
                          tickLine={false}
                        />
                        <YAxis
                          stroke="#737373"
                          tick={{ fill: '#A3A3A3', fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                          tickFormatter={(val: number) => `$${val}`}
                        />
                        <Tooltip
                          content={<HourlyChartTooltip />}
                          cursor={{ fill: 'rgba(212, 175, 55, 0.08)' }}
                        />
                        <Bar dataKey="earningsUsd" radius={[6, 6, 0, 0]} maxBarSize={48}>
                          {HOURLY_EARNINGS.map((entry) => (
                            <Cell
                              key={entry.hour}
                              fill={entry.isPeak ? '#D4AF37' : '#9B7F27'}
                            />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </PremiumCard>
            </motion.section>

            {/* SECȚIUNEA 2: Top Fani & Interacțiuni (The Connections) */}
            <motion.section
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: EASE_SMOOTH }}
              className="lg:col-span-5 flex"
            >
              <PremiumCard
                padding="lg"
                className="flex w-full flex-col justify-between gap-6"
              >
                <div className="space-y-5">
                  <div className="space-y-1 border-b border-[#2A2A2A] pb-4">
                    <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#D4AF37]">
                      <Users className="h-4 w-4" aria-hidden="true" />
                      <span>Top Fani &amp; Interacțiuni</span>
                    </div>
                    <h2 className="font-display text-2xl font-semibold text-[#F5F5F5]">
                      Cei mai valoroși 3 fani din această tură
                    </h2>
                  </div>

                  {/* Listă simplă, elegantă */}
                  <ul className="space-y-3">
                    {TOP_FANS.map((fan, idx) => (
                      <li
                        key={fan.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-[#2A2A2A] bg-[#0B0B0B] px-4 py-3.5"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 font-mono text-xs font-semibold tabular-nums text-[#D4AF37]">
                            {idx + 1}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-[#F5F5F5]">
                              {fan.username}
                            </p>
                            {fan.badge && (
                              <span className="mt-1 inline-flex items-center rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#D4AF37]">
                                {fan.badge}
                              </span>
                            )}
                          </div>
                        </div>

                        <span className="shrink-0 font-mono text-base font-semibold tabular-nums text-[#D4AF37]">
                          ${fan.amountUsd}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Sfat AI sub listă */}
                <div className="rounded-xl border border-[#D4AF37]/30 bg-[#0D0D0D] p-4">
                  <p className="flex items-start gap-2.5 text-xs leading-relaxed text-[#F5F5F5]">
                    <Sparkles
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-[#D4AF37]">Sfat:</strong> Daniel a menționat că revine marțea. Programează-ți tura marțea seara.
                    </span>
                  </p>
                </div>
              </PremiumCard>
            </motion.section>

            {/* SECȚIUNEA 3: AI Insights & Strategia pentru Mâine (The Growth) */}
            <motion.section
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: EASE_SMOOTH }}
              className="lg:col-span-12"
            >
              <PremiumCard padding="lg" className="space-y-6">
                <div className="flex flex-col gap-2 border-b border-[#2A2A2A] pb-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#D4AF37]">
                      <Crown className="h-4 w-4" aria-hidden="true" />
                      <span>AI Insights &amp; Strategia pentru Mâine</span>
                    </div>
                    <h2 className="font-display text-2xl font-semibold text-[#F5F5F5]">
                      Ce a funcționat cel mai bine?
                    </h2>
                  </div>

                  {scheduledSlot && (
                    <div className="inline-flex items-center gap-2 rounded-lg border border-[#10B981]/40 bg-[#10B981]/15 px-3.5 py-2 text-xs font-medium text-[#10B981]">
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        Programată: {scheduledSlot.dayLabel} ({scheduledSlot.shiftTime})
                      </span>
                    </div>
                  )}
                </div>

                {/* 2 Insights sub formă de carduri mici orizontale */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="flex items-center gap-4 rounded-xl border border-[#2A2A2A] bg-[#0B0B0B] p-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#10B981]/35 bg-[#10B981]/10 text-[#10B981]">
                      <TrendingUp className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="text-sm font-medium leading-relaxed text-[#F5F5F5]">
                      Vibe-ul &apos;Seductive&apos; a generat cu 40% mai multe tips-uri decât &apos;Friendly&apos;.
                    </p>
                  </div>

                  <div className="flex items-center gap-4 rounded-xl border border-[#2A2A2A] bg-[#0B0B0B] p-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#D4AF37]">
                      <Target className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="text-sm font-medium leading-relaxed text-[#F5F5F5]">
                      Sugestiile de PPV au avut o rată de succes de 25%.
                    </p>
                  </div>
                </div>

                {/* Buton final, mare, auriu: Planifică Următoarea Tură */}
                <div className="pt-2">
                  <GoldButton
                    size="xl"
                    fullWidth
                    onClick={() => setIsCalendarOpen(true)}
                    icon={<Calendar className="h-5 w-5" aria-hidden="true" />}
                  >
                    Planifică Următoarea Tură
                  </GoldButton>
                </div>
              </PremiumCard>
            </motion.section>
          </div>
        </div>

        {/* Calendar Mock-uit Modal pentru Planificarea Următoarei Ture */}
        {isCalendarOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="shift-calendar-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2, ease: EASE_SMOOTH }}
              className="w-full max-w-xl rounded-2xl border border-[#D4AF37]/40 bg-[#141414] p-6 sm:p-8 shadow-2xl space-y-6"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#2A2A2A] pb-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#D4AF37]">
                    Studio20 Ecosistem · Programare Inteligentă
                  </p>
                  <h3
                    id="shift-calendar-title"
                    className="mt-1 font-display text-2xl font-semibold text-[#F5F5F5]"
                  >
                    Alege Următoarea Tură
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setIsCalendarOpen(false)}
                  aria-label="Închide calendarul"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#2A2A2A] bg-[#0B0B0B] text-[#A3A3A3] hover:text-[#F5F5F5] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="space-y-3">
                {CALENDAR_SLOTS.map((slot) => {
                  const isSelected = selectedSlotId === slot.id;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => setSelectedSlotId(slot.id)}
                      className={[
                        'w-full rounded-xl border p-4 text-left transition-colors cursor-pointer',
                        isSelected
                          ? 'border-[#D4AF37] bg-[#D4AF37]/12'
                          : 'border-[#2A2A2A] bg-[#0B0B0B] hover:border-[#3A3A3A]',
                      ].join(' ')}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="font-semibold text-sm text-[#F5F5F5]">
                            {slot.dayLabel} · {slot.dateLabel}
                          </span>
                          {slot.aiRecommended && (
                            <span className="rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#D4AF37]">
                              Recomandat AI
                            </span>
                          )}
                        </div>
                        <span className="font-mono text-xs tabular-nums text-[#D4AF37]">
                          {slot.shiftTime}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-[#A3A3A3]">{slot.note}</p>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end pt-2">
                <GoldButton
                  variant="ghost"
                  size="md"
                  onClick={() => setIsCalendarOpen(false)}
                >
                  Anulează
                </GoldButton>
                <GoldButton size="md" onClick={handleConfirmSchedule}>
                  Confirmă Tura în Calendar
                </GoldButton>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
