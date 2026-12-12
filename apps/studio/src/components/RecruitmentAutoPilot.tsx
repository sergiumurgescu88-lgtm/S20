import React, { useMemo, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import {
  Briefcase,
  CheckCircle2,
  Globe,
  Languages,
  Megaphone,
  Share2,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { GoldButton, PremiumCard, StudioInput } from '@/packages/ui';

export type AdLanguage = 'RO' | 'EN' | 'ES' | 'FR' | 'DE';
export type LeadStatus = 'Nouă' | 'Interviu Programat' | 'Angajată';

export interface GeneratedJobAd {
  id: string;
  channel: 'Facebook Ads' | 'LinkedIn Talent' | 'Site-uri de Joburi';
  language: AdLanguage;
  headline: string;
  body: string;
  targetAudience: string;
  status: 'Publicat cu succes';
}

export interface CandidateLead {
  id: string;
  name: string;
  age: number;
  city: string;
  source: string;
  appliedAt: string;
  status: LeadStatus;
}

interface DailyLeadPoint {
  day: string;
  leads: number;
}

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

const LANGUAGE_LABELS: Record<AdLanguage, string> = {
  RO: 'RO — Română',
  EN: 'EN — English',
  ES: 'ES — Español',
  FR: 'FR — Français',
  DE: 'DE — Deutsch',
};

const INITIAL_LEADS: CandidateLead[] = [
  {
    id: 'lead-1',
    name: 'Maria I.',
    age: 22,
    city: 'Cluj',
    source: 'IG Story',
    appliedAt: 'Azi',
    status: 'Nouă',
  },
  {
    id: 'lead-2',
    name: 'Elena V.',
    age: 24,
    city: 'București Unirii',
    source: 'Facebook Ad - EN',
    appliedAt: 'Azi',
    status: 'Interviu Programat',
  },
  {
    id: 'lead-3',
    name: 'Sofia M.',
    age: 21,
    city: 'Pitești',
    source: 'LinkedIn Ad - RO',
    appliedAt: 'Ieri',
    status: 'Angajată',
  },
  {
    id: 'lead-4',
    name: 'Daria P.',
    age: 25,
    city: 'Remote (Acasă)',
    source: 'Instagram Story',
    appliedAt: 'Ieri',
    status: 'Interviu Programat',
  },
  {
    id: 'lead-5',
    name: 'Camelia R.',
    age: 23,
    city: 'Cluj',
    source: 'Job Board - EN',
    appliedAt: 'Acum 2 zile',
    status: 'Nouă',
  },
];

const LEADS_LAST_7_DAYS: DailyLeadPoint[] = [
  { day: 'Lun', leads: 11 },
  { day: 'Mar', leads: 15 },
  { day: 'Mie', leads: 14 },
  { day: 'Joi', leads: 19 },
  { day: 'Vin', leads: 24 },
  { day: 'Sâm', leads: 29 },
  { day: 'Dum', leads: 27 },
];

function generateLocalizedAds(
  requirements: string,
  language: AdLanguage
): GeneratedJobAd[] {
  const focusNote =
    requirements.trim() ||
    'Căutăm modele pentru sediul din Cluj, vorbitor de engleză';

  switch (language) {
    case 'EN':
      return [
        {
          id: 'ad-fb-en',
          channel: 'Facebook Ads',
          language: 'EN',
          headline: 'Luxury Studio20 · Guaranteed 10,000 RON + AI Support',
          body: `${focusNote}. Work in 5-star suites or remotely with full legal contract, up to 70% commission, and Studio20 Ecosistem AI helping every shift.`,
          targetAudience: 'Women 18–32 · Bucharest / Cluj / Remote',
          status: 'Publicat cu succes',
        },
        {
          id: 'ad-li-en',
          channel: 'LinkedIn Talent',
          language: 'EN',
          headline: 'Digital Entertainment Creator · Private Coaching & 70% Share',
          body: `Studio20 (est. 2000) is expanding. Criteria: ${focusNote}. Dedicated personal trainers, guaranteed base income, and automated social promotion.`,
          targetAudience: 'English Speakers · Hospitality & Creators',
          status: 'Publicat cu succes',
        },
        {
          id: 'ad-jb-en',
          channel: 'Site-uri de Joburi',
          language: 'EN',
          headline: 'Online Model / Live Host — Zero Experience Needed',
          body: `${focusNote}. Legal contract from day one, 100% confidentiality (Romania geo-block), and Zero Typing AI assistant included.`,
          targetAudience: 'eJobs / BestJobs / EuroJobs Premium',
          status: 'Publicat cu succes',
        },
      ];
    case 'ES':
      return [
        {
          id: 'ad-fb-es',
          channel: 'Facebook Ads',
          language: 'ES',
          headline: 'Studio20 Lujo · Mínimo Garantizado y Ecosistema AI',
          body: `${focusNote}. Contrato 100% legal, comisión de hasta el 70% e ingresos reales desde el primer mes con soporte completo.`,
          targetAudience: 'Mujeres 18–32 · Presencial / Remoto',
          status: 'Publicat cu succes',
        },
        {
          id: 'ad-li-es',
          channel: 'LinkedIn Talent',
          language: 'ES',
          headline: 'Creadora de Contenido VIP · Formación Personalizada',
          body: `Más de 26 años de experiencia. Perfil: ${focusNote}. Entrenadores dedicados y privacidad garantizada.`,
          targetAudience: 'Talento Bilingüe · Marketing & Live',
          status: 'Publicat cu succes',
        },
        {
          id: 'ad-jb-es',
          channel: 'Site-uri de Joburi',
          language: 'ES',
          headline: 'Modelo Online Studio20 — Sin Experiencia Previa',
          body: `${focusNote}. Horario flexible, pagos puntuales y asistente AI que traduce en tiempo real.`,
          targetAudience: 'Portales Internacionales de Empleo',
          status: 'Publicat cu succes',
        },
      ];
    case 'FR':
      return [
        {
          id: 'ad-fb-fr',
          channel: 'Facebook Ads',
          language: 'FR',
          headline: 'Studio20 Prestige · Revenu Garanti & Assistant AI',
          body: `${focusNote}. Contrat légal transparent, jusqu’à 70% de commission et confidentialité totale dès le premier jour.`,
          targetAudience: 'Femmes 18–32 · Studio ou Télétravail',
          status: 'Publicat cu succes',
        },
        {
          id: 'ad-li-fr',
          channel: 'LinkedIn Talent',
          language: 'FR',
          headline: 'Créatrice Digitale & Hôtesse Live · Coaching Dédié',
          body: `Rejoignez Studio20 depuis 2000. Critères : ${focusNote}. Équipe complète et promotion automatisée sur les réseaux.`,
          targetAudience: 'Profils Bilingues · Création & Luxe',
          status: 'Publicat cu succes',
        },
        {
          id: 'ad-jb-fr',
          channel: 'Site-uri de Joburi',
          language: 'FR',
          headline: 'Modèle Live Studio20 — Débutantes Acceptées',
          body: `${focusNote}. Aucune expérience requise, traduction instantanée par AI et horaires flexibles.`,
          targetAudience: 'Plateformes Emploi Europe',
          status: 'Publicat cu succes',
        },
      ];
    case 'DE':
      return [
        {
          id: 'ad-fb-de',
          channel: 'Facebook Ads',
          language: 'DE',
          headline: 'Studio20 Luxury · Garantiertes Einkommen & AI-Assistent',
          body: `${focusNote}. 100% legaler Vertrag, bis zu 70% Provision und absolute Diskretion in unseren Luxus-Suiten oder im Homeoffice.`,
          targetAudience: 'Frauen 18–32 · Studio / Remote',
          status: 'Publicat cu succes',
        },
        {
          id: 'ad-li-de',
          channel: 'LinkedIn Talent',
          language: 'DE',
          headline: 'Live Entertainment Host · Persönliches Coaching',
          body: `Seit 2000 führend. Gesucht: ${focusNote}. Dedizierte Trainer und automatisiertes Social-Media-Marketing.`,
          targetAudience: 'Englischsprachige Talente',
          status: 'Publicat cu succes',
        },
        {
          id: 'ad-jb-de',
          channel: 'Site-uri de Joburi',
          language: 'DE',
          headline: 'Online-Model bei Studio20 — Auch ohne Vorkenntnisse',
          body: `${focusNote}. Flexible Schichten, garantierte Auszahlung und Echtzeit-Übersetzung durch Studio20 AI.`,
          targetAudience: 'Jobportale DACH & EU',
          status: 'Publicat cu succes',
        },
      ];
    case 'RO':
    default:
      return [
        {
          id: 'ad-fb-ro',
          channel: 'Facebook Ads',
          language: 'RO',
          headline: 'Studio20 · Minim Garantat 10.000 lei & AI Integrat',
          body: `${focusNote}. Contract 100% legal, comision până la 70%, sedii de lux și asistent AI care traduce și răspunde instant în engleză.`,
          targetAudience: 'Femei 18–32 ani · București / Cluj / Pitești / Remote',
          status: 'Publicat cu succes',
        },
        {
          id: 'ad-li-ro',
          channel: 'LinkedIn Talent',
          language: 'RO',
          headline: 'Creator Conținut Premium · Training 1-la-1 & Promovare AI',
          body: `Din anul 2000 alături de modele. Cerințe: ${focusNote}. Trafic asigurat din buget de 100.000$+/lună și zero griji pentru social media.`,
          targetAudience: 'Vorbitori de Engleză · Comunicare & Lifestyle',
          status: 'Publicat cu succes',
        },
        {
          id: 'ad-jb-ro',
          channel: 'Site-uri de Joburi',
          language: 'RO',
          headline: 'Model Online Studio20 — Nu Ai Nevoie de Experiență',
          body: `${focusNote}. Confidențialitate totală (membrii din România blocați automat), program flexibil și suport complet din prima zi.`,
          targetAudience: 'eJobs · BestJobs · OLX Locuri de Muncă',
          status: 'Publicat cu succes',
        },
      ];
  }
}

interface LeadTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}

function LeadsTooltip({ active, payload, label }: LeadTooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  return (
    <div className="rounded-lg border border-[#2A2A2A] bg-[#141414] px-3 py-2 shadow-xl">
      <p className="text-[11px] text-[#A3A3A3]">{label}</p>
      <p className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#D4AF37]">
        {payload[0].value} candidate noi
      </p>
    </div>
  );
}

const STATUS_BADGE_STYLES: Record<LeadStatus, string> = {
  Nouă: 'border-[#D4AF37]/45 bg-[#D4AF37]/15 text-[#D4AF37]',
  'Interviu Programat':
    'border-[#3B82F6]/45 bg-[#3B82F6]/15 text-[#93C5FD]',
  Angajată: 'border-[#10B981]/45 bg-[#10B981]/15 text-[#10B981]',
};

const CHANNEL_ICON = {
  'Facebook Ads': Share2,
  'LinkedIn Talent': Globe,
  'Site-uri de Joburi': Briefcase,
} as const;

export default function RecruitmentAutoPilot() {
  const [requirements, setRequirements] = useState(
    'Căutăm modele pentru sediul din Cluj, vorbitor de engleză'
  );
  const [language, setLanguage] = useState<AdLanguage>('RO');
  const [isGeneratingAds, setIsGeneratingAds] = useState(false);
  const [generatedAds, setGeneratedAds] = useState<GeneratedJobAd[]>(() =>
    generateLocalizedAds(
      'Căutăm modele pentru sediul din Cluj, vorbitor de engleză',
      'RO'
    )
  );
  const [statusFilter, setStatusFilter] = useState<'TOATE' | LeadStatus>(
    'TOATE'
  );

  const filteredLeads = useMemo(() => {
    if (statusFilter === 'TOATE') return INITIAL_LEADS;
    return INITIAL_LEADS.filter((lead) => lead.status === statusFilter);
  }, [statusFilter]);

  const totalWeeklyLeads = useMemo(
    () => LEADS_LAST_7_DAYS.reduce((sum, item) => sum + item.leads, 0),
    []
  );

  const handleGenerateAndPublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGeneratingAds(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setGeneratedAds(generateLocalizedAds(requirements, language));
    setIsGeneratingAds(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="space-y-6">
        {/* 1. AI AD GENERATOR */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_LUXURY }}
        >
          <PremiumCard padding="md" className="space-y-6">
            <div className="flex flex-col gap-3 border-b border-[#2A2A2A] pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#D4AF37]">
                  <Megaphone className="h-4 w-4" aria-hidden="true" />
                  <span>Recruitment Auto-Pilot · Achiziție Modele</span>
                </div>
                <h2 className="font-display text-2xl font-semibold text-[#F5F5F5]">
                  AI Ad Generator
                </h2>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/40 bg-[#10B981]/10 px-3 py-1 text-xs font-medium text-[#10B981] self-start sm:self-auto">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>3 canale conectate (Meta, LinkedIn, Job Boards)</span>
              </span>
            </div>

            <form
              onSubmit={handleGenerateAndPublish}
              className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end"
            >
              <div className="lg:col-span-6">
                <StudioInput
                  label="Cerințe specifice"
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  leftIcon={<Sparkles className="h-4 w-4" />}
                />
              </div>

              <div className="lg:col-span-3 space-y-1.5">
                <label
                  htmlFor="recruitment-ad-language"
                  className="flex items-center gap-1.5 text-xs font-medium text-[#A3A3A3]"
                >
                  <Languages
                    className="h-3.5 w-3.5 text-[#D4AF37]"
                    aria-hidden="true"
                  />
                  <span>Limbi de publicare</span>
                </label>
                <select
                  id="recruitment-ad-language"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as AdLanguage)}
                  className="h-14 w-full rounded-lg border border-[#2A2A2A] bg-[#0F0F0F] px-3.5 text-sm text-[#F5F5F5] transition-colors hover:border-[#3A3A3A] focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/25 cursor-pointer"
                >
                  {(Object.keys(LANGUAGE_LABELS) as AdLanguage[]).map((code) => (
                    <option key={code} value={code}>
                      {LANGUAGE_LABELS[code]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-3">
                <GoldButton
                  type="submit"
                  size="lg"
                  fullWidth
                  isLoading={isGeneratingAds}
                  icon={<Sparkles className="h-4 w-4" aria-hidden="true" />}
                  className="h-14"
                >
                  Generează și Distribuie Anunțuri
                </GoldButton>
              </div>
            </form>

            {/* 3 Carduri cu anunțurile generate */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              {generatedAds.map((ad, idx) => {
                const ChannelIcon = CHANNEL_ICON[ad.channel];
                return (
                  <motion.article
                    key={ad.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: idx * 0.07,
                      ease: EASE_LUXURY,
                    }}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-[#2A2A2A] bg-[#0B0B0B] p-5 transition-colors hover:border-[#D4AF37]/50"
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#D4AF37]">
                          <ChannelIcon className="h-4 w-4" aria-hidden="true" />
                          <span>
                            {ad.channel} · {ad.language}
                          </span>
                        </div>

                        <span className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/45 bg-[#10B981]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#10B981]">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          <span>{ad.status}</span>
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-semibold leading-snug text-[#F5F5F5]">
                        {ad.headline}
                      </h3>

                      <p className="text-xs leading-relaxed text-[#A3A3A3]">
                        {ad.body}
                      </p>
                    </div>

                    <div className="border-t border-[#242424] pt-3 text-[11px] text-[#737373]">
                      Audiență: <span className="text-[#A3A3A3]">{ad.targetAudience}</span>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </PremiumCard>
        </motion.div>

        {/* 2. LEAD TRACKER (Tabel + Mini LineChart 7 zile) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Tabel Lead Tracker */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease: EASE_LUXURY }}
            className="lg:col-span-8 flex"
          >
            <PremiumCard padding="none" className="flex w-full flex-col overflow-hidden">
              <div className="flex flex-col gap-3 border-b border-[#2A2A2A] p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#D4AF37]">
                    <Users className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#F5F5F5]">
                      Lead Tracker
                    </h3>
                    <p className="text-xs text-[#A3A3A3]">
                      Candidate atrase automat prin campanii sociale &amp; job boards
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {(['TOATE', 'Nouă', 'Interviu Programat', 'Angajată'] as const).map(
                    (st) => {
                      const active = statusFilter === st;
                      return (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setStatusFilter(st)}
                          className={[
                            'rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer',
                            active
                              ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0A0A0A] font-semibold'
                              : 'border-[#2A2A2A] bg-[#0B0B0B] text-[#A3A3A3] hover:text-[#F5F5F5]',
                          ].join(' ')}
                        >
                          {st === 'TOATE' ? 'Toate' : st}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              <div className="overflow-x-auto flex-1">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#2A2A2A] bg-[#111111] text-[11px] font-medium uppercase tracking-wider text-[#A3A3A3]">
                      <th className="px-5 py-3">Nume Candidată</th>
                      <th className="px-4 py-3 text-center">Vârstă</th>
                      <th className="px-4 py-3">Oraș Dorit</th>
                      <th className="px-4 py-3">Sursă</th>
                      <th className="px-4 py-3">Data Aplicării</th>
                      <th className="px-5 py-3 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1E1E1E] text-sm">
                    {filteredLeads.map((lead) => (
                      <tr
                        key={lead.id}
                        className="transition-colors hover:bg-[#181818]"
                      >
                        <td className="px-5 py-3.5 font-medium text-[#F5F5F5] whitespace-nowrap">
                          {lead.name}
                        </td>
                        <td className="px-4 py-3.5 text-center font-mono text-xs tabular-nums text-[#A3A3A3]">
                          {lead.age}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-[#F5F5F5] whitespace-nowrap">
                          {lead.city}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-[#A3A3A3] whitespace-nowrap">
                          {lead.source}
                        </td>
                        <td className="px-4 py-3.5 font-mono text-xs text-[#A3A3A3] whitespace-nowrap">
                          {lead.appliedAt}
                        </td>
                        <td className="px-5 py-3.5 text-right whitespace-nowrap">
                          <span
                            className={[
                              'inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium',
                              STATUS_BADGE_STYLES[lead.status],
                            ].join(' ')}
                          >
                            {lead.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </PremiumCard>
          </motion.div>

          {/* Mini LineChart: Lead-uri primite în ultimele 7 zile */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.16, ease: EASE_LUXURY }}
            className="lg:col-span-4 flex"
          >
            <PremiumCard
              padding="md"
              elevated
              className="flex w-full flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-3 border-b border-[#2A2A2A] pb-3">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#D4AF37]">
                    <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Trend Săptămânal</span>
                  </div>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#F5F5F5]">
                    Lead-uri primite în ultimele 7 zile
                  </h3>
                </div>
                <span className="font-mono text-xl font-semibold tabular-nums text-[#D4AF37]">
                  {totalWeeklyLeads}
                </span>
              </div>

              <div className="h-[220px] w-full rounded-xl border border-[#242424] bg-[#0B0B0B] p-3">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={LEADS_LAST_7_DAYS}
                    margin={{ top: 10, right: 10, left: -18, bottom: 0 }}
                  >
                    <CartesianGrid
                      stroke="#1F1F1F"
                      strokeDasharray="3 3"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="day"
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
                    />
                    <Tooltip content={<LeadsTooltip />} />
                    <Line
                      type="monotone"
                      dataKey="leads"
                      stroke="#D4AF37"
                      strokeWidth={2.5}
                      dot={{ r: 3.5, fill: '#D4AF37', strokeWidth: 0 }}
                      activeDot={{
                        r: 5.5,
                        fill: '#D4AF37',
                        stroke: '#0A0A0A',
                        strokeWidth: 2,
                      }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <p className="text-xs text-[#A3A3A3]">
                Rată de conversie spre interviu:{' '}
                <span className="font-mono font-semibold text-[#10B981]">
                  +32% față de săptămâna trecută
                </span>
              </p>
            </PremiumCard>
          </motion.div>
        </div>
      </div>
    </MotionConfig>
  );
}
