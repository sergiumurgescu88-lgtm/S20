import { motion, MotionConfig } from 'framer-motion';
import { BrainCircuit, MousePointerClick, Share2 } from 'lucide-react';

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

const ECOSISTEM_FEATURES = [
  {
    id: 'zero-typing-ai',
    title: 'Zero Typing AI',
    description:
      'Nu știi engleză? Nicio problemă. Asistentul nostru traduce și răspunde instant, tu doar dai click și încasezi.',
    icon: MousePointerClick,
    tag: '01 · Asistent Conversațional',
  },
  {
    id: 'fan-dossier',
    title: 'Fan Dossier Inteligent',
    description:
      'Știm exact ce îi place fiecărui membru VIP. Tu doar oferi experiența perfectă, noi îți dăm informația.',
    icon: BrainCircuit,
    tag: '02 · Memorie & Preferințe VIP',
  },
  {
    id: 'social-autopilot',
    title: 'Social Media pe Pilot Automate',
    description:
      'Postăm automat conținutul tău pe toate rețelele sociale. Tu te odihnești, traficul vine singur.',
    icon: Share2,
    tag: '03 · Distribuție Multi-Platformă',
  },
] as const;

export default function EcosistemSellingPoint() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="ecosistem-ai"
        className="border-t border-[#2A2A2A] bg-[#0D0D0D] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE_LUXURY }}
            className="max-w-3xl space-y-3"
          >
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF37]">
              Studio20 Ecosistem · Tehnologie Exclusivă
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
              Nu ești singură în cameră. Ai toată echipa Studio20, plus AI-ul nostru.
            </h2>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ECOSISTEM_FEATURES.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <motion.article
                  key={feature.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: EASE_LUXURY,
                  }}
                  className="group flex flex-col justify-between gap-8 rounded-xl border border-[#2A2A2A] bg-[#141414] p-7 transition-colors duration-300 hover:border-[#D4AF37]"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#D4AF37] transition-colors duration-300 group-hover:bg-[#D4AF37] group-hover:text-[#0A0A0A]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[11px] text-[#A3A3A3]">
                        {feature.tag}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-display text-2xl font-semibold leading-snug text-[#F5F5F5]">
                        {feature.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#A3A3A3]">
                        {feature.description}
                      </p>
                    </div>
                  </div>

                  <div className="h-px w-full bg-gradient-to-r from-[#D4AF37]/50 via-[#2A2A2A] to-transparent" />
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
