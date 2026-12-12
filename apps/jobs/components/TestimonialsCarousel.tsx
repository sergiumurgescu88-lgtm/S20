import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { PremiumCard } from '@/packages/ui';
import { STUDIO20_TESTIMONIALS } from '@/apps/jobs/data/studioContent';

export default function TestimonialsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = STUDIO20_TESTIMONIALS.length;
  const activeItem = STUDIO20_TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <div className="space-y-6">
      {/* Selector rapid pe modele (Lavinia / Simona / Natalia) */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Alege testimonial"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#2A2A2A] bg-[#141414] p-1 self-start"
        >
          {STUDIO20_TESTIMONIALS.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={[
                  'rounded-md px-4 py-2 text-xs font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0',
                  isSelected
                    ? 'bg-[#D4AF37] text-[#0A0A0A] font-semibold'
                    : 'text-[#A3A3A3] hover:text-[#F5F5F5]',
                ].join(' ')}
              >
                {item.name} ({item.age} ani)
              </button>
            );
          })}
        </div>

        {/* Butoane navigare stânga/dreapta */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <span className="mr-2 font-mono text-xs tabular-nums text-[#A3A3A3]">
            0{activeIndex + 1} / 0{total}
          </span>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Testimonial anterior"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#2A2A2A] bg-[#141414] text-[#F5F5F5] transition-colors hover:border-[#D4AF37]/60 hover:text-[#D4AF37] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Testimonial următor"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#2A2A2A] bg-[#141414] text-[#F5F5F5] transition-colors hover:border-[#D4AF37]/60 hover:text-[#D4AF37] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Card principal carousel */}
      <PremiumCard
        padding="lg"
        elevated
        className="relative overflow-hidden border-[#2A2A2A]"
      >
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="space-y-6 md:max-w-3xl">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
              <Quote className="h-5 w-5" aria-hidden="true" />
            </div>

            <blockquote
              key={activeItem.id}
              className="font-display text-2xl italic leading-relaxed text-[#F5F5F5] sm:text-3xl"
            >
              „{activeItem.quote}”
            </blockquote>
          </div>

          <div className="shrink-0 space-y-1.5 border-t border-[#2A2A2A] pt-5 md:border-t-0 md:border-l md:pl-8 md:pt-0 md:min-w-[240px]">
            <p className="font-display text-2xl font-semibold text-[#F5F5F5]">
              {activeItem.name}, {activeItem.age} ani
            </p>
            <p className="text-xs font-medium text-[#D4AF37]">
              {activeItem.location}
            </p>
            <p className="text-xs text-[#A3A3A3]">{activeItem.tenure}</p>
          </div>
        </div>
      </PremiumCard>
    </div>
  );
}
