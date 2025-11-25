import { Link } from "react-router";
import Button from "../ui/atoms/Button";

interface ErrorProps {
  message?: string;
  title?: string;
  onRetry?: () => void;
}

export default function Error({
  message = "Something went wrong. Please try again.",
  title = "Error",
  onRetry,
}: ErrorProps) {
  return (
    <div className="container mx-auto py-4 px-3 min-h-screen flex flex-col gap-3">
      <div className="flex-1 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-6 text-center">
          <div className="mb-4">
            <div className="text-6xl mb-4">⚠️</div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">{title}</h1>
            <p className="text-gray-600">{message}</p>
          </div>

          <div className="flex gap-3 justify-center">
            {onRetry && (
              <Button onClick={onRetry} className="px-6">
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
    </div>
  );
}
