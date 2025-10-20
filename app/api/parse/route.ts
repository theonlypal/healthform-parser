import { NextRequest, NextResponse } from 'next/server';
import { fileUploadSchema, MAX_FILE_SIZE_BYTES } from '@/lib/validation';
import { parseHealthFormWithClaude } from '@/lib/anthropic';
import { fileToBase64, retryWithBackoff } from '@/lib/utils';

export const runtime = 'nodejs';
export const maxDuration = 60;

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        {
          error: 'Configuration Error',
          details: 'Anthropic API key is not configured',
        },
        { status: 500 }
      );
    }

    const formData = await request.formData();
    const file = formData.get('file');

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        {
          error: 'Validation Error',
          details: 'No file provided or invalid file format',
        },
        { status: 400 }
      );
    }

    const validationResult = fileUploadSchema.safeParse({ file });
    if (!validationResult.success) {
      const errorMessage = validationResult.error.issues[0]?.message || 'Invalid file';
      return NextResponse.json(
        {
          error: 'Validation Error',
          details: errorMessage,
        },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        {
          error: 'File Too Large',
          details: 'File size exceeds 4.5MB limit',
        },
        { status: 400 }
      );
    }

    let base64Data: string;
    try {
      base64Data = await fileToBase64(file);
    } catch {
      return NextResponse.json(
        {
          error: 'File Processing Error',
          details: 'Failed to process file data',
        },
        { status: 500 }
      );
    }

    const mediaType = file.type as 'image/jpeg' | 'image/png' | 'application/pdf';

    let parsedData;
    try {
      parsedData = await retryWithBackoff(
        async () => await parseHealthFormWithClaude(base64Data, mediaType),
        3,
        1000
      );
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';

      if (errorMessage.includes('API key')) {
        return NextResponse.json(
          {
            error: 'Authentication Error',
            details: 'Invalid or missing API key',
          },
          { status: 401 }
        );
      }

      if (errorMessage.includes('rate limit')) {
        return NextResponse.json(
          {
            error: 'Rate Limit Exceeded',
            details: 'Too many requests. Please try again in a moment.',
          },
          { status: 429 }
        );
      }

      return NextResponse.json(
        {
          error: 'Parsing Error',
          details: `Failed to parse medical form: ${errorMessage}`,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: parsedData,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Unexpected error in parse API:', error);
    if (error instanceof Error) {
      console.error('Error stack:', error.stack);
    }

    return NextResponse.json(
      {
        error: 'Internal Server Error',
        details: error instanceof Error ? error.message : 'An unexpected error occurred',
      },
      { status: 500 }
    );
  }
}
