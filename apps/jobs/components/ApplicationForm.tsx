import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  User,
} from 'lucide-react';
import { GoldButton, PremiumCard, StudioInput } from '@/packages/ui';

export const STUDIO_OPTIONS = [
  'București — Piața Unirii',
  'Cluj-Napoca — Andrei Mureșanu',
  'Pitești — Complex Fortuna',
  'Remote',
] as const;

export type StudioOption = (typeof STUDIO_OPTIONS)[number];

const applicationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Introdu numele tău complet (minim 2 caractere).')
    .max(80, 'Numele poate avea maximum 80 de caractere.'),
  whatsapp: z
    .string()
    .trim()
    .regex(
      /^\+?[0-9\s\-().]{9,18}$/,
      'Introdu un număr de WhatsApp valid (ex: 07xx xxx xxx).'
    ),
  email: z
    .string()
    .trim()
    .email('Introdu o adresă de email validă.'),
  studio: z.enum(STUDIO_OPTIONS, {
    message: 'Selectează unul dintre studiourile disponibile sau opțiunea Remote.',
  }),
  specialMessage: z
    .string()
    .trim()
    .max(1000, 'Mesajul special nu poate depăși 1000 de caractere.')
    .optional(),
  isOver18: z
    .boolean()
    .refine((val) => val === true, {
      message: 'Trebuie să confirmi că ai peste 18 ani pentru a aplica.',
    }),
  privacyAccepted: z
    .boolean()
    .refine((val) => val === true, {
      message:
        'Acordul privind prelucrarea datelor (ANSPDCP nr. 0017147) este obligatoriu.',
    }),
});

export type ApplicationFormValues = z.infer<typeof applicationSchema>;

export interface ApplicationFormProps {
  preselectedStudio?: StudioOption;
}

export default function ApplicationForm({
  preselectedStudio = 'București — Piața Unirii',
}: ApplicationFormProps) {
  const [submittedData, setSubmittedData] =
    useState<ApplicationFormValues | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    mode: 'onBlur',
    defaultValues: {
      name: '',
      whatsapp: '',
      email: '',
      studio: preselectedStudio,
      specialMessage: '',
      isOver18: false,
      privacyAccepted: false,
    },
  });

  useEffect(() => {
    setValue('studio', preselectedStudio, { shouldValidate: false });
  }, [preselectedStudio, setValue]);

  const specialMessageValue = watch('specialMessage') ?? '';
  const isOver18Checked = watch('isOver18');
  const privacyChecked = watch('privacyAccepted');

  const onSubmit = async (data: ApplicationFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 450));
    setSubmittedData(data);
  };

  if (submittedData) {
    return (
      <PremiumCard
        padding="lg"
        elevated
        className="border-[#D4AF37]/40 bg-gradient-to-b from-[#171510] to-[#141414]"
      >
        <div className="mx-auto max-w-lg space-y-6 py-4 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#D4AF37]">
            <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
          </div>

          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#10B981]">
              Aplicare înregistrată cu succes
            </p>
            <h3 className="font-display text-3xl font-semibold leading-snug text-[#F5F5F5]">
              Mulțumim! Robert Vanderty sau un recruiter te va contacta în cel mai scurt timp.
            </h3>
            <p className="text-sm leading-relaxed text-[#A3A3A3]">
              Datele tale sunt protejate conform politicii de confidențialitate Studio20 (ANSPDCP nr. 0017147).
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#2A2A2A] bg-[#0A0A0A] p-4 text-left text-xs sm:grid-cols-2">
            <div>
              <span className="block text-[#A3A3A3]">Candidat</span>
              <span className="mt-0.5 block font-medium text-[#F5F5F5]">
                {submittedData.name}
              </span>
            </div>
            <div>
              <span className="block text-[#A3A3A3]">Studio ales</span>
              <span className="mt-0.5 block font-medium text-[#D4AF37]">
                {submittedData.studio}
              </span>
            </div>
          </div>

          <div className="pt-2">
            <GoldButton
              variant="outline"
              size="md"
              onClick={() => {
                setSubmittedData(null);
                reset({
                  name: '',
                  whatsapp: '',
                  email: '',
                  studio: preselectedStudio,
                  specialMessage: '',
                  isOver18: false,
                  privacyAccepted: false,
                });
              }}
            >
              Trimite o nouă aplicare
            </GoldButton>
          </div>
        </div>
      </PremiumCard>
    );
  }

  return (
    <PremiumCard
      padding="lg"
      elevated
      className="border-[#2A2A2A] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.95)]"
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
        {/* Header intern formular */}
        <div className="flex flex-col gap-2 border-b border-[#2A2A2A] pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-2xl font-semibold text-[#F5F5F5]">
              Formular Confidențial de Aplicare
            </h3>
            <p className="mt-1 text-xs text-[#A3A3A3]">
              Programare interviu privat · Răspuns rapid pe WhatsApp sau Email
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#D4AF37]">
            <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>ANSPDCP nr. 0017147</span>
          </div>
        </div>

        {/* Nume & WhatsApp */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <StudioInput
            label="Nume"
            required
            autoComplete="name"
            leftIcon={<User className="h-4 w-4" />}
            error={errors.name?.message}
            {...register('name')}
          />

          <StudioInput
            label="WhatsApp"
            type="tel"
            required
            autoComplete="tel"
            leftIcon={<Phone className="h-4 w-4" />}
            error={errors.whatsapp?.message}
            {...register('whatsapp')}
          />
        </div>

        {/* Email & Alege Studio (Dropdown) */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <StudioInput
            label="Email"
            type="email"
            required
            autoComplete="email"
            leftIcon={<Mail className="h-4 w-4" />}
            error={errors.email?.message}
            {...register('email')}
          />

          <div className="w-full">
            <div className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]"
              >
                <MapPin className="h-4 w-4" />
              </span>

              <select
                id="studio-select"
                aria-label="Alege Studio"
                aria-invalid={Boolean(errors.studio)}
                className={[
                  'w-full h-14 appearance-none rounded-lg bg-[#0F0F0F] text-sm text-[#F5F5F5]',
                  'border pt-5 pb-1.5 pl-11 pr-10 cursor-pointer',
                  'transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none',
                  errors.studio
                    ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-2 focus:ring-[#EF4444]/25'
                    : 'border-[#2A2A2A] hover:border-[#3A3A3A] focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25',
                ].join(' ')}
                {...register('studio')}
              >
                {STUDIO_OPTIONS.map((option) => (
                  <option
                    key={option}
                    value={option}
                    className="bg-[#141414] text-[#F5F5F5]"
                  >
                    {option}
                  </option>
                ))}
              </select>

              <label
                htmlFor="studio-select"
                className="pointer-events-none absolute left-11 top-2 text-[11px] font-medium tracking-wide text-[#D4AF37] select-none"
              >
                Alege Studio<span className="ml-0.5">*</span>
              </label>

              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A3A3A3]"
              />
            </div>

            {errors.studio && (
              <p
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs text-[#EF4444]"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.studio.message}</span>
              </p>
            )}
          </div>
        </div>

        {/* Mesaj special */}
        <div className="space-y-1.5">
          <div className="relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-4 text-[#A3A3A3]"
            >
              <MessageSquare className="h-4 w-4" />
            </span>

            <textarea
              id="special-message"
              rows={3}
              placeholder="Scrie aici preferințele tale de program, întrebări sau detalii despre experiență (opțional)..."
              className={[
                'w-full rounded-lg bg-[#0F0F0F] text-sm text-[#F5F5F5] placeholder:text-[#6B6B6B]',
                'border pt-7 pb-3 pl-11 pr-4 resize-none',
                'transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none',
                errors.specialMessage
                  ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-2 focus:ring-[#EF4444]/25'
                  : 'border-[#2A2A2A] hover:border-[#3A3A3A] focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25',
              ].join(' ')}
              {...register('specialMessage')}
            />

            <label
              htmlFor="special-message"
              className="pointer-events-none absolute left-11 top-2 text-[11px] font-medium tracking-wide text-[#A3A3A3] select-none"
            >
              Mesaj special
            </label>
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#A3A3A3]">
            {errors.specialMessage ? (
              <span className="flex items-center gap-1 text-[#EF4444]">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {errors.specialMessage.message}
              </span>
            ) : (
              <span>Toate mesajele sunt citite exclusiv de echipa de recrutare.</span>
            )}
            <span className="font-mono tabular-nums">
              {specialMessageValue.length}/1000
            </span>
          </div>
        </div>

        {/* Checkbox-uri obligatorii cu validare strictă */}
        <div className="space-y-3 rounded-xl border border-[#2A2A2A] bg-[#0B0B0B] p-4 sm:p-5">
          {/* Checkbox 18+ */}
          <div>
            <label className="flex items-start gap-3 cursor-pointer select-none">
              <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                <input
                  type="checkbox"
                  className="peer sr-only"
                  {...register('isOver18')}
                />
                <span
                  aria-hidden="true"
                  className={[
                    'flex h-5 w-5 items-center justify-center rounded border transition-colors duration-200',
                    isOver18Checked
                      ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0A0A0A]'
                      : errors.isOver18
                        ? 'border-[#EF4444] bg-[#0F0F0F]'
                        : 'border-[#3A3A3A] bg-[#0F0F0F] peer-focus-visible:ring-2 peer-focus-visible:ring-[#D4AF37]',
                  ].join(' ')}
                >
                  {isOver18Checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                </span>
              </span>
              <span className="text-xs sm:text-sm leading-relaxed text-[#F5F5F5]">
                Confirm că am peste 18 ani <span className="text-[#D4AF37]">*</span>
              </span>
            </label>
            {errors.isOver18 && (
              <p
                role="alert"
                className="mt-1.5 ml-8 flex items-center gap-1.5 text-xs text-[#EF4444]"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.isOver18.message}</span>
              </p>
            )}
          </div>

          {/* Checkbox ANSPDCP */}
          <div>
            <label className="flex items-start gap-3 cursor-pointer select-none">
              <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                <input
                  type="checkbox"
                  className="peer sr-only"
                  {...register('privacyAccepted')}
                />
                <span
                  aria-hidden="true"
                  className={[
                    'flex h-5 w-5 items-center justify-center rounded border transition-colors duration-200',
                    privacyChecked
                      ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0A0A0A]'
                      : errors.privacyAccepted
                        ? 'border-[#EF4444] bg-[#0F0F0F]'
                        : 'border-[#3A3A3A] bg-[#0F0F0F] peer-focus-visible:ring-2 peer-focus-visible:ring-[#D4AF37]',
                  ].join(' ')}
                >
                  {privacyChecked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                </span>
              </span>
              <span className="text-xs sm:text-sm leading-relaxed text-[#A3A3A3]">
                Sunt de acord cu prelucrarea datelor conform politicii de confidențialitate (ANSPDCP nr. 0017147){' '}
                <span className="text-[#D4AF37]">*</span>
              </span>
            </label>
            {errors.privacyAccepted && (
              <p
                role="alert"
                className="mt-1.5 ml-8 flex items-center gap-1.5 text-xs text-[#EF4444]"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.privacyAccepted.message}</span>
              </p>
            )}
          </div>
        </div>

        {/* Submit CTA */}
        <div className="space-y-3 pt-1">
          <GoldButton
            type="submit"
            size="xl"
            fullWidth
            isLoading={isSubmitting}
            icon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
          >
            Aplică Aici!
          </GoldButton>

          <p className="flex items-center justify-center gap-2 text-center text-xs text-[#A3A3A3]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
            <span>100% legal · Confidențialitate garantată · Fără obligații</span>
          </p>
        </div>
      </form>
    </PremiumCard>
  );
}
