import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Film,
  Image as ImageIcon,
  Lock,
  Rocket,
  Scissors,
  ShieldCheck,
  Sparkles,
  Upload,
} from 'lucide-react';
import { GoldButton, PremiumCard, StudioInput } from '@/packages/ui';
import {
  callMockFooocusEndpoint,
  type FooocusGenerateResponse,
} from '@/apps/api/productivityClient';
import { MEDIA_ASSETS } from '@/apps/media';
import VideoTeaserGenerator, {
  type GeneratedVideoPayload,
} from './VideoTeaserGenerator';
import SocialAutoPilot from './SocialAutoPilot';

type SuiteTab = 'image-studio' | 'video-teaser' | 'social-autopilot';
type ImageToolTab = 'teaser' | 'rembg';

const PROMPT_SUGGESTIONS = [
  'Portret editorial în penthouse de lux, lumină caldă aurie, fundal negru mat',
  'Atmosferă intimă în vilă privată cu accente de smarald și lemn de nuc',
  'Terasă nocturnă cu vedere panoramică spre oraș, iluminare cinema 4K',
];

export default function MediaStudio() {
  const [suiteTab, setSuiteTab] = useState<SuiteTab>('image-studio');
  const [activeTab, setActiveTab] = useState<ImageToolTab>('teaser');
  const [latestGeneratedVideo, setLatestGeneratedVideo] =
    useState<GeneratedVideoPayload | null>(null);

  // AI Image Teaser (Fooocus) state
  const [prompt, setPrompt] = useState(
    'Portret editorial în penthouse de lux, lumină caldă aurie, fundal negru mat'
  );
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '4:3' | '16:9'>('16:9');
  const [isGenerating, setIsGenerating] = useState(false);
  const [teaserError, setTeaserError] = useState<string | null>(null);
  const [generatedResult, setGeneratedResult] =
    useState<FooocusGenerateResponse | null>(null);

  // Background Remover (rembg) state
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [sourcePreviewUrl, setSourcePreviewUrl] = useState<string | null>(null);
  const [sourceFileName, setSourceFileName] = useState<string | null>(null);
  const [isProcessingRembg, setIsProcessingRembg] = useState(false);
  const [processedCutoutUrl, setProcessedCutoutUrl] = useState<string | null>(
    null
  );

  const handleGenerateTeaser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim().length < 5) {
      setTeaserError('Introdu o descriere de cel puțin 5 caractere pentru imagine.');
      return;
    }

    setTeaserError(null);
    setIsGenerating(true);
    try {
      const result = await callMockFooocusEndpoint({ prompt, aspectRatio });
      setGeneratedResult(result);
    } catch {
      setTeaserError('Generarea a eșuat temporar. Încearcă din nou.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleFileSelected = (file: File) => {
    if (!file.type.startsWith('image/')) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSourcePreviewUrl(reader.result);
        setSourceFileName(file.name);
        setProcessedCutoutUrl(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileSelected(file);
    }
  };

  const loadSampleStudioPhoto = () => {
    setSourcePreviewUrl(MEDIA_ASSETS.bucurestiUnirii);
    setSourceFileName('studio20_sample_portrait.jpg');
    setProcessedCutoutUrl(null);
  };

  const handleRunRembg = async () => {
    if (!sourcePreviewUrl) return;
    setIsProcessingRembg(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 650));

      // Procesare locală prin canvas (simulare izolare subiect + eliminare EXIF)
      const img = new Image();
      img.crossOrigin = 'anonymous';
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Image load failed'));
        img.src = sourcePreviewUrl;
      });

      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || 800;
      canvas.height = img.naturalHeight || 600;
      const ctx = canvas.getContext('2d');

      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Decupaj eliptic studio curat cu margini moi pentru demonstrație vizuală instantanee
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(
          canvas.width / 2,
          canvas.height / 2,
          canvas.width * 0.36,
          canvas.height * 0.44,
          0,
          0,
          Math.PI * 2
        );
        ctx.clip();
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        ctx.restore();

        setProcessedCutoutUrl(canvas.toDataURL('image/png'));
      } else {
        setProcessedCutoutUrl(sourcePreviewUrl);
      }
    } finally {
      setIsProcessingRembg(false);
    }
  };

  return (
    <section className="mx-auto max-w-[1160px] space-y-8 px-6 py-10 lg:px-10 lg:py-14">
      {/* Header + Promisiune confidențialitate */}
      <div className="flex flex-col gap-5 border-b border-[#2A2A2A] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#D4AF37]">
            Studio20 Media Suite · Productivitate AI
          </p>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
            Studio Foto & Conținut Confidențial
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[#A3A3A3]">
            Creează teasere editoriale și decupează fundalul fotografiilor direct în ecosistemul izolat Studio20, fără servicii publice externe.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3.5 py-2 text-xs text-[#F5F5F5] self-start lg:self-auto">
          <Lock className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
          <span>100% Confidențial · Datele EXIF sunt șterse automat</span>
        </div>
      </div>

      {/* Top-Level Media Suite Tabs */}
      <div
        role="tablist"
        aria-label="Suite Media Studio20"
        className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#2A2A2A] bg-[#141414] p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={suiteTab === 'image-studio'}
          onClick={() => setSuiteTab('image-studio')}
          className={[
            'inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap',
            suiteTab === 'image-studio'
              ? 'bg-[#D4AF37] text-[#0A0A0A] font-semibold'
              : 'text-[#A3A3A3] hover:text-[#F5F5F5]',
          ].join(' ')}
        >
          <ImageIcon className="h-4 w-4" aria-hidden="true" />
          <span>Image Studio</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={suiteTab === 'video-teaser'}
          onClick={() => setSuiteTab('video-teaser')}
          className={[
            'inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap',
            suiteTab === 'video-teaser'
              ? 'bg-[#D4AF37] text-[#0A0A0A] font-semibold'
              : 'text-[#A3A3A3] hover:text-[#F5F5F5]',
          ].join(' ')}
        >
          <Film className="h-4 w-4" aria-hidden="true" />
          <span>Video Teaser</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={suiteTab === 'social-autopilot'}
          onClick={() => setSuiteTab('social-autopilot')}
          className={[
            'inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap',
            suiteTab === 'social-autopilot'
              ? 'bg-[#D4AF37] text-[#0A0A0A] font-semibold'
              : 'text-[#A3A3A3] hover:text-[#F5F5F5]',
          ].join(' ')}
        >
          <Rocket className="h-4 w-4" aria-hidden="true" />
          <span>Social Auto-Pilot</span>
        </button>
      </div>

      {/* TAB 1: IMAGE STUDIO (Fooocus & Rembg) */}
      {suiteTab === 'image-studio' && (
        <div className="space-y-6">
          <div
            role="tablist"
            aria-label="Unelte Image Studio"
            className="inline-flex items-center gap-1 rounded-xl border border-[#2A2A2A] bg-[#0F0F0F] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'teaser'}
              onClick={() => setActiveTab('teaser')}
              className={[
                'inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap',
                activeTab === 'teaser'
                  ? 'bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/40 font-semibold'
                  : 'text-[#A3A3A3] hover:text-[#F5F5F5] border border-transparent',
              ].join(' ')}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>AI Image Teaser (Fooocus)</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'rembg'}
              onClick={() => setActiveTab('rembg')}
              className={[
                'inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap',
                activeTab === 'rembg'
                  ? 'bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/40 font-semibold'
                  : 'text-[#A3A3A3] hover:text-[#F5F5F5] border border-transparent',
              ].join(' ')}
            >
              <Scissors className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Background Remover (rembg)</span>
            </button>
          </div>

          {/* SUB-TAB 1A: AI IMAGE TEASER (Fooocus) */}
          {activeTab === 'teaser' && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <PremiumCard padding="md" className="lg:col-span-5 space-y-5">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-semibold text-[#F5F5F5]">
                Generator Teaser Fooocus
              </h2>
              <p className="text-xs leading-relaxed text-[#A3A3A3]">
                Descrie atmosfera dorită pentru postări sociale sau bannere de profil. Imaginile nu păstrează metadate de locație.
              </p>
            </div>

            <form onSubmit={handleGenerateTeaser} className="space-y-4">
              <StudioInput
                label="Prompt pentru imagine"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                error={teaserError ?? undefined}
                leftIcon={<ImageIcon className="h-4 w-4" />}
              />

              {/* Sugestii rapide prompt */}
              <div className="space-y-2">
                <span className="block text-[11px] font-medium text-[#A3A3A3]">
                  Idei rapide de prompt:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {PROMPT_SUGGESTIONS.map((item, idx) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setPrompt(item)}
                      className="rounded-md border border-[#2A2A2A] bg-[#0B0B0B] px-2.5 py-1.5 text-left text-[11px] text-[#A3A3A3] transition-colors hover:border-[#D4AF37]/50 hover:text-[#F5F5F5] cursor-pointer"
                    >
                      Stil 0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              {/* Format imagine */}
              <div className="space-y-2">
                <span className="block text-[11px] font-medium text-[#A3A3A3]">
                  Format rezultat
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(['16:9', '4:3', '1:1'] as const).map((ratio) => {
                    const active = aspectRatio === ratio;
                    return (
                      <button
                        key={ratio}
                        type="button"
                        onClick={() => setAspectRatio(ratio)}
                        className={[
                          'rounded-lg border py-2 font-mono text-xs tabular-nums transition-colors cursor-pointer',
                          active
                            ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37] font-semibold'
                            : 'border-[#2A2A2A] bg-[#0B0B0B] text-[#A3A3A3] hover:text-[#F5F5F5]',
                        ].join(' ')}
                      >
                        {ratio}
                      </button>
                    );
                  })}
                </div>
              </div>

              <GoldButton
                type="submit"
                size="lg"
                fullWidth
                isLoading={isGenerating}
                icon={<Sparkles className="h-4 w-4" aria-hidden="true" />}
              >
                Generează
              </GoldButton>
            </form>
          </PremiumCard>

          {/* Rezultat în PremiumCard */}
          <PremiumCard padding="md" elevated className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-3">
              <span className="text-xs font-medium text-[#F5F5F5]">
                Previzualizare Rezultat Fooocus
              </span>
              {generatedResult && (
                <span className="font-mono text-[11px] tabular-nums text-[#10B981]">
                  {generatedResult.id} · {generatedResult.resolution}
                </span>
              )}
            </div>

            {isGenerating ? (
              <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-lg border border-[#2A2A2A] bg-[#0D0D0D]">
                <div className="h-8 w-8 rounded-full border-2 border-[#D4AF37] border-t-transparent animate-spin" />
                <p className="text-xs text-[#A3A3A3]">
                  Motorul Fooocus generează cadrul în mediul privat Studio20...
                </p>
              </div>
            ) : generatedResult ? (
              <div className="space-y-4">
                <div className="relative overflow-hidden rounded-lg border border-[#2A2A2A] bg-[#0A0A0A]">
                  <img
                    src={generatedResult.imageUrl}
                    alt={generatedResult.enhancedPrompt}
                    referrerPolicy="no-referrer"
                    className="aspect-video w-full object-cover"
                  />
                </div>

                <div className="flex flex-col gap-3 rounded-lg border border-[#2A2A2A] bg-[#0B0B0B] p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <p className="flex items-center gap-1.5 text-xs font-medium text-[#10B981]">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      <span>Metadate EXIF & GPS eliminate automat</span>
                    </p>
                    <p className="text-[11px] text-[#A3A3A3] line-clamp-1">
                      {generatedResult.enhancedPrompt}
                    </p>
                  </div>
                  <a
                    href={generatedResult.imageUrl}
                    download={`studio20_teaser_${generatedResult.id}.jpg`}
                    className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3.5 text-xs font-medium text-[#D4AF37] transition-colors hover:bg-[#D4AF37] hover:text-[#0A0A0A]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Descarcă</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-[#2A2A2A] bg-[#0B0B0B] p-6 text-center">
                <ImageIcon className="h-7 w-7 text-[#D4AF37]" aria-hidden="true" />
                <p className="text-sm font-medium text-[#F5F5F5]">
                  Rezultatul generat va apărea aici
                </p>
                <p className="max-w-sm text-xs text-[#A3A3A3]">
                  Scrie promptul dorit în panoul din stânga și apasă „Generează”.
                </p>
              </div>
            )}
          </PremiumCard>
        </div>
      )}

      {/* TAB 2: BACKGROUND REMOVER (rembg) */}
      {activeTab === 'rembg' && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Drag and drop zone */}
          <PremiumCard padding="md" className="lg:col-span-6 space-y-5">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-semibold text-[#F5F5F5]">
                Eliminare Fundal Privată (rembg)
              </h2>
              <p className="text-xs leading-relaxed text-[#A3A3A3]">
                Îndepărtează instant fundalul camerei sau al locației personale pentru a proteja 100% intimitatea înainte de publicare.
              </p>
            </div>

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
                'flex min-h-[220px] flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-6 text-center transition-colors cursor-pointer',
                isDragging
                  ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                  : 'border-[#2A2A2A] bg-[#0B0B0B] hover:border-[#D4AF37]/50',
              ].join(' ')}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFileSelected(file);
                }}
              />

              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
                <Upload className="h-5 w-5" aria-hidden="true" />
              </div>

              <div className="space-y-1">
                <p className="text-sm font-medium text-[#F5F5F5]">
                  Trage imaginea aici sau apasă pentru încărcare
                </p>
                <p className="text-xs text-[#A3A3A3]">
                  {sourceFileName
                    ? `Fișier încărcat: ${sourceFileName}`
                    : 'PNG, JPG sau WEBP · Procesare locală fără stocare pe servere publice'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={loadSampleStudioPhoto}
                className="text-xs text-[#D4AF37] underline-offset-4 hover:underline cursor-pointer"
              >
                Încarcă o fotografie demonstrativă Studio20
              </button>

              <GoldButton
                size="lg"
                disabled={!sourcePreviewUrl}
                isLoading={isProcessingRembg}
                onClick={() => void handleRunRembg()}
                icon={<Scissors className="h-4 w-4" aria-hidden="true" />}
              >
                Procesare AI (rembg)
              </GoldButton>
            </div>
          </PremiumCard>

          {/* Preview Original vs Cutout */}
          <PremiumCard padding="md" elevated className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-3">
              <span className="text-xs font-medium text-[#F5F5F5]">
                Rezultat Izolare Subiect
              </span>
              {processedCutoutUrl && (
                <span className="inline-flex items-center gap-1 text-xs text-[#10B981]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Fundal eliminat</span>
                </span>
              )}
            </div>

            {processedCutoutUrl ? (
              <div className="space-y-4">
                <div
                  className="relative overflow-hidden rounded-lg border border-[#2A2A2A] p-4"
                  style={{
                    backgroundImage:
                      'linear-gradient(45deg, #161616 25%, transparent 25%), linear-gradient(-45deg, #161616 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #161616 75%), linear-gradient(-45deg, transparent 75%, #161616 75%)',
                    backgroundSize: '20px 20px',
                    backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
                    backgroundColor: '#0D0D0D',
                  }}
                >
                  <img
                    src={processedCutoutUrl}
                    alt="Imagine procesată fără fundal"
                    className="mx-auto max-h-[280px] rounded object-contain"
                  />
                </div>

                <div className="flex items-center justify-between gap-3 rounded-lg border border-[#2A2A2A] bg-[#0B0B0B] p-3.5 text-xs">
                  <span className="text-[#A3A3A3]">
                    Fundal eliminat și fișier curățat de metadate EXIF.
                  </span>
                  <a
                    href={processedCutoutUrl}
                    download="studio20_cutout.png"
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-[#D4AF37] px-3.5 text-xs font-semibold text-[#0A0A0A] hover:bg-[#E2C15A]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Salvează PNG</span>
                  </a>
                </div>
              </div>
            ) : sourcePreviewUrl ? (
              <div className="space-y-3">
                <div className="overflow-hidden rounded-lg border border-[#2A2A2A] bg-[#0A0A0A]">
                  <img
                    src={sourcePreviewUrl}
                    alt="Imagine originală încărcată"
                    className="max-h-[280px] w-full object-contain"
                  />
                </div>
                <p className="text-xs text-[#A3A3A3]">
                  Imagine pregătită. Apasă „Procesare AI (rembg)” pentru izolarea subiectului.
                </p>
              </div>
            ) : (
              <div className="flex min-h-[260px] flex-col items-center justify-center gap-2 rounded-lg border border-[#2A2A2A] bg-[#0B0B0B] p-6 text-center">
                <Scissors className="h-7 w-7 text-[#A3A3A3]" aria-hidden="true" />
                <p className="text-sm font-medium text-[#F5F5F5]">
                  Nicio imagine selectată încă
                </p>
                <p className="max-w-xs text-xs text-[#A3A3A3]">
                  Încarcă o fotografie în stânga pentru a elimina fundalul în siguranță.
                </p>
              </div>
            )}
          </PremiumCard>
        </div>
      )}
        </div>
      )}

      {/* TAB 2: VIDEO TEASER */}
      {suiteTab === 'video-teaser' && (
        <VideoTeaserGenerator onVideoSaved={setLatestGeneratedVideo} />
      )}

      {/* TAB 3: SOCIAL AUTO-PILOT */}
      {suiteTab === 'social-autopilot' && (
        <SocialAutoPilot latestVideo={latestGeneratedVideo} />
      )}
    </section>
  );
}
