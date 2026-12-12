export interface JobApplicationPayload {
  fullName: string;
  phone: string;
  email: string;
  locationId: string;
  preferredShift: 'Dimineață' | 'După-amiază' | 'Noapte' | 'Flexibil';
  experienceLevel: 'Începătoare (fără experiență)' | 'Cu experiență';
  confidentialityAccepted: boolean;
}

export interface JobApplicationResponse {
  referenceCode: string;
  submittedAt: string;
  locationName: string;
  assignedManager: string;
}

export function validateApplication(
  payload: JobApplicationPayload
): Partial<Record<keyof JobApplicationPayload, string>> {
  const errors: Partial<Record<keyof JobApplicationPayload, string>> = {};

  if (!payload.fullName.trim() || payload.fullName.trim().length < 2) {
    errors.fullName = 'Introdu numele complet (minim 2 caractere).';
  }

  const cleanedPhone = payload.phone.replace(/[\s\-().]/g, '');
  if (!/^\+?[0-9]{9,15}$/.test(cleanedPhone)) {
    errors.phone = 'Introdu un număr de telefon valid (ex: 07xx xxx xxx).';
  }

  if (
    payload.email.trim().length > 0 &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email.trim())
  ) {
    errors.email = 'Adresa de email nu are un format valid.';
  }

  if (!payload.locationId) {
    errors.locationId = 'Selectează unul dintre cele 5 sedii.';
  }

  if (!payload.confidentialityAccepted) {
    errors.confidentialityAccepted =
      'Confirmă acordul de confidențialitate pentru procesarea aplicării.';
  }

  return errors;
}

export function submitJobApplication(
  payload: JobApplicationPayload,
  locationName: string
): JobApplicationResponse {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return {
    referenceCode: `S20-${randomDigits}`,
    submittedAt: new Date().toLocaleTimeString('ro-RO', {
      hour: '2-digit',
      minute: '2-digit',
    }),
    locationName,
    assignedManager: 'Manager Robert Vanderty',
  };
}
