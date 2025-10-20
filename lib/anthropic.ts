import Anthropic from '@anthropic-ai/sdk';
import { ParsedHealthFormData, parsedHealthFormSchema } from './validation';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

const SYSTEM_PROMPT = `You are a medical form data extraction expert. Your task is to extract structured information from healthcare documents with high accuracy.

Extract the following information from the medical form:
- Patient Name (full name)
- Date of Birth (in YYYY-MM-DD format if possible)
- Gender
- Address (full address)
- Phone Number
- Email Address
- Insurance Provider
- Insurance Policy Number
- Insurance Group Number
- Primary Care Physician
- Current Medications (list)
- Allergies (list)
- Medical Conditions (list)
- Emergency Contact Name
- Emergency Contact Phone
- Relationship to Patient
- Any Additional Notes

Return ONLY a valid JSON object with the following structure. Use null for missing fields:
{
  "patientName": "string or null",
  "dateOfBirth": "string or null",
  "gender": "string or null",
  "address": "string or null",
  "phoneNumber": "string or null",
  "emailAddress": "string or null",
  "insuranceProvider": "string or null",
  "insurancePolicyNumber": "string or null",
  "insuranceGroupNumber": "string or null",
  "primaryCarePhysician": "string or null",
  "medications": ["array of strings or null"],
  "allergies": ["array of strings or null"],
  "medicalConditions": ["array of strings or null"],
  "emergencyContactName": "string or null",
  "emergencyContactPhone": "string or null",
  "relationship": "string or null",
  "additionalNotes": "string or null"
}

Be precise and accurate. If information is unclear or missing, use null.`;

export async function parseHealthFormWithClaude(
  base64Data: string,
  mediaType: 'image/jpeg' | 'image/png' | 'application/pdf'
): Promise<ParsedHealthFormData> {
  const isPdf = mediaType === 'application/pdf';

  const contentBlock = isPdf
    ? {
        type: 'document' as const,
        source: {
          type: 'base64' as const,
          media_type: 'application/pdf' as const,
          data: base64Data,
        },
      }
    : {
        type: 'image' as const,
        source: {
          type: 'base64' as const,
          media_type: mediaType as 'image/jpeg' | 'image/png',
          data: base64Data,
        },
      };

  const message = await anthropic.messages.create({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: 4096,
    messages: [
      {
        role: 'user',
        content: [
          contentBlock,
          {
            type: 'text',
            text: 'Please extract all medical form information from this document and return it as a JSON object following the specified structure.',
          },
        ],
      },
    ],
    system: SYSTEM_PROMPT,
  });

  const textContent = message.content.find((block) => block.type === 'text');
  if (!textContent || textContent.type !== 'text') {
    throw new Error('No text response received from Claude');
  }

  let jsonText = textContent.text.trim();

  const jsonMatch = jsonText.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    jsonText = jsonMatch[0];
  }

  let parsedData: unknown;
  try {
    parsedData = JSON.parse(jsonText);
  } catch (error) {
    throw new Error(
      `Failed to parse JSON response from Claude: ${error instanceof Error ? error.message : String(error)}`
    );
  }

  const validatedData = parsedHealthFormSchema.parse(parsedData);
  return validatedData;
}
