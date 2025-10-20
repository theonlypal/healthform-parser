import { z } from 'zod';

export const ALLOWED_FILE_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/jpg',
  'image/png',
] as const;

export const MAX_FILE_SIZE_MB = 4.5;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

export const fileUploadSchema = z.object({
  file: z
    .instanceof(File)
    .refine((file) => file.size > 0, {
      message: 'File cannot be empty',
    })
    .refine((file) => file.size <= MAX_FILE_SIZE_BYTES, {
      message: `File size must be less than ${MAX_FILE_SIZE_MB}MB`,
    })
    .refine((file) => ALLOWED_FILE_TYPES.includes(file.type as typeof ALLOWED_FILE_TYPES[number]), {
      message: 'File must be a PDF or image (JPEG, PNG)',
    }),
});

export const parsedHealthFormSchema = z.object({
  patientName: z.string().nullable(),
  dateOfBirth: z.string().nullable(),
  gender: z.string().nullable(),
  address: z.string().nullable(),
  phoneNumber: z.string().nullable(),
  emailAddress: z.string().nullable(),
  insuranceProvider: z.string().nullable(),
  insurancePolicyNumber: z.string().nullable(),
  insuranceGroupNumber: z.string().nullable(),
  primaryCarePhysician: z.string().nullable(),
  medications: z.array(z.string()).nullable(),
  allergies: z.array(z.string()).nullable(),
  medicalConditions: z.array(z.string()).nullable(),
  emergencyContactName: z.string().nullable(),
  emergencyContactPhone: z.string().nullable(),
  relationship: z.string().nullable(),
  additionalNotes: z.string().nullable(),
});

export type FileUploadInput = z.infer<typeof fileUploadSchema>;
export type ParsedHealthFormData = z.infer<typeof parsedHealthFormSchema>;
