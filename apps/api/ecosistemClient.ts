export type ModelVibe = 'Friendly' | 'Seductive' | 'Dominant';

export interface EcosistemGenerateRequest {
  member_message: string;
  model_vibe: ModelVibe;
}

export interface EcosistemGenerateResponse {
  translation_ro: string;
  suggestions: [string, string, string];
  action_tip: string;
}

const KNOWN_TRANSLATIONS: Record<string, string> = {
  'hey gorgeous, how is your night going? are you free for something private?':
    'Bună frumoaso, cum îți merge seara? Ești disponibilă pentru ceva privat?',
  'you look amazing tonight. what do i need to do to see more of you?':
    'Arăți uimitor în seara asta. Ce trebuie să fac ca să văd mai mult din tine?',
  'i only have 10 minutes left, make it worth my while':
    'Mai am doar 10 minute disponibile, fă să merite timpul meu.',
  'can we talk somewhere quiet? i had a crazy day at work':
    'Putem vorbi undeva liniștit? Am avut o zi nebună la muncă.',
};

type MessageIntent = 'private_request' | 'high_intent' | 'connection' | 'greeting';

function detectIntent(message: string): MessageIntent {
  const lower = message.toLowerCase();
  if (/(private|exclusive|show|cam|more)/.test(lower)) return 'private_request';
  if (/(tip|token|worth|10 minutes|pay)/.test(lower)) return 'high_intent';
  if (/(work|day|tired|talk|quiet|how are)/.test(lower)) return 'connection';
  return 'greeting';
}

function translateToRo(message: string): string {
  const normalized = message.trim().toLowerCase();
  if (KNOWN_TRANSLATIONS[normalized]) {
    return KNOWN_TRANSLATIONS[normalized];
  }
  const intent = detectIntent(message);
  if (intent === 'private_request') {
    return `Membru întreabă despre o sesiune privată sau conținut exclusiv: „${message.trim()}”`;
  }
  if (intent === 'high_intent') {
    return `Membru cu intenție ridicată de cheltuială cere atenție imediată: „${message.trim()}”`;
  }
  if (intent === 'connection') {
    return `Membru dorește o conversație personală și relaxată: „${message.trim()}”`;
  }
  return `Salutare și compliment primit de la membru: „${message.trim()}”`;
}

const VIBE_RESPONSES: Record<
  ModelVibe,
  Record<MessageIntent, { suggestions: [string, string, string]; action_tip: string }>
> = {
  Friendly: {
    private_request: {
      suggestions: [
        "Aw, thank you! I'd love to spend some one-on-one time with you—let's jump into private!",
        "You're so sweet for asking. Take me private whenever you're ready and let's chat properly.",
        'I actually just opened a spot in my schedule for you! Come join me in a cozy private room.',
      ],
      action_tip: 'Propune un Private Show relaxat cu tarif standard',
    },
    high_intent: {
      suggestions: [
        'Ten minutes with me is all you need to turn your whole evening around—come see!',
        "Let's make every single minute count! Tell me your favorite vibe and let's start.",
        'You caught me at the perfect moment—stay a bit longer and let me spoil your mood!',
      ],
      action_tip: 'Sugerează un pachet rapid sau un PPV de 500 tokeni',
    },
    connection: {
      suggestions: [
        'Come unwind with me! Tell me all about your day while I keep you company.',
        "I'm right here for you—take a deep breath, grab a drink, and relax with me.",
        "You deserve a break after today! Let's talk in private where it's just the two of us.",
      ],
      action_tip: 'Invită-l la o conversație 1-la-1 pentru retenție pe termen lung',
    },
    greeting: {
      suggestions: [
        'Hey there! So happy to see you here tonight—how has your day been?',
        "Welcome in! You just made my night a whole lot brighter. What's on your mind?",
        'Hi sweetheart! Pull up a chair and tell me something fun about your week.',
      ],
      action_tip: 'Menține tonul cald și adresează o întrebare deschisă',
    },
  },
  Seductive: {
    private_request: {
      suggestions: [
        'Only if you can handle having all my attention to yourself... take me private and find out.',
        "I was hoping you'd ask. Come behind closed doors with me—I have something special waiting.",
        "Let's leave the crowd behind. Unlock my private room and I'll show you what you've been missing.",
      ],
      action_tip: 'Sugerează un PPV înainte de sesiunea privată',
    },
    high_intent: {
      suggestions: [
        'Ten minutes is more than enough time for me to leave you breathless. Ready when you are.',
        "You don't need hours when you know exactly what you want—surprise me with a tip and watch.",
        "Don't waste a second, babe. Unlock my exclusive clip or take me private right now.",
      ],
      action_tip: 'Propune un Exclusive Private sau un tip menu de 500–800 tokeni',
    },
    connection: {
      suggestions: [
        "Let me take your mind off work completely... come closer and let's get comfortable together.",
        'A stressful day calls for a very private reward. Tell me how I can help you unwind tonight.',
        'Forget everything outside this screen—tonight, my voice and attention are all yours.',
      ],
      action_tip: 'Oferă un teaser vizual și propune un mesaj vocal privat',
    },
    greeting: {
      suggestions: [
        'Well hello, handsome... I was just thinking about a little trouble we could get into tonight.',
        'You have impeccable timing. Tell me what caught your eye first.',
        "Look who finally arrived—come closer and tell me what you're craving tonight.",
      ],
      action_tip: 'Trimite un zâmbet spre cameră și propune un PPV rapid',
    },
  },
  Dominant: {
    private_request: {
      suggestions: [
        'If you want my undivided attention, earn it—open a private session right now.',
        "Don't ask twice. Show me you're serious with a tip first, then follow me into private.",
        "My private room isn't for spectators. Step up now if you want me all to yourself.",
      ],
      action_tip: 'Cere un tribut inițial de 300–500 tokeni înainte de Private',
    },
    high_intent: {
      suggestions: [
        'Ten minutes? Good—then stop talking and send the tip so I can decide what you get to see.',
        "I set the pace here. Drop 500 tokens now and let's see if you can keep up for ten minutes.",
        "Make it worth MY while first. Impress me right now and you'll get every second you want.",
      ],
      action_tip: 'Solicită un PPV sau un tip imediat de verificare',
    },
    connection: {
      suggestions: [
        'Leave your stress at the door. Tonight you listen to me and do exactly what helps you focus.',
        'Good—you came to the right place to switch your brain off. Sit back and follow my lead.',
        "I'll handle the rest of your evening. Go private now and let me take control.",
      ],
      action_tip: 'Direcționează-l ferm către o sesiune C2C / Exclusive Private',
    },
    greeting: {
      suggestions: [
        "You're here—good. Pay attention, because I don't repeat myself twice tonight.",
        'Welcome. Tell me politely why you deserve my attention right now.',
        'I noticed you watching. Stop hesitating and show me some generosity to start.',
      ],
      action_tip: 'Stabilește regulile camerei și cere un tip de bun venit',
    },
  },
};

export async function fetchEcosistemSuggestions(
  payload: EcosistemGenerateRequest
): Promise<EcosistemGenerateResponse> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 1800);

    const response = await fetch('/api/v1/ecosistem/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (response.ok) {
      const contentType = response.headers.get('content-type') ?? '';
      if (contentType.includes('application/json')) {
        return (await response.json()) as EcosistemGenerateResponse;
      }
    }
  } catch {
    // Fallback la simulatorul local Ecosistem AI
  }

  await new Promise((resolve) => setTimeout(resolve, 350));
  const intent = detectIntent(payload.member_message);
  const matched = VIBE_RESPONSES[payload.model_vibe][intent];

  return {
    translation_ro: translateToRo(payload.member_message),
    suggestions: matched.suggestions,
    action_tip: matched.action_tip,
  };
}
