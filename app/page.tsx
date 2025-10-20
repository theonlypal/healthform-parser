'use client';

import { useState, useCallback } from 'react';
import { FileUpload } from '@/components/FileUpload';
import { ParseResults } from '@/components/ParseResults';
import { LoadingState } from '@/components/LoadingSpinner';
import { ErrorDisplay } from '@/components/ErrorDisplay';
import { ParsedHealthFormData } from '@/lib/validation';

type AppState =
  | { status: 'idle' }
  | { status: 'uploading' }
  | { status: 'parsing' }
  | { status: 'success'; data: ParsedHealthFormData }
  | { status: 'error'; error: string; details?: string };

export default function Home(): JSX.Element {
  const [state, setState] = useState<AppState>({ status: 'idle' });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileSelect = useCallback((file: File) => {
    setSelectedFile(file);
  }, []);

  const handleParse = useCallback(async () => {
    if (!selectedFile) {
      setState({
        status: 'error',
        error: 'No File Selected',
        details: 'Please select a file to parse',
      });
      return;
    }

    setState({ status: 'parsing' });

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);

      const response = await fetch('/api/parse', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        setState({
          status: 'error',
          error: result.error || 'Parsing Failed',
          details: result.details || 'An unexpected error occurred',
        });
        return;
      }

      if (result.success && result.data) {
        setState({
          status: 'success',
          data: result.data,
        });
      } else {
        setState({
          status: 'error',
          error: 'Invalid Response',
          details: 'The server returned an invalid response',
        });
      }
    } catch (error) {
      setState({
        status: 'error',
        error: 'Network Error',
        details:
          error instanceof Error
            ? error.message
            : 'Failed to connect to the server. Please check your connection and try again.',
      });
    }
  }, [selectedFile]);

  const handleReset = useCallback(() => {
    setState({ status: 'idle' });
    setSelectedFile(null);
  }, []);

  const handleRetry = useCallback(() => {
    handleParse();
  }, [handleParse]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <header className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            HealthForm AI Parser
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Extract structured data from medical forms using advanced AI technology
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Powered by Claude AI for accurate healthcare document processing
          </p>
        </header>

        <main>
          {state.status === 'idle' && (
            <div className="space-y-6">
              <FileUpload onFileSelect={handleFileSelect} />
              {selectedFile && (
                <div className="flex justify-center">
                  <button
                    onClick={handleParse}
                    className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                  >
                    Parse Medical Form
                  </button>
                </div>
              )}
            </div>
          )}

          {state.status === 'parsing' && (
            <LoadingState message="Analyzing medical form with AI..." />
          )}

          {state.status === 'success' && (
            <ParseResults data={state.data} onReset={handleReset} />
          )}

          {state.status === 'error' && (
            <ErrorDisplay
              error={state.error}
              details={state.details}
              onRetry={handleRetry}
              onReset={handleReset}
            />
          )}
        </main>

        <footer className="mt-12 sm:mt-16 text-center text-sm text-gray-500">
          <p>Built for Helpcare AI - Healthcare Automation Platform</p>
          <p className="mt-2">Supports PDF and image formats (JPEG, PNG) up to 4.5MB</p>
          <p className="mt-3 text-gray-600">
            Made by <a href="https://rayanpal.tech" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 font-medium">Rayan Pal</a>
          </p>
        </footer>
      </div>
    </div>
  );
}
