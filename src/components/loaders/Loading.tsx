import Spinner from "../ui/atoms/Spinner";

export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-white/50">
      <Spinner />
    </div>
  );
}
