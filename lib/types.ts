export interface ParsedHealthFormData {
  patientName: string | null;
  dateOfBirth: string | null;
  gender: string | null;
  address: string | null;
  phoneNumber: string | null;
  emailAddress: string | null;
  insuranceProvider: string | null;
  insurancePolicyNumber: string | null;
  insuranceGroupNumber: string | null;
  primaryCarePhysician: string | null;
  medications: string[] | null;
  allergies: string[] | null;
  medicalConditions: string[] | null;
  emergencyContactName: string | null;
  emergencyContactPhone: string | null;
  relationship: string | null;
  additionalNotes: string | null;
}

export interface ApiError {
  error: string;
  details?: string;
}

export type ParseResult =
  | { success: true; data: ParsedHealthFormData }
  | { success: false; error: string; details?: string };
