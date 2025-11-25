import { Link } from "react-router";
import Button from "../ui/atoms/Button";

interface ErrorFallbackProps {
  error: Error | null;
  onReset?: () => void;
}

export default function ErrorFallback({
  error,
  onReset,
}: ErrorFallbackProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-6 text-center">
        <div className="mb-4">
          <div className="text-6xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Something went wrong
          </h1>
          <p className="text-gray-600 mb-4">
            We're sorry, but something unexpected happened. Please try again.
          </p>
        </div>
        
        {error && (
          <details className="mb-4 text-left">
            <summary className="cursor-pointer text-sm text-gray-500 mb-2">
              Error details
            </summary>
            <div className="bg-red-50 border border-red-200 rounded p-3 text-sm text-red-800 font-mono overflow-auto">
              {error.message || "Unknown error occurred"}
            </div>
          </details>
        )}

        <div className="flex gap-3 justify-center">
          {onReset && (
            <Button onClick={onReset} className="px-6">
              Try again
            </Button>
          )}
          <Link to="/">
            <Button className="px-6 bg-gray-200 text-gray-800 hover:bg-gray-300">
              Go home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

