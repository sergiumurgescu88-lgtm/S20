import React, { useEffect, useRef, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import {
  CheckCircle2,
  Film,
  FolderCheck,
  Image as ImageIcon,
  Music,
  Pause,
  Play,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Type,
  Upload,
  X,
} from 'lucide-react';
import { GoldButton, PremiumCard, StudioInput } from '@/packages/ui';
import { MEDIA_ASSETS } from '@/apps/media';

export type TransitionStyle = 'Smooth Fade' | 'Dynamic Zoom' | 'Beat Sync';
export type BackgroundMusic = 'Deep House' | 'Chill R&B' | 'No Music';
export type TextPosition = 'Bottom Center' | 'Top Right';

export interface TeaserPhotoItem {
  id: string;
  name: string;
  url: string;
}

export interface GeneratedVideoPayload {
  id: string;
  title: string;
  thumbnailUrl: string;
  durationSeconds: number;
  transitionStyle: TransitionStyle;
  music: BackgroundMusic;
  textOverlay: string;
  textPosition: TextPosition;
  photoCount: number;
}

export interface VideoTeaserGeneratorProps {
  onVideoSaved?: (video: GeneratedVideoPayload) => void;
}

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

const DEMO_PHOTOS: TeaserPhotoItem[] = [
  {
    id: 'demo-1',
    name: 'studio20_penthouse_01.jpg',
    url: MEDIA_ASSETS.heroPenthouse,
  },
  {
    id: 'demo-2',
    name: 'studio20_unirii_lounge_02.jpg',
    url: MEDIA_ASSETS.bucurestiUnirii,
  },
  {
    id: 'demo-3',
    name: 'studio20_cluj_suite_03.jpg',
    url: MEDIA_ASSETS.clujMuresanu,
  },
  {
    id: 'demo-4',
    name: 'studio20_vip_terrace_04.jpg',
    url: MEDIA_ASSETS.internationalHubs,
  },
];

const SELECT_CLASSES =
  'w-full h-12 rounded-lg border border-[#2A2A2A] bg-[#0F0F0F] px-3.5 text-sm text-[#F5F5F5] transition-colors hover:border-[#3A3A3A] focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/25 cursor-pointer';

export default function VideoTeaserGenerator({
  onVideoSaved,
}: VideoTeaserGeneratorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [photos, setPhotos] = useState<TeaserPhotoItem[]>(DEMO_PHOTOS.slice(0, 3));
  const [isDragging, setIsDragging] = useState(false);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

  // Configurator state (2 columns)
  const [transitionStyle, setTransitionStyle] =
    useState<TransitionStyle>('Smooth Fade');
  const [music, setMusic] = useState<BackgroundMusic>('Deep House');
  const [textOverlay, setTextOverlay] = useState('Join my private show tonight');
  const [textPosition, setTextPosition] = useState<TextPosition>('Bottom Center');

  // Preview player & generation state
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);
  const [previewProgress, setPreviewProgress] = useState(34);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [savedVideo, setSavedVideo] = useState<GeneratedVideoPayload | null>(null);

  useEffect(() => {
    if (!isPlayingPreview || photos.length === 0) {
      return;
    }

    const timer = window.setInterval(() => {
      setPreviewProgress((prev) => {
        const next = prev >= 100 ? 0 : prev + 4;
        const slideIdx = Math.min(
          photos.length - 1,
          Math.floor((next / 100) * photos.length)
        );
        setActiveSlideIndex(slideIdx);
        return next;
      });
    }, 240);

    return () => window.clearInterval(timer);
  }, [isPlayingPreview, photos.length]);

  const appendFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;

    const imageFiles = Array.from(fileList).filter((f) =>
      f.type.startsWith('image/')
    );
    if (imageFiles.length === 0) {
      setUploadNotice('Selectează doar fișiere imagine (JPG, PNG, WEBP).');
      return;
    }

    const remainingSlots = Math.max(0, 5 - photos.length);
    if (remainingSlots === 0) {
      setUploadNotice('Poți încărca maximum 5 fotografii per teaser video.');
      return;
    }

    const filesToRead = imageFiles.slice(0, remainingSlots);
    setUploadNotice(
      imageFiles.length > remainingSlots
        ? `Au fost adăugate ${remainingSlots} fotografii (limita maximă este 5).`
        : null
    );

    filesToRead.forEach((file, index) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          const newItem: TeaserPhotoItem = {
            id: `upload-${Date.now()}-${index}`,
            name: file.name,
            url: reader.result,
          };
          setPhotos((prev) => (prev.length < 5 ? [...prev, newItem] : prev));
          setSavedVideo(null);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    appendFiles(e.dataTransfer.files);
  };

  const handleRemovePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((item) => item.id !== id));
    setActiveSlideIndex(0);
    setSavedVideo(null);
    setUploadNotice(null);
  };

  const handleLoadDemoSet = () => {
    setPhotos(DEMO_PHOTOS);
    setActiveSlideIndex(0);
    setUploadNotice(null);
    setSavedVideo(null);
  };

  const handleGenerateVideo = async () => {
    if (photos.length < 3 || photos.length > 5) {
      setUploadNotice(
        'Încarcă între 3 și 5 fotografii pentru a genera teaserul video.'
      );
      return;
    }

    setUploadNotice(null);
    setIsGenerating(true);
    setSavedVideo(null);

    await new Promise((resolve) => setTimeout(resolve, 1300));

    const payload: GeneratedVideoPayload = {
      id: `VID-${Math.floor(1000 + Math.random() * 9000)}`,
      title: `Teaser Promo 12s · ${music}`,
      thumbnailUrl: photos[0].url,
      durationSeconds: 12,
      transitionStyle,
      music,
      textOverlay: textOverlay.trim() || 'Join my private show tonight',
      textPosition,
      photoCount: photos.length,
    };

    setIsGenerating(false);
    setSavedVideo(payload);
    setPreviewProgress(100);
    onVideoSaved?.(payload);
  };

  const activePhotoUrl = photos[activeSlideIndex]?.url ?? photos[0]?.url ?? null;
  const elapsedSeconds = Math.round((previewProgress / 100) * 12);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE_LUXURY }}
        className="space-y-8"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Coloana Stângă: Upload 3-5 Poze + Configurator Video */}
          <div className="space-y-6 lg:col-span-6">
            {/* 1. ZONA DE UPLOAD */}
            <PremiumCard padding="md" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#F5F5F5]">
                    AI Video Teaser Generator
                  </h2>
                  <p className="text-xs text-[#A3A3A3]">
                    Transformă 3–5 fotografii într-un clip vertical/widescreen de 10–15 secunde.
                  </p>
                </div>

                <span
                  className={[
                    'rounded-full border px-2.5 py-1 font-mono text-[11px] tabular-nums',
                    photos.length >= 3 && photos.length <= 5
                      ? 'border-[#10B981]/40 bg-[#10B981]/10 text-[#10B981]'
                      : 'border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37]',
                  ].join(' ')}
                >
                  {photos.length} / 5 fotografii
                </span>
              </div>

              {/* Dropzone mare cu border auriu punctat */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                className={[
                  'flex min-h-[170px] flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-6 text-center transition-colors cursor-pointer',
                  isDragging
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15'
                    : 'border-[#D4AF37]/60 bg-[#0B0B0B] hover:border-[#D4AF37] hover:bg-[#101010]',
                ].join(' ')}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="sr-only"
                  onChange={(e) => {
                    appendFiles(e.target.files);
                    e.target.value = '';
                  }}
                />

                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37]">
                  <Upload className="h-5 w-5" aria-hidden="true" />
                </div>

                <div className="space-y-1">
                  <p className="text-sm font-medium text-[#F5F5F5]">
                    Trage 3–5 fotografii aici sau apasă pentru selecție
                  </p>
                  <p className="text-xs text-[#A3A3A3]">
                    JPG, PNG, WEBP · Fără metadate EXIF, randare privată în Studio20
                  </p>
                </div>
              </div>

              {uploadNotice && (
                <p className="text-xs text-[#D4AF37]">{uploadNotice}</p>
              )}

              {/* Miniaturi fotografii selectate */}
              {photos.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-[#A3A3A3]">
                    <span>Cadre selectate ({photos.length})</span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={handleLoadDemoSet}
                        className="text-[#D4AF37] hover:underline cursor-pointer"
                      >
                        Set demo (4 poze)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPhotos([]);
                          setSavedVideo(null);
                        }}
                        className="inline-flex items-center gap-1 text-[#A3A3A3] hover:text-[#EF4444] cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" aria-hidden="true" />
                        <span>Golește</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-5 gap-2">
                    {photos.map((photo, idx) => (
                      <div
                        key={photo.id}
                        onClick={() => setActiveSlideIndex(idx)}
                        className={[
                          'group relative aspect-square overflow-hidden rounded-lg border bg-[#0A0A0A] cursor-pointer',
                          activeSlideIndex === idx
                            ? 'border-[#D4AF37]'
                            : 'border-[#2A2A2A]',
                        ].join(' ')}
                      >
                        <img
                          src={photo.url}
                          alt={photo.name}
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemovePhoto(photo.id);
                          }}
                          aria-label={`Elimină ${photo.name}`}
                          className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#0A0A0A]/80 text-[#F5F5F5] opacity-0 transition-opacity group-hover:opacity-100 hover:bg-[#EF4444] cursor-pointer"
                        >
                          <X className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {photos.length === 0 && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleLoadDemoSet}
                    className="text-xs text-[#D4AF37] hover:underline cursor-pointer"
                  >
                    Încarcă 4 fotografii demonstrative Studio20
                  </button>
                </div>
              )}
            </PremiumCard>

            {/* 2. CONFIGURATOR VIDEO (Grid cu 2 coloane) */}
            <PremiumCard padding="md" className="space-y-4">
              <div className="flex items-center gap-2 border-b border-[#2A2A2A] pb-3">
                <SlidersHorizontal
                  className="h-4 w-4 text-[#D4AF37]"
                  aria-hidden="true"
                />
                <h3 className="text-sm font-semibold text-[#F5F5F5]">
                  Configurator Video (10–15 secunde)
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Coloana 1: Stil Tranziție + Muzică Fundal */}
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="video-transition-style"
                      className="flex items-center gap-1.5 text-xs font-medium text-[#A3A3A3]"
                    >
                      <Film className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                      <span>Stil Tranziție</span>
                    </label>
                    <select
                      id="video-transition-style"
                      value={transitionStyle}
                      onChange={(e) =>
                        setTransitionStyle(e.target.value as TransitionStyle)
                      }
                      className={SELECT_CLASSES}
                    >
                      <option value="Smooth Fade">Smooth Fade</option>
                      <option value="Dynamic Zoom">Dynamic Zoom</option>
                      <option value="Beat Sync">Beat Sync</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="video-bg-music"
                      className="flex items-center gap-1.5 text-xs font-medium text-[#A3A3A3]"
                    >
                      <Music className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                      <span>Muzică Fundal</span>
                    </label>
                    <select
                      id="video-bg-music"
                      value={music}
                      onChange={(e) => setMusic(e.target.value as BackgroundMusic)}
                      className={SELECT_CLASSES}
                    >
                      <option value="Deep House">Deep House</option>
                      <option value="Chill R&B">Chill R&amp;B</option>
                      <option value="No Music">No Music</option>
                    </select>
                  </div>
                </div>

                {/* Coloana 2: Text Overlay + Poziție Text */}
                <div className="space-y-4">
                  <StudioInput
                    label="Text Overlay"
                    value={textOverlay}
                    onChange={(e) => setTextOverlay(e.target.value)}
                    leftIcon={<Type className="h-4 w-4" />}
                  />

                  <div className="space-y-1.5">
                    <label
                      htmlFor="video-text-position"
                      className="flex items-center gap-1.5 text-xs font-medium text-[#A3A3A3]"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                      <span>Poziție Text</span>
                    </label>
                    <select
                      id="video-text-position"
                      value={textPosition}
                      onChange={(e) =>
                        setTextPosition(e.target.value as TextPosition)
                      }
                      className={SELECT_CLASSES}
                    >
                      <option value="Bottom Center">Bottom Center</option>
                      <option value="Top Right">Top Right</option>
                    </select>
                  </div>
                </div>
              </div>
            </PremiumCard>
          </div>

          {/* Coloana Dreaptă: 3. PREVIZUALIZARE + 4. BUTON DE ACȚIUNE */}
          <PremiumCard
            padding="md"
            elevated
            className="lg:col-span-6 space-y-5"
          >
            <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-3">
              <div className="flex items-center gap-2">
                <Film className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <span className="text-sm font-medium text-[#F5F5F5]">
                  Previzualizare Video Player
                </span>
              </div>
              <span className="font-mono text-[11px] tabular-nums text-[#D4AF37]">
                {transitionStyle} · {music}
              </span>
            </div>

            {/* Video Player Placeholder: Div negru cu iconiță Play aurie în centru + progress bar mock-uit */}
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#2A2A2A] bg-[#050505]">
              {activePhotoUrl && (
                <img
                  src={activePhotoUrl}
                  alt="Cadru previzualizare teaser"
                  className="h-full w-full object-cover opacity-45 transition-all duration-500"
                />
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/35 to-[#050505]/45"
              />

              {/* Text Overlay Live Preview */}
              {textOverlay.trim().length > 0 && (
                <div
                  className={[
                    'pointer-events-none absolute z-10 max-w-[82%] rounded-lg border border-[#D4AF37]/40 bg-[#0A0A0A]/80 px-3.5 py-1.5 backdrop-blur-sm',
                    textPosition === 'Bottom Center'
                      ? 'bottom-12 left-1/2 -translate-x-1/2 text-center'
                      : 'right-4 top-4 text-right',
                  ].join(' ')}
                >
                  <p className="font-display text-sm font-semibold tracking-wide text-[#F5F5F5] sm:text-base">
                    {textOverlay}
                  </p>
                </div>
              )}

              {/* Center Gold Play Icon */}
              <button
                type="button"
                onClick={() => setIsPlayingPreview((prev) => !prev)}
                aria-label={
                  isPlayingPreview
                    ? 'Pune pauză previzualizării'
                    : 'Pornește previzualizarea video'
                }
                className="absolute left-1/2 top-1/2 z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#0A0A0A]/85 text-[#D4AF37] shadow-[0_0_28px_rgba(212,175,55,0.35)] transition-transform hover:scale-105 cursor-pointer"
              >
                {isPlayingPreview ? (
                  <Pause className="h-7 w-7 fill-[#D4AF37]" aria-hidden="true" />
                ) : (
                  <Play className="ml-0.5 h-7 w-7 fill-[#D4AF37]" aria-hidden="true" />
                )}
              </button>

              {/* Progress Bar Mock-uit jos */}
              <div className="absolute bottom-0 left-0 right-0 z-10 flex items-center gap-3 bg-[#0A0A0A]/90 px-4 py-2.5">
                <span className="font-mono text-[11px] tabular-nums text-[#F5F5F5]">
                  0:{elapsedSeconds.toString().padStart(2, '0')}
                </span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#2A2A2A]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E6C766] transition-all duration-200"
                    style={{ width: `${previewProgress}%` }}
                  />
                </div>
                <span className="font-mono text-[11px] tabular-nums text-[#A3A3A3]">
                  0:12
                </span>
              </div>
            </div>

            {!activePhotoUrl && (
              <div className="flex items-center gap-2 text-xs text-[#A3A3A3]">
                <ImageIcon className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <span>Adaugă cel puțin 3 fotografii pentru previzualizarea cadrelor.</span>
              </div>
            )}

            {/* Loader elegant la generare */}
            {isGenerating && (
              <div className="flex items-center gap-3 rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-4 py-3.5">
                <div className="h-5 w-5 shrink-0 rounded-full border-2 border-[#D4AF37] border-t-transparent animate-spin" />
                <div className="text-xs">
                  <p className="font-semibold text-[#F5F5F5]">
                    Randare Video Teaser AI în curs...
                  </p>
                  <p className="text-[#A3A3A3]">
                    Aplicăm tranziția „{transitionStyle}” și sincronizăm coloana sonoră „{music}”.
                  </p>
                </div>
              </div>
            )}

            {/* Confirmare după generare */}
            {savedVideo && !isGenerating && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#10B981]/45 bg-[#10B981]/10 px-4 py-3.5"
              >
                <div className="flex items-center gap-3">
                  <FolderCheck
                    className="h-5 w-5 shrink-0 text-[#10B981]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#10B981]">
                      Video Salvat în Bibliotecă
                    </p>
                    <p className="text-xs text-[#A3A3A3]">
                      {savedVideo.id} · {savedVideo.photoCount} cadre · Gata de distribuire în Social Auto-Pilot
                    </p>
                  </div>
                </div>
                <CheckCircle2
                  className="h-5 w-5 shrink-0 text-[#10B981]"
                  aria-hidden="true"
                />
              </motion.div>
            )}

            {/* 4. Buton de acțiune */}
            <GoldButton
              size="xl"
              fullWidth
              isLoading={isGenerating}
              disabled={photos.length < 3}
              onClick={() => void handleGenerateVideo()}
              icon={<Sparkles className="h-5 w-5" aria-hidden="true" />}
            >
              Generează Video Teaser
            </GoldButton>
          </PremiumCard>
        </div>
      </motion.div>
    </MotionConfig>
  );
}
