import React, { useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Building2,
  ChevronDown,
  MapPin,
  Quote,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { GoldButton } from '@/packages/ui';

export interface MainHubLandingProps {
  onNavigateToJobs?: () => void;
  hideChrome?: boolean;
}

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_LUXURY },
  },
};

const QUICK_STATS = [
  {
    id: 'real-earnings',
    title: 'Câștiguri Reale',
    icon: Wallet,
    description:
      '3.000–5.000 $ în primele luni. Peste 10.000 $ după primele 3 luni.',
  },
  {
    id: 'experience',
    title: '26 de Ani Experiență',
    icon: Award,
    description:
      'Cel mai vechi studio din România, activ din 2000. Modelul este clientul nostru, nu angajatul.',
  },
  {
    id: 'traffic',
    title: 'Trafic Asigurat',
    icon: TrendingUp,
    description:
      'Peste 100.000 $ alocați lunar pentru trafic. Nu vei sta niciodată în free chat.',
  },
] as const;

const LUXURY_LOCATIONS = [
  {
    id: 'bucuresti',
    city: 'București',
    description:
      'Piața Unirii, Sitraco Business Center. 700mp, 20 spații de lucru cu decoruri diverse (dormitor elegant, bibliotecă, birou).',
    image: '/src/assets/images/location_bucuresti_unirii_1797080492620.jpg',
  },
  {
    id: 'cluj',
    city: 'Cluj-Napoca',
    description:
      'Cartier Andrei Mureșanu, Strada Lunetei 15. Condiții de lux și echipamente de ultimă generație.',
    image: '/src/assets/images/location_cluj_muresanu_1797080492757.jpg',
  },
  {
    id: 'pitesti',
    city: 'Pitești',
    description:
      'Complex Fortuna, Bld. I.C. Brătianu nr. 3. Suport dedicat și confidențialitate totală.',
    image: '/src/assets/images/hero_studio20_penthouse_1797080492485.jpg',
  },
] as const;

const FAQ_ITEMS = [
  {
    question: 'Am nevoie de experiență anterioară?',
    answer:
      'Nu ai nevoie de experiență. Trainerii dedicați Studio 20 te învață tot, pas cu pas — de la comunicare și imagine până la optimizarea veniturilor.',
  },
  {
    question: 'Cum este protejată confidențialitatea mea?',
    answer:
      'Membrii din România sunt blocați automat prin geo-blocking, lucrăm cu contracte 100% legale, iar Studio 20 este operator de date autorizat ANSPDCP nr. 0017147.',
  },
  {
    question: 'Cum funcționează minimul garantat de 10.000 de lei?',
    answer:
      'Primești prin contract un prag minim garantat de 10.000 de lei și un comision progresiv de până la 70%, indiferent dacă lucrezi din sediile noastre sau de acasă.',
  },
] as const;

function LocationImage({ src, alt, city }: { src: string; alt: string; city: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#2A2A2A] bg-[#0E0E0E]">
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#111111] p-6 text-center">
          <Building2 className="h-7 w-7 text-[#D4AF37]" aria-hidden="true" />
          <span className="font-display text-lg font-medium text-[#F5F5F5]">
            {city}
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

export default function App({
  onNavigateToJobs,
  hideChrome = false,
}: MainHubLandingProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  const handleApplyClick = (e: React.MouseEvent<HTMLElement>) => {
    if (onNavigateToJobs) {
      e.preventDefault();
      onNavigateToJobs();
    } else {
      window.location.href = 'https://jobs.studio20.online';
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5] flex flex-col">
        {!hideChrome && (
        <header className="sticky top-0 z-40 h-16 border-b border-[#2A2A2A] bg-[#0A0A0A]/90 backdrop-blur-md">
          <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
            <a
              href="#hero"
              className="font-display text-2xl font-semibold tracking-tight text-[#F5F5F5] whitespace-nowrap shrink-0"
            >
              Studio20
            </a>

            <nav
              aria-label="Navigație principală"
              className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A3A3A3]"
            >
              <a
                href="#pe-scurt"
                className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F5F5F5]"
              >
                Cât câștigi
              </a>
              <a
                href="#locatii"
                className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F5F5F5]"
              >
                Locații
              </a>
              <a
                href="#promisiune"
                className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F5F5F5]"
              >
                Promisiune
              </a>
              <a
                href="#intrebari"
                className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F5F5F5]"
              >
                Întrebări
              </a>
            </nav>

            <div className="shrink-0">
              <GoldButton
                size="sm"
                onClick={handleApplyClick}
                icon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
              >
                Aplică Aici!
              </GoldButton>
            </div>
          </div>
        </header>
        )}

        <main className="flex-1">
          {/* 1. HERO SECTION (Full height, impact maxim) */}
          <section
            id="hero"
            className="relative flex min-h-[calc(100vh-4rem)] items-center border-b border-[#2A2A2A]"
          >
            <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-10 px-6 py-12 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-10 lg:py-16">
              {/* Left Column: CRO Copywriting & Primary CTA */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE_LUXURY }}
                className="space-y-6 lg:col-span-7"
              >
                {/* Badge mic auriu sus */}
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/10 px-4 py-1.5 text-xs font-medium text-[#D4AF37]">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Din anul 2000 · 100% Legal · Confidențialitate Garantată</span>
                </div>

                {/* Titlu H1 masiv */}
                <h1 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.06] tracking-tight text-[#F5F5F5]">
                  Câștiguri reale, condiții excelente.
                </h1>

                {/* Subtitlu H2 (Auriu) */}
                <h2 className="font-display text-2xl font-medium leading-snug text-[#D4AF37] sm:text-3xl">
                  Minim garantat 10.000 de lei și comision de până la 70%.
                </h2>

                {/* Paragraf */}
                <p className="max-w-xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg">
                  Nu ai nevoie de experiență. Trainerii te învață tot, pas cu pas. Lucrezi în sediile de lux din București, Cluj, Pitești sau de acasă.
                </p>

                {/* Buton CTA Principal */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <GoldButton
                    size="xl"
                    onClick={handleApplyClick}
                    icon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
                  >
                    Aplică Aici!
                  </GoldButton>

                  <a
                    href="#pe-scurt"
                    className="inline-flex h-14 items-center rounded-lg border border-[#2A2A2A] bg-[#141414] px-7 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-[#D4AF37]/50 hover:text-[#D4AF37]"
                  >
                    Vezi detalii
                  </a>
                </div>
              </motion.div>

              {/* Right Column: Luxury Visual Anchor */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: EASE_LUXURY }}
                className="lg:col-span-5"
              >
                <div className="relative overflow-hidden rounded-2xl border border-[#2A2A2A] bg-[#141414]">
                  {!heroImageFailed ? (
                    <img
                      src="/src/assets/images/hero_studio20_penthouse_1797080492485.jpg"
                      alt="Spațiu de lux Studio 20 cu design interior rafinat și iluminare caldă aurie"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImageFailed(true)}
                      className="aspect-[4/5] w-full object-cover"
                    />
                  ) : (
                    <div className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-3 bg-[#141414] p-8 text-center">
                      <Building2 className="h-10 w-10 text-[#D4AF37]" aria-hidden="true" />
                      <p className="font-display text-2xl text-[#F5F5F5]">
                        Studio 20 · Din anul 2000
                      </p>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/20 to-transparent"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                    <p className="font-mono text-xs tabular-nums text-[#D4AF37]">
                      10.000 LEI MINIM GARANTAT · PÂNĂ LA 70% COMISION
                    </p>
                    <p className="mt-1.5 font-display text-2xl font-medium text-[#F5F5F5]">
                      Vitrina de lux a industriei din România
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* 2. SECȚIUNEA "PE SCURT" (3 Carduri Premium) */}
          <section
            id="pe-scurt"
            className="border-b border-[#2A2A2A] bg-[#0A0A0A] py-20 lg:py-28"
          >
            <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                className="max-w-2xl space-y-3"
              >
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#D4AF37]">
                  Pe scurt
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
                  De ce modelele de top aleg Studio 20
                </h2>
              </motion.div>

              <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                {QUICK_STATS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.5,
                        delay: idx * 0.08,
                        ease: EASE_LUXURY,
                      }}
                      className="flex flex-col justify-between gap-6 rounded-xl border border-[#2A2A2A] bg-[#141414] p-7 transition-colors hover:border-[#D4AF37]/45"
                    >
                      <div className="space-y-4">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#D4AF37]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <h3 className="font-display text-2xl font-semibold text-[#F5F5F5]">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#A3A3A3]">
                          {item.description}
                        </p>
                      </div>

                      <div className="h-px w-full bg-gradient-to-r from-[#D4AF37]/40 via-[#2A2A2A] to-transparent" />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 3. SECȚIUNEA "LOCAȚII DE LUX" (Grid orizontal) */}
          <section
            id="locatii"
            className="border-b border-[#2A2A2A] bg-[#0D0D0D] py-20 lg:py-28"
          >
            <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
              >
                <div className="max-w-2xl space-y-3">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#D4AF37]">
                    Locații de lux
                  </p>
                  <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
                    Spații create pentru confort, intimitate și performanță
                  </h2>
                </div>

                <GoldButton
                  variant="outline"
                  size="md"
                  onClick={handleApplyClick}
                  icon={<MapPin className="h-4 w-4" aria-hidden="true" />}
                  iconPosition="left"
                >
                  Programează o vizită
                </GoldButton>
              </motion.div>

              <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                {LUXURY_LOCATIONS.map((loc, idx) => (
                  <motion.article
                    key={loc.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.08,
                      ease: EASE_LUXURY,
                    }}
                    className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#2A2A2A] bg-[#141414] transition-colors hover:border-[#D4AF37]/45"
                  >
                    <div className="p-4 pb-0">
                      <LocationImage
                        src={loc.image}
                        alt={`Sediu de lux Studio 20 ${loc.city}`}
                        city={loc.city}
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                      <div className="space-y-2">
                        <h3 className="font-display text-2xl font-semibold text-[#F5F5F5]">
                          {loc.city}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#A3A3A3]">
                          {loc.description}
                        </p>
                      </div>

                      <div className="border-t border-[#2A2A2A] pt-4">
                        <a
                          href="https://jobs.studio20.online"
                          onClick={handleApplyClick}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4AF37] transition-colors hover:text-[#ECCF72]"
                        >
                          <span>Aplică pentru {loc.city}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* 4. SECȚIUNEA "PROMISIUNEA MANAGERULUI" (Border auriu subtil în stânga) */}
          <section
            id="promisiune"
            className="border-b border-[#2A2A2A] bg-[#0A0A0A] py-20 lg:py-28"
          >
            <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                className="rounded-xl border border-[#2A2A2A] border-l-2 border-l-[#D4AF37] bg-[#141414] p-7 sm:p-10 lg:p-12"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-4 flex justify-center">
                    <div className="relative h-56 w-56 sm:h-64 sm:w-64 overflow-hidden rounded-full border-2 border-[#D4AF37] bg-[#0A0A0A] shadow-[0_12px_36px_-12px_rgba(212,175,55,0.3)]">
                      {!portraitFailed ? (
                        <img
                          src="/assets/aistudio/robert_9740a18f.png"
                          alt="Robert Vanderty, Manager Studio 20"
                          referrerPolicy="no-referrer"
                          onError={() => setPortraitFailed(true)}
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#0F0F0F] p-6 text-center">
                          <span className="font-display text-xl text-[#D4AF37]">
                            Robert Vanderty
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-6 lg:col-span-8">
                    <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#D4AF37]">
                      <Quote className="h-4 w-4" aria-hidden="true" />
                      <span>Promisiunea Managerului</span>
                    </div>

                    <blockquote className="font-display text-2xl italic leading-relaxed text-[#F5F5F5] sm:text-3xl">
                      „Îți promit că voi face tot posibilul să te ajut, că îți voi spune întotdeauna adevărul și că te voi respecta. Dacă ești serioasă, ambițioasă și corectă, aici e locul tău.”
                    </blockquote>

                    <div className="flex flex-col gap-4 border-t border-[#2A2A2A] pt-6 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="font-display text-xl font-semibold text-[#D4AF37]">
                          Robert Vanderty, Manager Studio 20
                        </p>
                        <p className="text-xs text-[#A3A3A3]">
                          Transparență totală și suport dedicat din anul 2000
                        </p>
                      </div>

                      <GoldButton
                        size="md"
                        onClick={handleApplyClick}
                        icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                      >
                        Aplică Aici!
                      </GoldButton>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Secțiune Întrebări Frecvente (pentru link-ul rapid "Întrebări") */}
          <section
            id="intrebari"
            className="border-b border-[#2A2A2A] bg-[#0D0D0D] py-16 lg:py-20"
          >
            <div className="mx-auto max-w-[920px] px-6 lg:px-10">
              <div className="mb-8 space-y-2 text-center">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#D4AF37]">
                  Întrebări frecvente
                </p>
                <h2 className="font-display text-3xl font-semibold text-[#F5F5F5]">
                  Tot ce trebuie să știi înainte de a aplica
                </h2>
              </div>

              <div className="space-y-3">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={item.question}
                      className="rounded-xl border border-[#2A2A2A] bg-[#141414]"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-medium text-[#F5F5F5] cursor-pointer"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          aria-hidden="true"
                          className={[
                            'h-4 w-4 shrink-0 text-[#D4AF37] transition-transform duration-200',
                            isOpen ? 'rotate-180' : '',
                          ].join(' ')}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-[#2A2A2A] px-6 py-4 text-sm leading-relaxed text-[#A3A3A3]">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </main>

        {/* 5. FOOTER */}
        {!hideChrome && (
        <footer id="contact" className="bg-[#0A0A0A] py-12">
          <div className="mx-auto max-w-[1280px] space-y-8 px-6 lg:px-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="space-y-1.5">
                <p className="font-display text-2xl font-semibold text-[#F5F5F5]">
                  Studio 20
                </p>
                <p className="text-xs text-[#A3A3A3]">
                  București · Cluj-Napoca · Pitești · Remote
                </p>
              </div>

              {/* Link-uri rapide: Cât câștigi, Locații, Întrebări, Contact */}
              <nav
                aria-label="Link-uri rapide footer"
                className="flex flex-wrap items-center gap-6 text-sm text-[#A3A3A3]"
              >
                <a
                  href="#pe-scurt"
                  className="transition-colors hover:text-[#D4AF37]"
                >
                  Cât câștigi
                </a>
                <a
                  href="#locatii"
                  className="transition-colors hover:text-[#D4AF37]"
                >
                  Locații
                </a>
                <a
                  href="#intrebari"
                  className="transition-colors hover:text-[#D4AF37]"
                >
                  Întrebări
                </a>
                <a
                  href="https://jobs.studio20.online"
                  onClick={handleApplyClick}
                  className="transition-colors hover:text-[#D4AF37]"
                >
                  Contact
                </a>
              </nav>
            </div>

            <div className="space-y-3 border-t border-[#2A2A2A] pt-6 text-xs leading-relaxed text-[#A3A3A3]">
              <p>
                Studio 20 este operator de date cu caracter personal autorizat de ANSPDCP cu numărul 0017147. Confidențialitate 100%.
              </p>
              <p className="text-[#F5F5F5]/80">
                © 2026 Studio20. Toate drepturile rezervate.
              </p>
            </div>
          </div>
        </footer>
        )}
      </div>
    </MotionConfig>
  );
}
