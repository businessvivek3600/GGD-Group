import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#141517] text-white blueprint-grid-dark flex items-center justify-center px-5">
      <div className="max-w-lg w-full text-center space-y-6 border border-white/10 bg-[#191C21]/90 p-10 sm:p-14">
        <div className="w-12 h-12 mx-auto bg-[#C59D3F] text-[#141517] flex items-center justify-center">
          <Compass className="w-6 h-6" strokeWidth={1.6} />
        </div>
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#C59D3F]">
          Error 404 · Page Not Found
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium">
          Off the Blueprint
        </h1>
        <p className="text-sm text-white/65 leading-relaxed">
          The page you are looking for does not exist or has been relocated.
          Return to GGD GROUP PTY LTD to explore our services and portfolio.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#C59D3F] hover:bg-white text-[#141517] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Return Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border border-white/25 hover:border-[#C59D3F] text-white hover:text-[#C59D3F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
