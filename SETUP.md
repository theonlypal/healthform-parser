# HealthForm AI Parser - Setup Guide

## Quick Start

Follow these steps to get the application running on your local machine.

### 1. Prerequisites Check

Ensure you have the following installed:
- Node.js version 18 or higher
- npm (comes with Node.js)
- A text editor (VS Code recommended)

Check your Node.js version:
```bash
node --version
```

### 2. Install Dependencies

Navigate to the project directory and install all required packages:

```bash
cd healthform-parser
npm install
```

This will install:
- Next.js 14
- React 18
- TypeScript 5
- Tailwind CSS 3
- Anthropic SDK
- Zod for validation
- Other utility packages

### 3. Configure Environment Variables

The application requires an Anthropic API key to function.

#### Get Your API Key

1. Visit [https://console.anthropic.com/](https://console.anthropic.com/)
2. Sign up or log in to your account
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key (starts with `sk-ant-`)

#### Set Up Environment File

1. Copy the example environment file:
   ```bash
   cp .env.example .env.local
   ```

2. Open `.env.local` in your text editor

3. Replace `your_api_key_here` with your actual Anthropic API key:
   ```
   ANTHROPIC_API_KEY=sk-ant-your-actual-api-key-here
   ```

4. Save the file

### 4. Run the Development Server

Start the Next.js development server:

```bash
npm run dev
```

You should see output like:
```
> healthform-parser@0.1.0 dev
> next dev

  ▲ Next.js 14.2.33
  - Local:        http://localhost:3000

 ✓ Ready in 2.5s
```

### 5. Open the Application

Open your web browser and navigate to:
```
http://localhost:3000
```

You should see the HealthForm AI Parser interface.

### 6. Test the Application

1. Prepare a test medical form:
   - Use a PDF or image (JPEG/PNG) file
   - Must be less than 4.5MB
   - Should contain medical form information

2. Upload the file:
   - Drag and drop onto the upload area, OR
   - Click the upload area to browse for a file

3. Click "Parse Medical Form"

4. Wait for the AI to process (typically 5-15 seconds)

5. Review the extracted data

6. Export as JSON if needed

## Troubleshooting

### API Key Issues

**Problem**: "Configuration Error: Anthropic API key is not configured"

**Solution**:
1. Verify `.env.local` exists in the project root
2. Check the API key is correctly formatted (starts with `sk-ant-`)
3. Ensure no extra spaces or quotes around the key
4. Restart the development server after changing environment variables

### File Upload Issues

**Problem**: "File size must be less than 4.5MB"

**Solution**: Compress your file or use a smaller document

**Problem**: "File must be a PDF or image (JPEG, PNG)"

**Solution**: Ensure your file is one of the supported formats

### Build Issues

**Problem**: TypeScript errors during build

**Solution**:
```bash
npm run build
```

If errors persist, delete `.next` folder and rebuild:
```bash
rm -rf .next
npm run build
```

### Port Already in Use

**Problem**: Port 3000 is already in use

**Solution**: Either:
1. Stop the other process using port 3000, OR
2. Run on a different port:
   ```bash
   npm run dev -- -p 3001
   ```

## Production Build

To create a production build:

```bash
npm run build
```

To run the production build locally:

```bash
npm start
```

## Project Structure

```
healthform-parser/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   └── parse/        # File parsing endpoint
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── components/            # React components
│   ├── FileUpload.tsx    # File upload component
│   ├── ParseResults.tsx  # Results display
│   ├── LoadingSpinner.tsx # Loading states
│   └── ErrorDisplay.tsx  # Error handling
├── lib/                   # Utilities and helpers
│   ├── anthropic.ts      # Claude API integration
│   ├── validation.ts     # Zod schemas
│   ├── types.ts          # TypeScript types
│   └── utils.ts          # Helper functions
├── .env.local            # Your API keys (DO NOT COMMIT)
├── .env.example          # Environment template
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript config
├── tailwind.config.ts    # Tailwind config
└── next.config.mjs       # Next.js config
```

## Environment Variables

### Required

- `ANTHROPIC_API_KEY`: Your Anthropic API key for Claude

### Optional

None at this time. All configuration uses sensible defaults.

## Common Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Run production server
npm start

# Run linter
npm run lint
```

## Need Help?

1. Check error messages in the browser console (F12 > Console tab)
2. Review server logs in the terminal where `npm run dev` is running
3. Ensure your API key is valid and has available credits
4. Verify file meets requirements (format, size)

## Security Notes

- Never commit `.env.local` to version control
- Keep your API key private
- Do not share your API key in screenshots or logs
- Rotate your API key if it becomes compromised

## Next Steps

- Review the main README.md for detailed documentation
- Explore the code in the `app` and `components` directories
- Test with different medical forms
- Customize the UI styling in Tailwind classes
- Extend the parsed fields in `lib/validation.ts`
