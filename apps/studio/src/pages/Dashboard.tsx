import React, { useMemo, useState } from 'react';
import {
  Activity,
  DollarSign,
  Globe,
  Search,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { GoldButton, PremiumCard } from '@/packages/ui';
import RecruitmentAutoPilot from '@/apps/studio/src/components/RecruitmentAutoPilot';

export interface StudioRosterModel {
  id: string;
  name: string;
  location:
    | 'București Unirii'
    | 'Cluj Andrei Mureșanu'
    | 'Pitești Complex Fortuna'
    | 'LA'
    | 'Bogotá';
  status: 'Online' | 'Offline';
  weeklyEarningsUsd: number;
  monthlyGuaranteeRon: number;
  sparkAdoption: boolean;
}

export interface DailyEarningsPoint {
  day: string;
  totalUsd: number;
  bucurestiUsd: number;
  clujUsd: number;
  pitestiUsd: number;
}

const GUARANTEE_TARGET_RON = 10000;
const DAILY_GUARANTEE_BENCHMARK_USD = 9200;

const ROSTER_MODELS: StudioRosterModel[] = [
  {
    id: 'm-01',
    name: 'Lavinia M.',
    location: 'București Unirii',
    status: 'Online',
    weeklyEarningsUsd: 3840,
    monthlyGuaranteeRon: 16400,
    sparkAdoption: true,
  },
  {
    id: 'm-02',
    name: 'Natalia P.',
    location: 'Pitești Complex Fortuna',
    status: 'Online',
    weeklyEarningsUsd: 3290,
    monthlyGuaranteeRon: 14100,
    sparkAdoption: true,
  },
  {
    id: 'm-03',
    name: 'Simona R.',
    location: 'Cluj Andrei Mureșanu',
    status: 'Online',
    weeklyEarningsUsd: 2910,
    monthlyGuaranteeRon: 12350,
    sparkAdoption: true,
  },
  {
    id: 'm-04',
    name: 'Bianca D.',
    location: 'București Unirii',
    status: 'Online',
    weeklyEarningsUsd: 2640,
    monthlyGuaranteeRon: 11200,
    sparkAdoption: true,
  },
  {
    id: 'm-05',
    name: 'Elena V.',
    location: 'LA',
    status: 'Online',
    weeklyEarningsUsd: 4120,
    monthlyGuaranteeRon: 18500,
    sparkAdoption: true,
  },
  {
    id: 'm-06',
    name: 'Andreea C.',
    location: 'Cluj Andrei Mureșanu',
    status: 'Offline',
    weeklyEarningsUsd: 1980,
    monthlyGuaranteeRon: 8600,
    sparkAdoption: true,
  },
  {
    id: 'm-07',
    name: 'Sofia G.',
    location: 'Bogotá',
    status: 'Online',
    weeklyEarningsUsd: 2510,
    monthlyGuaranteeRon: 10900,
    sparkAdoption: true,
  },
  {
    id: 'm-08',
    name: 'Diana T.',
    location: 'București Unirii',
    status: 'Offline',
    weeklyEarningsUsd: 1650,
    monthlyGuaranteeRon: 7200,
    sparkAdoption: false,
  },
  {
    id: 'm-09',
    name: 'Ioana S.',
    location: 'Pitești Complex Fortuna',
    status: 'Online',
    weeklyEarningsUsd: 2340,
    monthlyGuaranteeRon: 10200,
    sparkAdoption: true,
  },
  {
    id: 'm-10',
    name: 'Cristina L.',
    location: 'Cluj Andrei Mureșanu',
    status: 'Online',
    weeklyEarningsUsd: 2180,
    monthlyGuaranteeRon: 9400,
    sparkAdoption: true,
  },
];

const LAST_7_DAYS_DATA: DailyEarningsPoint[] = [
  { day: 'Lun', totalUsd: 10240, bucurestiUsd: 4650, clujUsd: 3120, pitestiUsd: 2470 },
  { day: 'Mar', totalUsd: 11180, bucurestiUsd: 5020, clujUsd: 3440, pitestiUsd: 2720 },
  { day: 'Mie', totalUsd: 9890, bucurestiUsd: 4410, clujUsd: 3080, pitestiUsd: 2400 },
  { day: 'Joi', totalUsd: 11920, bucurestiUsd: 5380, clujUsd: 3690, pitestiUsd: 2850 },
  { day: 'Vin', totalUsd: 13480, bucurestiUsd: 6150, clujUsd: 4110, pitestiUsd: 3220 },
  { day: 'Sâm', totalUsd: 14120, bucurestiUsd: 6490, clujUsd: 4320, pitestiUsd: 3310 },
  { day: 'Dum', totalUsd: 12450, bucurestiUsd: 5640, clujUsd: 3820, pitestiUsd: 2990 },
];

export interface KPICardsProps {
  onlineModelsCount?: number;
  todayEarningsUsd?: number;
  sparkUsageRate?: number;
  directedTrafficLabel?: string;
}

export function KPICards({
  onlineModelsCount = 42,
  todayEarningsUsd = 12450,
  sparkUsageRate = 88,
  directedTrafficLabel = '$100,000+',
}: KPICardsProps) {
  const formattedEarnings = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(todayEarningsUsd);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {/* 1. Modele Online Acum */}
      <PremiumCard padding="sm" className="flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-[#A3A3A3]">
            Modele Online Acum
          </span>
          <Users className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
        </div>
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-mono text-3xl font-semibold tabular-nums text-[#F5F5F5]">
            {onlineModelsCount}
          </span>
          <span className="font-mono text-xs tabular-nums text-[#D4AF37]">
            +6 față de ieri
          </span>
        </div>
      </PremiumCard>

      {/* 2. Câștiguri Totale Azi */}
      <PremiumCard padding="sm" className="flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-[#A3A3A3]">
            Câștiguri Totale Azi
          </span>
          <DollarSign className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
        </div>
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-mono text-3xl font-semibold tabular-nums text-[#D4AF37]">
            {formattedEarnings}
          </span>
          <span className="font-mono text-xs tabular-nums text-[#D4AF37]">
            +18.4%
          </span>
        </div>
      </PremiumCard>

      {/* 3. Rata de Utilizare Ecosistem AI cu bară de progres aurie */}
      <PremiumCard padding="sm" className="flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-[#A3A3A3]">
            Rata de Utilizare Ecosistem AI
          </span>
          <Sparkles className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <div className="flex items-baseline justify-between">
            <span className="font-mono text-3xl font-semibold tabular-nums text-[#F5F5F5]">
              {sparkUsageRate}%
            </span>
            <span className="font-mono text-xs tabular-nums text-[#D4AF37]">
              AI Zero-Typing activ
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={sparkUsageRate}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Rata de Utilizare Ecosistem AI"
            className="h-2 w-full overflow-hidden rounded-full bg-[#242424]"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#B5952F] via-[#D4AF37] to-[#E6C766] transition-all duration-300"
              style={{ width: `${Math.min(100, Math.max(0, sparkUsageRate))}%` }}
            />
          </div>
        </div>
      </PremiumCard>

      {/* 4. Trafic Direcționat */}
      <PremiumCard padding="sm" className="flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-[#A3A3A3]">
            Trafic Direcționat
          </span>
          <Globe className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
        </div>
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-mono text-2xl font-semibold tabular-nums text-[#F5F5F5]">
            {directedTrafficLabel}{' '}
            <span className="text-sm font-normal text-[#A3A3A3]">lunar</span>
          </span>
          <span className="font-mono text-xs tabular-nums text-[#D4AF37]">
            Activ 5 sedii
          </span>
        </div>
      </PremiumCard>
    </div>
  );
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; payload: DailyEarningsPoint }>;
  label?: string;
}

function ChartTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const value = payload[0].value;
  return (
    <div className="rounded-lg border border-[#2A2A2A] bg-[#141414] px-3.5 py-2.5 shadow-xl">
      <p className="text-[11px] font-medium text-[#A3A3A3]">{label} · Ultimele 7 zile</p>
      <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#D4AF37]">
        ${new Intl.NumberFormat('en-US').format(value)}
      </p>
      <p className="mt-0.5 font-mono text-[11px] tabular-nums text-[#A3A3A3]">
        Minim Garantat: ${new Intl.NumberFormat('en-US').format(DAILY_GUARANTEE_BENCHMARK_USD)}
      </p>
    </div>
  );
}

export function TrafficAnalyticsChart({
  data = LAST_7_DAYS_DATA,
}: {
  data?: DailyEarningsPoint[];
}) {
  const [selectedSeries, setSelectedSeries] = useState<
    'totalUsd' | 'bucurestiUsd' | 'clujUsd' | 'pitestiUsd'
  >('totalUsd');

  const seriesMeta = {
    totalUsd: { label: 'Toate Sediile', floor: DAILY_GUARANTEE_BENCHMARK_USD },
    bucurestiUsd: { label: 'București Unirii', floor: 4200 },
    clujUsd: { label: 'Cluj Andrei Mureșanu', floor: 2900 },
    pitestiUsd: { label: 'Pitești Complex Fortuna', floor: 2100 },
  }[selectedSeries];

  const weeklySum = useMemo(
    () => data.reduce((sum, item) => sum + item[selectedSeries], 0),
    [data, selectedSeries]
  );

  return (
    <PremiumCard padding="md" className="space-y-5">
      <div className="flex flex-col gap-4 border-b border-[#2A2A2A] pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
            <h2 className="text-base font-semibold text-[#F5F5F5]">
              Evoluția Câștigurilor · Ultimele 7 Zile
            </h2>
          </div>
          <p className="text-xs text-[#A3A3A3]">
            Volum cumulat 7 zile ({seriesMeta.label}):{' '}
            <span className="font-mono font-semibold tabular-nums text-[#D4AF37]">
              ${new Intl.NumberFormat('en-US').format(weeklySum)}
            </span>
          </p>
        </div>

        <div
          role="group"
          aria-label="Filtru sediu grafic"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#2A2A2A] bg-[#0E0E0E] p-1 self-start"
        >
          {(
            [
              ['totalUsd', 'Total'],
              ['bucurestiUsd', 'București'],
              ['clujUsd', 'Cluj'],
              ['pitestiUsd', 'Pitești'],
            ] as const
          ).map(([key, label]) => {
            const active = selectedSeries === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedSeries(key)}
                className={[
                  'rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0',
                  active
                    ? 'bg-[#D4AF37] text-[#0A0A0A] font-semibold'
                    : 'text-[#A3A3A3] hover:text-[#F5F5F5]',
                ].join(' ')}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-[290px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 14, right: 16, left: 0, bottom: 4 }}
          >
            <defs>
              <linearGradient id="studio20GoldGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.28} />
                <stop offset="95%" stopColor="#D4AF37" stopOpacity={0.01} />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="#242424"
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="day"
              stroke="#737373"
              tick={{ fill: '#A3A3A3', fontSize: 12 }}
              axisLine={{ stroke: '#2A2A2A' }}
              tickLine={false}
            />

            <YAxis
              stroke="#737373"
              tick={{ fill: '#A3A3A3', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(val: number) => `$${(val / 1000).toFixed(0)}k`}
              width={48}
            />

            <Tooltip content={<ChartTooltip />} />

            <ReferenceLine
              y={seriesMeta.floor}
              stroke="#D4AF37"
              strokeDasharray="5 5"
              strokeOpacity={0.75}
              label={{
                value: 'Minim Garantat',
                position: 'insideTopRight',
                fill: '#D4AF37',
                fontSize: 11,
              }}
            />

            <Area
              type="monotone"
              dataKey={selectedSeries}
              stroke="#D4AF37"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#studio20GoldGradient)"
              activeDot={{
                r: 5,
                fill: '#D4AF37',
                stroke: '#0A0A0A',
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </PremiumCard>
  );
}

export function ModelRosterTable({
  models = ROSTER_MODELS,
}: {
  models?: StudioRosterModel[];
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Toate' | 'Online' | 'Offline'>('Toate');
  const [locationFilter, setLocationFilter] = useState<string>('Toate');

  const locationOptions = useMemo(
    () => [
      'Toate',
      'București Unirii',
      'Cluj Andrei Mureșanu',
      'Pitești Complex Fortuna',
      'LA',
      'Bogotá',
    ],
    []
  );

  const filteredModels = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return models.filter((model) => {
      if (statusFilter !== 'Toate' && model.status !== statusFilter) {
        return false;
      }
      if (locationFilter !== 'Toate' && model.location !== locationFilter) {
        return false;
      }
      if (
        query &&
        !model.name.toLowerCase().includes(query) &&
        !model.location.toLowerCase().includes(query)
      ) {
        return false;
      }
      return true;
    });
  }, [models, searchQuery, statusFilter, locationFilter]);

  const resetFilters = () => {
    setSearchQuery('');
    setStatusFilter('Toate');
    setLocationFilter('Toate');
  };

  return (
    <PremiumCard padding="none" className="overflow-hidden">
      {/* Toolbar Tabel */}
      <div className="flex flex-col gap-4 border-b border-[#2A2A2A] p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-0.5">
          <h2 className="text-base font-semibold text-[#F5F5F5]">
            Roster Modele Active
          </h2>
          <p className="text-xs text-[#A3A3A3]">
            Monitorizare performanță săptămânală și prag garanție 10.000 lei
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Căutare rapidă */}
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#A3A3A3]"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Caută model sau sediu..."
              aria-label="Caută model sau sediu"
              className="h-9 w-52 rounded-lg border border-[#2A2A2A] bg-[#0A0A0A] pl-9 pr-3 text-xs text-[#F5F5F5] placeholder:text-[#737373] focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
            />
          </div>

          {/* Filtru Status */}
          <div
            role="group"
            aria-label="Filtru status"
            className="inline-flex items-center gap-1 rounded-lg border border-[#2A2A2A] bg-[#0A0A0A] p-0.5"
          >
            {(['Toate', 'Online', 'Offline'] as const).map((status) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={[
                    'rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap',
                    active
                      ? 'bg-[#D4AF37] text-[#0A0A0A] font-semibold'
                      : 'text-[#A3A3A3] hover:text-[#F5F5F5]',
                  ].join(' ')}
                >
                  {status}
                </button>
              );
            })}
          </div>

          {/* Filtru Locație */}
          <select
            aria-label="Filtrează după locație"
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="h-9 rounded-lg border border-[#2A2A2A] bg-[#0A0A0A] px-3 text-xs text-[#F5F5F5] focus:border-[#D4AF37] focus:outline-none cursor-pointer"
          >
            {locationOptions.map((loc) => (
              <option key={loc} value={loc} className="bg-[#141414]">
                {loc === 'Toate' ? 'Toate locațiile' : loc}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Tabel */}
      {filteredModels.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center">
          <p className="text-sm font-medium text-[#F5F5F5]">
            Niciun model nu corespunde filtrelor selectate
          </p>
          <p className="text-xs text-[#A3A3A3]">
            Ajustează căutarea sau resetează filtrele pentru a vedea întregul roster.
          </p>
          <GoldButton
            variant="outline"
            size="sm"
            onClick={resetFilters}
            icon={<X className="h-3.5 w-3.5" aria-hidden="true" />}
            iconPosition="left"
          >
            Resetează filtrele
          </GoldButton>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#2A2A2A] bg-[#0E0E0E] text-[11px] font-medium uppercase tracking-wider text-[#A3A3A3]">
                <th scope="col" className="px-5 py-3">
                  Nume
                </th>
                <th scope="col" className="px-5 py-3">
                  Locație
                </th>
                <th scope="col" className="px-5 py-3">
                  Status
                </th>
                <th scope="col" className="px-5 py-3 text-right">
                  Câștiguri Săptămânale
                </th>
                <th scope="col" className="px-5 py-3 min-w-[240px]">
                  Progres Garanție 10.000 lei
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#222222] text-sm">
              {filteredModels.map((model) => {
                const rawPercent = Math.round(
                  (model.monthlyGuaranteeRon / GUARANTEE_TARGET_RON) * 100
                );
                const barWidth = Math.min(100, rawPercent);
                const isTargetMet = rawPercent >= 100;
                const isOnline = model.status === 'Online';

                return (
                  <tr
                    key={model.id}
                    className="h-12 transition-colors hover:bg-[#191919]"
                  >
                    <td className="px-5 py-3 font-medium text-[#F5F5F5] whitespace-nowrap">
                      {model.name}
                    </td>

                    <td className="px-5 py-3 text-xs text-[#A3A3A3] whitespace-nowrap">
                      {model.location}
                    </td>

                    <td className="px-5 py-3 whitespace-nowrap">
                      <span className="inline-flex items-center gap-2 text-xs font-medium">
                        <span
                          aria-hidden="true"
                          className={[
                            'h-2 w-2 rounded-full',
                            isOnline ? 'bg-[#10B981]' : 'bg-[#737373]',
                          ].join(' ')}
                        />
                        <span
                          className={
                            isOnline ? 'text-[#F5F5F5]' : 'text-[#A3A3A3]'
                          }
                        >
                          {model.status}
                        </span>
                      </span>
                    </td>

                    <td className="px-5 py-3 text-right font-mono text-sm font-semibold tabular-nums text-[#D4AF37] whitespace-nowrap">
                      ${new Intl.NumberFormat('en-US').format(model.weeklyEarningsUsd)}
                    </td>

                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#242424]">
                          <div
                            className={[
                              'h-full rounded-full transition-all duration-300',
                              isTargetMet
                                ? 'bg-gradient-to-r from-[#B5952F] to-[#D4AF37]'
                                : 'bg-[#7A6522]',
                            ].join(' ')}
                            style={{ width: `${barWidth}%` }}
                          />
                        </div>
                        <span
                          className={[
                            'w-24 text-right font-mono text-xs tabular-nums whitespace-nowrap',
                            isTargetMet
                              ? 'font-semibold text-[#D4AF37]'
                              : 'text-[#A3A3A3]',
                          ].join(' ')}
                        >
                          {rawPercent}% ({new Intl.NumberFormat('ro-RO').format(model.monthlyGuaranteeRon)} lei)
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </PremiumCard>
  );
}

type DashboardTab = 'performance' | 'recruitment';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<DashboardTab>('performance');

  return (
    <div className="mx-auto max-w-[1360px] space-y-6 px-6 py-8 lg:px-10 lg:py-10">
      {/* Header Operațional Manageri */}
      <div className="flex flex-col gap-4 border-b border-[#2A2A2A] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#D4AF37]">
            Studio20 Operations · Management B2B
          </p>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
            Panou de Control Performanță
          </h1>
          <p className="text-xs text-[#A3A3A3]">
            Raportare consolidată · Manager Robert Vanderty · 5 sedii active
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Secțiuni Dashboard Manager"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#2A2A2A] bg-[#141414] p-1 self-start lg:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'performance'}
            onClick={() => setActiveTab('performance')}
            className={[
              'rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap',
              activeTab === 'performance'
                ? 'bg-[#D4AF37] text-[#0A0A0A] font-semibold'
                : 'text-[#A3A3A3] hover:text-[#F5F5F5]',
            ].join(' ')}
          >
            Performanță &amp; Roster
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'recruitment'}
            onClick={() => setActiveTab('recruitment')}
            className={[
              'rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap',
              activeTab === 'recruitment'
                ? 'bg-[#D4AF37] text-[#0A0A0A] font-semibold'
                : 'text-[#A3A3A3] hover:text-[#F5F5F5]',
            ].join(' ')}
          >
            Recruitment Auto-Pilot
          </button>
        </div>
      </div>

      {activeTab === 'performance' ? (
        <div className="space-y-6">
          {/* 1. KPICards */}
          <KPICards />

          {/* 2. TrafficAnalyticsChart */}
          <TrafficAnalyticsChart />

          {/* 3. ModelRosterTable */}
          <ModelRosterTable />
        </div>
      ) : (
        <RecruitmentAutoPilot />
      )}
    </div>
  );
}
