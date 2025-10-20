# HealthForm AI Parser

A production-ready medical form parsing application that extracts structured data from healthcare documents using AI technology. Built for Helpcare AI to demonstrate healthcare domain expertise and AI orchestration capabilities.

## Features

- **File Upload**: Drag-and-drop or click to upload PDF and image files (JPEG, PNG)
- **AI-Powered Parsing**: Leverages Claude Vision API for accurate data extraction
- **Structured Data Extraction**: Parses patient information, insurance details, medical history, and emergency contacts
- **JSON Export**: Download extracted data in JSON format
- **Error Handling**: Comprehensive error messages with retry logic
- **Responsive Design**: Mobile-friendly interface with professional healthcare aesthetic
- **Type-Safe**: Built with TypeScript in strict mode
- **Production-Ready**: Includes validation, security best practices, and error boundaries

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript 5.3+
- **Styling**: Tailwind CSS 3.x
- **Validation**: Zod
- **AI**: Anthropic Claude API (Claude 3.5 Sonnet)
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Anthropic API key ([Get one here](https://console.anthropic.com/))

### Installation

1. Navigate to the project directory:
   ```bash
   cd healthform-parser
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```

4. Add your Anthropic API key to `.env.local`:
   ```
   ANTHROPIC_API_KEY=sk-ant-your-api-key-here
   ```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Usage

1. **Upload a File**: Drag and drop a medical form (PDF or image) or click to browse
2. **Parse**: Click "Parse Medical Form" to process the document
3. **Review Results**: View extracted data organized by category
4. **Export**: Download the structured data as JSON

## Extracted Data Fields

- Patient Name
- Date of Birth
- Gender
- Address
- Phone Number
- Email Address
- Insurance Provider
- Insurance Policy Number
- Insurance Group Number
- Primary Care Physician
- Current Medications
- Allergies
- Medical Conditions
- Emergency Contact Information

## File Requirements

- **Formats**: PDF, JPEG, PNG
- **Maximum Size**: 4.5MB
- **Content**: Medical forms with clear, readable text

## API Endpoints

### POST `/api/parse`

Parses a medical form file and returns structured data.

**Request**: `multipart/form-data` with `file` field

**Response**:
```json
{
  "success": true,
  "data": {
    "patientName": "John Doe",
    "dateOfBirth": "1985-05-15",
    ...
  }
}
```

**Error Response**:
```json
{
  "error": "Error Type",
  "details": "Detailed error message"
}
```

## Project Structure

```
healthform-parser/
├── app/
│   ├── api/
│   │   └── parse/
│   │       └── route.ts       # API endpoint for parsing
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Main page component
├── components/
│   ├── ErrorDisplay.tsx       # Error UI component
│   ├── FileUpload.tsx         # File upload component
│   ├── LoadingSpinner.tsx     # Loading states
│   └── ParseResults.tsx       # Results display
├── lib/
│   ├── anthropic.ts           # Claude API integration
│   ├── types.ts               # TypeScript types
│   ├── utils.ts               # Utility functions
│   └── validation.ts          # Zod schemas
├── .env.example               # Environment variables template
├── .env.local                 # Your API keys (gitignored)
├── next.config.js             # Next.js configuration
├── package.json               # Dependencies
├── tailwind.config.ts         # Tailwind configuration
└── tsconfig.json              # TypeScript configuration
```

## Security

- Input validation using Zod schemas
- File type and size restrictions
- Secure API key handling via environment variables
- No sensitive data stored in code
- Error messages don't expose internal details

## Performance

- Retry logic with exponential backoff
- Optimized file processing
- Lazy loading of components
- Mobile-responsive design
- Fast loading times (<2s)

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variable:
   - `ANTHROPIC_API_KEY`: Your Anthropic API key
4. Deploy

### Environment Variables

Required:
- `ANTHROPIC_API_KEY`: Anthropic API key for Claude

## License

MIT License

## Support

For issues or questions:
- Check the error messages in the UI
- Review the browser console for detailed logs
- Ensure your Anthropic API key is valid and has sufficient credits
- Verify the uploaded file meets size and format requirements
