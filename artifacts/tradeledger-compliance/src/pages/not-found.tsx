import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#F2EDE8] pt-16">
      <div className="text-center max-w-md mx-auto px-6">
        <div className="text-8xl font-display font-bold text-[#001232] mb-4">404</div>
        <h1 className="text-2xl font-semibold text-[#1A1A1A] mb-3">Page not found</h1>
        <p className="text-[#1A1A1A]/60 mb-8">
          The page you're looking for doesn't exist or may have moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-[#CDAB30] text-[#001232] font-semibold px-8 py-4 rounded-xl hover:bg-[#B8961F] transition-colors"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
