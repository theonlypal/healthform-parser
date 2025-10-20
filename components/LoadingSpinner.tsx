export function LoadingSpinner(): JSX.Element {
  return (
    <div className="flex items-center justify-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  );
}

interface LoadingStateProps {
  message?: string;
}

export function LoadingState({ message = 'Processing...' }: LoadingStateProps): JSX.Element {
  return (
    <div className="w-full">
      <div className="bg-white shadow-sm rounded-lg border border-gray-200 p-12">
        <div className="flex flex-col items-center justify-center space-y-4">
          <LoadingSpinner />
          <p className="text-sm text-gray-600 font-medium">{message}</p>
          <p className="text-xs text-gray-500">This may take a few moments...</p>
        </div>
      </div>
    </div>
  );
}
