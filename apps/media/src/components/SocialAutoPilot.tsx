import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import {
  AtSign,
  CalendarClock,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Crown,
  Film,
  Flame,
  Globe,
  Image as ImageIcon,
  Rocket,
  Send,
  Sparkles,
} from 'lucide-react';
import { GoldButton, PremiumCard } from '@/packages/ui';
import { MEDIA_ASSETS } from '@/apps/media';
import type { GeneratedVideoPayload } from './VideoTeaserGenerator';

export interface MediaLibraryItem {
  id: string;
  type: 'photo' | 'video';
  title: string;
  subtitle: string;
  thumbnailUrl: string;
  meta: string;
}

export type SocialPlatformId =
  | 'twitter'
  | 'instagram'
  | 'reddit'
  | 'facebook'
  | 'onlyfans';

interface PlatformOption {
  id: SocialPlatformId;
  label: string;
  icon: typeof AtSign;
  toneTag: string;
}

export interface SocialAutoPilotProps {
  latestVideo?: GeneratedVideoPayload | null;
}

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

const DEFAULT_MEDIA_ITEMS: MediaLibraryItem[] = [
  {
    id: 'media-photo-1',
    type: 'photo',
    title: 'Penthouse Golden Hour',
    subtitle: 'Generat Fooocus · 16:9',
    thumbnailUrl: MEDIA_ASSETS.heroPenthouse,
    meta: 'Azi · 14:20',
  },
  {
    id: 'media-photo-2',
    type: 'photo',
    title: 'Editorial Suite Unirii',
    subtitle: 'Decupaj Rembg · PNG',
    thumbnailUrl: MEDIA_ASSETS.bucurestiUnirii,
    meta: 'Azi · 12:45',
  },
  {
    id: 'media-video-1',
    type: 'video',
    title: 'Teaser Promo 12s · Deep House',
    subtitle: 'Video Teaser · 4 cadre',
    thumbnailUrl: MEDIA_ASSETS.clujMuresanu,
    meta: 'Azi · 11:10',
  },
];

const PLATFORMS: PlatformOption[] = [
  {
    id: 'twitter',
    label: 'Twitter/X',
    icon: AtSign,
    toneTag: 'Teaser Direct + CTA',
  },
  {
    id: 'instagram',
    label: 'Instagram (Stories & Post)',
    icon: Camera,
    toneTag: 'Safe-for-Work + Emoji',
  },
  {
    id: 'reddit',
    label: 'Reddit',
    icon: Flame,
    toneTag: 'Titlu Explicit & Catchy',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    icon: Globe,
    toneTag: 'Lifestyle & Comunitate',
  },
  {
    id: 'onlyfans',
    label: 'OnlyFans (Teaser Link)',
    icon: Crown,
    toneTag: 'VIP Exclusiv + PPV',
  },
];

function buildPlatformCaption(
  platform: SocialPlatformId,
  item: MediaLibraryItem
): string {
  const isVideo = item.type === 'video';

  switch (platform) {
    case 'reddit':
      return isVideo
        ? `[F] Am filmat un teaser de 12 secunde chiar înainte de show-ul privat din seara asta... cine vrea versiunea completă necenzurată în DM? 🔥😈`
        : `[F] Un preview din ședința foto de azi (${item.title}) — am lăsat puțin loc imaginației, restul e pe linkul VIP 👀🔥`;
    case 'instagram':
      return isVideo
        ? `Lumină caldă, vibe de seară și puțin mister ✨🖤 Ne vedem live mai târziu — link în Bio! 🥂💫 #LuxuryMood #NightVibes #StudioLife`
        : `Golden hour în cel mai elegant cadru ✨📸 Ce părere ai de noua atmosferă? Spune-mi în comentarii 🖤👑 #Editorial #Glamour #GoldenHour`;
    case 'twitter':
      return isVideo
        ? `Noul meu teaser de 12s tocmai a fost postat 👀✨ Show-ul privat începe în scurt timp — intră din linkul de mai jos înainte să devină aglomerat! 🔥👇`
        : `Cadru nou din seria "${item.title}" 🖤 Dacă îți place preview-ul, așteaptă să vezi setul complet pe profilul VIP 👇✨`;
    case 'facebook':
      return isVideo
        ? `Seara începe cu energie bună și un clip scurt din culise ✨ Mulțumesc tuturor celor care mă susțineți zilnic! Ne vedem online diseară.`
        : `O nouă ședință foto în lumină caldă 🥂 Care dintre cadre vi se pare mai reușit? Vă aștept cu drag la discuții diseară!`;
    case 'onlyfans':
      return isVideo
        ? `👑 VIP EXCLUSIVE: Tocmai am încărcat teaserul "${item.title}"! Deblochează clipul complet HD în mesajele private sau prinde locul tău la show-ul privat de diseară 💎`
        : `💎 NOU ÎN FEED: Setul complet "${item.title}" te așteaptă acum în galeria privată — trimite un mesaj pentru bonusul VIP de bun venit ✨`;
  }
}

export default function SocialAutoPilot({ latestVideo }: SocialAutoPilotProps) {
  const mediaItems = useMemo<MediaLibraryItem[]>(() => {
    if (!latestVideo) return DEFAULT_MEDIA_ITEMS;
    return [
      DEFAULT_MEDIA_ITEMS[0],
      DEFAULT_MEDIA_ITEMS[1],
      {
        id: latestVideo.id,
        type: 'video',
        title: latestVideo.title,
        subtitle: `${latestVideo.transitionStyle} · ${latestVideo.photoCount} cadre`,
        thumbnailUrl: latestVideo.thumbnailUrl,
        meta: 'Generat acum',
      },
    ];
  }, [latestVideo]);

  const [selectedMediaId, setSelectedMediaId] = useState<string>(
    mediaItems[0].id
  );
  const [selectedPlatforms, setSelectedPlatforms] = useState<
    SocialPlatformId[]
  >(['twitter', 'instagram', 'reddit']);

  // AI Captions Accordion state
  const [captionsGenerated, setCaptionsGenerated] = useState(false);
  const [isGeneratingCaptions, setIsGeneratingCaptions] = useState(false);
  const [expandedPlatform, setExpandedPlatform] =
    useState<SocialPlatformId | null>('reddit');
  const [copiedPlatform, setCopiedPlatform] =
    useState<SocialPlatformId | null>(null);

  // Scheduling state
  const [scheduleMode, setScheduleMode] = useState<'now' | 'later'>('now');
  const [scheduledDateTime, setScheduledDateTime] = useState('2026-12-12T21:30');

  // Campaign launch state
  const [isLaunching, setIsLaunching] = useState(false);
  const [campaignSuccess, setCampaignSuccess] = useState<string | null>(null);

  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (latestVideo) {
      setSelectedMediaId(latestVideo.id);
    }
  }, [latestVideo]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const selectedMedia =
    mediaItems.find((m) => m.id === selectedMediaId) ?? mediaItems[0];

  const togglePlatform = (id: SocialPlatformId) => {
    setCampaignSuccess(null);
    setSelectedPlatforms((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleGenerateCaptions = async () => {
    if (selectedPlatforms.length === 0) return;
    setIsGeneratingCaptions(true);
    await new Promise((resolve) => setTimeout(resolve, 550));
    setIsGeneratingCaptions(false);
    setCaptionsGenerated(true);
    setExpandedPlatform(selectedPlatforms[0]);
  };

  const handleCopyCaption = async (
    platform: SocialPlatformId,
    text: string
  ) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      // ignore clipboard errors in restricted frames
    }
    setCopiedPlatform(platform);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedPlatform(null);
      copyTimerRef.current = null;
    }, 1500);
  };

  const handleLaunchCampaign = async () => {
    if (selectedPlatforms.length === 0) return;
    setIsLaunching(true);
    setCampaignSuccess(null);

    await new Promise((resolve) => setTimeout(resolve, 950));
    setIsLaunching(false);

    if (scheduleMode === 'now') {
      setCampaignSuccess(
        `Campania pentru „${selectedMedia.title}” a fost publicată pe ${selectedPlatforms.length} platforme.`
      );
    } else {
      setCampaignSuccess(
        `Campania pentru „${selectedMedia.title}” a fost programată pentru ${scheduledDateTime.replace('T', ' ')} pe ${selectedPlatforms.length} platforme.`
      );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE_LUXURY }}
        className="space-y-6"
      >
        {/* 1. SELECTOR CONȚINUT (Ultimele 3 elemente generate: 2 poze, 1 video) */}
        <PremiumCard padding="md" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2A2A2A] pb-3">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#F5F5F5]">
                Social Media Auto-Pilot
              </h2>
              <p className="text-xs text-[#A3A3A3]">
                Selectează conținutul din bibliotecă și distribuie simultan cu texte optimizate AI pe fiecare rețea.
              </p>
            </div>
            <span className="font-mono text-[11px] text-[#D4AF37]">
              Ultimele 3 elemente generate
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {mediaItems.map((item) => {
              const isSelected = item.id === selectedMedia.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedMediaId(item.id);
                    setCampaignSuccess(null);
                  }}
                  className={[
                    'flex items-center gap-3.5 rounded-xl border p-3 text-left transition-all cursor-pointer',
                    isSelected
                      ? 'border-[#D4AF37] bg-[#D4AF37]/10 shadow-[0_0_20px_-8px_rgba(212,175,55,0.4)]'
                      : 'border-[#2A2A2A] bg-[#0B0B0B] hover:border-[#3A3A3A]',
                  ].join(' ')}
                >
                  <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg border border-[#2A2A2A] bg-[#0A0A0A]">
                    <img
                      src={item.thumbnailUrl}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute bottom-1 right-1 inline-flex items-center gap-1 rounded bg-[#0A0A0A]/85 px-1.5 py-0.5 text-[10px] font-medium text-[#D4AF37]">
                      {item.type === 'video' ? (
                        <Film className="h-2.5 w-2.5" aria-hidden="true" />
                      ) : (
                        <ImageIcon className="h-2.5 w-2.5" aria-hidden="true" />
                      )}
                      {item.type === 'video' ? 'Video' : 'Foto'}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-[#F5F5F5]">
                        {item.title}
                      </p>
                      {isSelected && (
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#D4AF37]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <p className="truncate text-xs text-[#A3A3A3]">
                      {item.subtitle}
                    </p>
                    <p className="font-mono text-[10px] text-[#737373]">
                      {item.meta}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </PremiumCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* 2. SELECTOR PLATFORME + 3. AI CAPTION GENERATOR */}
          <PremiumCard padding="md" className="lg:col-span-7 space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#F5F5F5]">
                  2. Selectează Platformele de Distribuție
                </h3>
                <span className="font-mono text-[11px] tabular-nums text-[#D4AF37]">
                  {selectedPlatforms.length} / {PLATFORMS.length} active
                </span>
              </div>

              {/* Grid de toggle buttons cu iconițe lucide-react — selectată = fundal #D4AF37 + text negru */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {PLATFORMS.map((platform) => {
                  const Icon = platform.icon;
                  const active = selectedPlatforms.includes(platform.id);
                  return (
                    <button
                      key={platform.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => togglePlatform(platform.id)}
                      className={[
                        'flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all cursor-pointer',
                        active
                          ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0A0A0A] font-semibold shadow-[0_6px_20px_-8px_rgba(212,175,55,0.5)]'
                          : 'border-[#2A2A2A] bg-[#0B0B0B] text-[#F5F5F5] hover:border-[#D4AF37]/50',
                      ].join(' ')}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="truncate text-xs sm:text-sm">
                          {platform.label}
                        </span>
                      </div>
                      <span
                        className={[
                          'shrink-0 text-[10px] font-medium',
                          active ? 'text-[#0A0A0A]/80' : 'text-[#A3A3A3]',
                        ].join(' ')}
                      >
                        {active ? 'Activ' : 'Off'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. AI CAPTION GENERATOR */}
            <div className="space-y-4 border-t border-[#2A2A2A] pt-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-[#F5F5F5]">
                    3. AI Caption Generator
                  </h3>
                  <p className="text-xs text-[#A3A3A3]">
                    Adaptează tonul automat: safe-for-work pe Instagram, catchy/explicit pe Reddit.
                  </p>
                </div>

                <GoldButton
                  size="md"
                  variant="outline"
                  isLoading={isGeneratingCaptions}
                  disabled={selectedPlatforms.length === 0}
                  onClick={() => void handleGenerateCaptions()}
                  icon={<Sparkles className="h-4 w-4" aria-hidden="true" />}
                  iconPosition="left"
                >
                  Generează Captions AI pentru Platforme
                </GoldButton>
              </div>

              {/* Lista expandabilă (Accordion) cu textul adaptat */}
              {captionsGenerated && selectedPlatforms.length > 0 && (
                <div className="space-y-2.5">
                  {PLATFORMS.filter((p) => selectedPlatforms.includes(p.id)).map(
                    (platform) => {
                      const Icon = platform.icon;
                      const isExpanded = expandedPlatform === platform.id;
                      const captionText = buildPlatformCaption(
                        platform.id,
                        selectedMedia
                      );
                      const isCopied = copiedPlatform === platform.id;

                      return (
                        <div
                          key={platform.id}
                          className="overflow-hidden rounded-xl border border-[#2A2A2A] bg-[#0B0B0B]"
                        >
                          <div className="flex items-center justify-between gap-3 px-4 py-3">
                            <button
                              type="button"
                              aria-expanded={isExpanded}
                              onClick={() =>
                                setExpandedPlatform(
                                  isExpanded ? null : platform.id
                                )
                              }
                              className="flex flex-1 items-center gap-2.5 text-left cursor-pointer"
                            >
                              <Icon
                                className="h-4 w-4 shrink-0 text-[#D4AF37]"
                                aria-hidden="true"
                              />
                              <span className="text-xs font-semibold text-[#F5F5F5] sm:text-sm">
                                {platform.label}
                              </span>
                              <span className="hidden sm:inline-block rounded-full border border-[#2A2A2A] bg-[#141414] px-2 py-0.5 text-[10px] text-[#A3A3A3]">
                                {platform.toneTag}
                              </span>
                              <ChevronDown
                                className={[
                                  'ml-auto h-4 w-4 text-[#A3A3A3] transition-transform duration-200',
                                  isExpanded ? 'rotate-180 text-[#D4AF37]' : '',
                                ].join(' ')}
                                aria-hidden="true"
                              />
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                void handleCopyCaption(platform.id, captionText)
                              }
                              className={[
                                'inline-flex h-7 shrink-0 items-center gap-1.5 rounded-md border px-2.5 text-[11px] font-medium transition-colors cursor-pointer',
                                isCopied
                                  ? 'border-[#10B981] bg-[#10B981]/15 text-[#10B981]'
                                  : 'border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A0A0A]',
                              ].join(' ')}
                            >
                              {isCopied ? (
                                <>
                                  <Check className="h-3 w-3" aria-hidden="true" />
                                  <span>Copiat</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" aria-hidden="true" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>

                          {isExpanded && (
                            <div className="border-t border-[#2A2A2A] bg-[#0F0F0F] px-4 py-3 text-xs leading-relaxed text-[#F5F5F5]">
                              {captionText}
                            </div>
                          )}
                        </div>
                      );
                    }
                  )}
                </div>
              )}

              {selectedPlatforms.length === 0 && (
                <p className="text-xs text-[#EF4444]">
                  Selectează cel puțin o platformă pentru a genera captions AI.
                </p>
              )}
            </div>
          </PremiumCard>

          {/* 4. PROGRAMARE & 5. BUTON FINAL: LANSEAZĂ CAMPANIA */}
          <PremiumCard
            padding="md"
            elevated
            className="lg:col-span-5 space-y-6"
          >
            <div className="space-y-1 border-b border-[#2A2A2A] pb-3">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#D4AF37]">
                <CalendarClock className="h-4 w-4" aria-hidden="true" />
                <span>4. Programare &amp; Lansare</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-[#F5F5F5]">
                Rezumat Campanie Socială
              </h3>
            </div>

            {/* Toggle Postează Acum vs Programează pentru mai târziu */}
            <div className="space-y-3">
              <span className="block text-xs font-medium text-[#A3A3A3]">
                Momentul publicării
              </span>
              <div className="grid grid-cols-2 gap-2 rounded-xl border border-[#2A2A2A] bg-[#0B0B0B] p-1">
                <button
                  type="button"
                  onClick={() => setScheduleMode('now')}
                  className={[
                    'inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2.5 text-xs font-medium transition-colors cursor-pointer',
                    scheduleMode === 'now'
                      ? 'bg-[#D4AF37] text-[#0A0A0A] font-semibold'
                      : 'text-[#A3A3A3] hover:text-[#F5F5F5]',
                  ].join(' ')}
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Postează Acum</span>
                </button>

                <button
                  type="button"
                  onClick={() => setScheduleMode('later')}
                  className={[
                    'inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2.5 text-xs font-medium transition-colors cursor-pointer',
                    scheduleMode === 'later'
                      ? 'bg-[#D4AF37] text-[#0A0A0A] font-semibold'
                      : 'text-[#A3A3A3] hover:text-[#F5F5F5]',
                  ].join(' ')}
                >
                  <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Programează pentru mai târziu</span>
                </button>
              </div>

              {scheduleMode === 'later' && (
                <div className="space-y-1.5 pt-1">
                  <label
                    htmlFor="autopilot-schedule-datetime"
                    className="block text-xs font-medium text-[#A3A3A3]"
                  >
                    Data și ora publicării automate
                  </label>
                  <input
                    id="autopilot-schedule-datetime"
                    type="datetime-local"
                    value={scheduledDateTime}
                    onChange={(e) => setScheduledDateTime(e.target.value)}
                    className="h-12 w-full rounded-lg border border-[#2A2A2A] bg-[#0F0F0F] px-3.5 font-mono text-sm text-[#F5F5F5] [color-scheme:dark] focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/25"
                  />
                </div>
              )}
            </div>

            {/* Sumar vizual */}
            <div className="space-y-2.5 rounded-xl border border-[#2A2A2A] bg-[#0B0B0B] p-4 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#A3A3A3]">Conținut selectat:</span>
                <span className="font-medium text-[#F5F5F5]">
                  {selectedMedia.title}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#A3A3A3]">Rețele active:</span>
                <span className="font-mono text-[#D4AF37]">
                  {selectedPlatforms.length} platforme
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#A3A3A3]">Lansare:</span>
                <span className="font-mono text-[#10B981]">
                  {scheduleMode === 'now'
                    ? 'Imediat'
                    : scheduledDateTime.replace('T', ' ')}
                </span>
              </div>
            </div>

            {campaignSuccess && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-2.5 rounded-xl border border-[#10B981]/45 bg-[#10B981]/10 p-3.5 text-xs text-[#10B981]"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>{campaignSuccess}</span>
              </motion.div>
            )}

            {/* 5. Buton final: Lansează Campania */}
            <GoldButton
              size="xl"
              fullWidth
              isLoading={isLaunching}
              disabled={selectedPlatforms.length === 0}
              onClick={() => void handleLaunchCampaign()}
              icon={<Rocket className="h-5 w-5" aria-hidden="true" />}
            >
              Lansează Campania
            </GoldButton>
          </PremiumCard>
        </div>
      </motion.div>
    </MotionConfig>
  );
}
