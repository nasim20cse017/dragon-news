export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">

      {/* Spinner */}
      <span className="loading loading-spinner loading-lg text-black"></span>

      {/* Text */}
      <p className="mt-4 text-gray-600 text-lg font-medium">
        Loading latest news...
      </p>

      {/* Optional skeleton cards */}
      <div className="mt-10 w-full max-w-2xl space-y-4 px-6">
        <div className="skeleton h-6 w-full"></div>
        <div className="skeleton h-6 w-5/6"></div>
        <div className="skeleton h-6 w-4/6"></div>
      </div>

    </div>
  );
} 