interface ErrorDisplayProps {
  error: string;
  details?: string;
  onRetry?: () => void;
  onReset?: () => void;
}

export function ErrorDisplay({
  error,
  details,
  onRetry,
  onReset,
}: ErrorDisplayProps): JSX.Element {
  return (
    <div className="w-full">
      <div className="bg-white shadow-sm rounded-lg border border-red-200">
        <div className="px-6 py-4 bg-red-50 border-b border-red-200 rounded-t-lg">
          <div className="flex items-center">
            <svg
              className="h-5 w-5 text-red-600 mr-2"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z"
                clipRule="evenodd"
              />
            </svg>
            <h3 className="text-sm font-semibold text-red-800">Error</h3>
          </div>
        </div>

        <div className="px-6 py-6">
          <p className="text-sm font-medium text-gray-900 mb-2">{error}</p>
          {details && <p className="text-sm text-gray-600">{details}</p>}

          <div className="mt-6 flex gap-3">
            {onRetry && (
              <button
                onClick={onRetry}
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                Try Again
              </button>
            )}
            {onReset && (
              <button
                onClick={onReset}
                className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                Start Over
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
