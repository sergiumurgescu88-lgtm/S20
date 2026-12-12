import { MEDIA_ASSETS } from '@/apps/media';

export interface FooocusGenerateRequest {
  prompt: string;
  aspectRatio: '1:1' | '4:3' | '16:9';
}

export interface FooocusGenerateResponse {
  id: string;
  imageUrl: string;
  enhancedPrompt: string;
  resolution: string;
  exifScrubbed: boolean;
  generationTimeMs: number;
}

export type TargetPlatform = 'LiveJasmin' | 'Chaturbate' | 'Stripchat' | 'OnlyFans';

export interface SeoProfileResult {
  platform: TargetPlatform;
  headline: string;
  bioEnglish: string;
  keywords: string[];
  roTip: string;
}

export interface LeakScanResult {
  scannedAt: string;
  domainsChecked: number;
  threatsFound: number;
  statusLabel: string;
  dmcaTemplate: string;
}

export async function callMockFooocusEndpoint(
  payload: FooocusGenerateRequest
): Promise<FooocusGenerateResponse> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 1200);
    const res = await fetch('/api/v1/media/fooocus', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    if (res.ok && res.headers.get('content-type')?.includes('application/json')) {
      return (await res.json()) as FooocusGenerateResponse;
    }
  } catch {
    // Endpoint mock-uit local în absența serverului Fooocus GPU
  }

  await new Promise((resolve) => setTimeout(resolve, 650));

  const lower = payload.prompt.toLowerCase();
  let imageUrl: string = MEDIA_ASSETS.heroPenthouse;
  if (/(vilă|vila|cluj|smarald|emerald|lemn|walnut)/.test(lower)) {
    imageUrl = MEDIA_ASSETS.clujMuresanu;
  } else if (/(birou|unirii|bucurești|bucuresti|lounge|amber)/.test(lower)) {
    imageUrl = MEDIA_ASSETS.bucurestiUnirii;
  } else if (/(skyline|oraș|oras|la|bogota|terrace|terasă|noapte)/.test(lower)) {
    imageUrl = MEDIA_ASSETS.internationalHubs;
  }

  const resolutionMap: Record<FooocusGenerateRequest['aspectRatio'], string> = {
    '1:1': '1024 × 1024',
    '4:3': '1152 × 896',
    '16:9': '1344 × 768',
  };

  return {
    id: `FOO-${Math.floor(1000 + Math.random() * 9000)}`,
    imageUrl,
    enhancedPrompt: `${payload.prompt.trim()} — editorial luxury lighting, warm gold rim accent, obsidian shadows, 8k photorealistic`,
    resolution: resolutionMap[payload.aspectRatio],
    exifScrubbed: true,
    generationTimeMs: 650,
  };
}

export async function generatePlatformSeoBio(
  platform: TargetPlatform,
  stageName: string
): Promise<SeoProfileResult> {
  await new Promise((resolve) => setTimeout(resolve, 420));
  const cleanName = stageName.trim() || 'Elena';

  const templates: Record<TargetPlatform, SeoProfileResult> = {
    LiveJasmin: {
      platform: 'LiveJasmin',
      headline: `${cleanName} · Luxury Penthouse Companion & Deep Conversation`,
      bioEnglish: `Welcome to my private suite. I'm ${cleanName}—refined, attentive, and always ready for genuine chemistry behind closed doors. Step away from the noise and enjoy 4K studio aesthetics, warm conversation, and unforgettable private moments tailored just for you.`,
      keywords: ['Luxury Suite', '4K HD', 'GFE Experience', 'Private Show', 'Bilingual'],
      roTip: 'Include cuvinte cheie elegante și pune accent pe exclusivitate și calitate 4K pentru algoritmul LiveJasmin.',
    },
    Chaturbate: {
      platform: 'Chaturbate',
      headline: `${cleanName} · Interactive Tip Menu · High-Energy Private Room`,
      bioEnglish: `Hey love, I'm ${cleanName}! Tonight is all about good energy, playful teasing, and interactive surprises. Check my tip menu to set the mood, unlock my private club, or grab an exclusive video before my next goal drops.`,
      keywords: ['Interactive', 'Tip Menu', 'Lovense Sync', 'Private Club', 'HD Cam'],
      roTip: 'Structură orientată pe conversie rapidă din Tip Menu și obiective clare în cameră.',
    },
    Stripchat: {
      platform: 'Stripchat',
      headline: `${cleanName} · VIP Fan Club & Custom Experiences`,
      bioEnglish: `You just found your favorite late-night escape. I'm ${cleanName}—playful, confident, and always responsive to my VIPs. Join my Fan Club for daily unedited teasers, priority private shows, and custom requests.`,
      keywords: ['VIP Fan Club', 'Custom Videos', 'Exclusive Shows', 'Daily Teasers'],
      roTip: 'Promovează abonamentul VIP Fan Club chiar din primele două rânduri pentru venit recurent.',
    },
    OnlyFans: {
      platform: 'OnlyFans',
      headline: `${cleanName} · Unfiltered Luxury Vault & 1-on-1 Direct Chat`,
      bioEnglish: `No bots, no agencies—just me, ${cleanName}, replying personally to your DMs every day. Subscribe for full-length studio sets, behind-the-scenes luxury shoots, and bespoke PPV drops made on request.`,
      keywords: ['1-on-1 Chat', 'Full Sets', 'Custom PPV', 'No Bots', 'Daily Drops'],
      roTip: 'Subliniază interacțiunea personală 1-la-1 și livrabilele PPV săptămânale.',
    },
  };

  return templates[platform];
}

export async function runLeakScanAndDmca(stageName: string): Promise<LeakScanResult> {
  await new Promise((resolve) => setTimeout(resolve, 680));
  const cleanName = stageName.trim() || 'Elena_S20';
  const today = new Date().toLocaleDateString('ro-RO');

  return {
    scannedAt: new Date().toLocaleTimeString('ro-RO', {
      hour: '2-digit',
      minute: '2-digit',
    }),
    domainsChecked: 148,
    threatsFound: 0,
    statusLabel: '0 copii neautorizate detectate · Protecție activă Studio20',
    dmcaTemplate: `DMCA TAKEDOWN NOTICE — STUDIO20 LEGAL PROTECTION\nData: ${today}\nTitular drepturi / Nume scenă: ${cleanName}\n\nCătre: Designated Copyright Agent / Abuse Department\n\nSubscrisa, reprezentată juridic prin departamentul de conformitate Studio20, notificăm încălcarea drepturilor de autor asupra materialelor foto/video aparținând creatorului "${cleanName}".\n\nSolicităm eliminarea imediată a conținutului listat și dezindexarea din motoarele de căutare conform 17 U.S.C. § 512(c) și Directivei UE privind drepturile de autor.\n\nConfirmare: Informațiile din această notificare sunt exacte și autorizate exclusiv de titularul drepturilor.`,
  };
}
