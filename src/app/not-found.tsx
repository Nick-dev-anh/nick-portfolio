import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#05070A] text-white flex flex-col items-center justify-center p-6 text-center select-none">
      <div className="w-16 h-16 rounded-2xl bg-[#0E131F] border border-white/10 flex items-center justify-center text-[#39FF14] mb-6 shadow-[0_0_30px_rgba(57,255,20,0.15)]">
        <Terminal className="w-8 h-8" />
      </div>
      <span className="text-xs uppercase tracking-[0.25em] text-[#39FF14] font-mono mb-2">
        HTTP 404 • ROUTE_TERMINATED
      </span>
      <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4">
        Sector Not Found
      </h1>
      <p className="max-w-md text-sm text-neutral-400 mb-8 font-mono leading-relaxed">
        The telemetry vector or coordinate node you are attempting to query does not exist in Nick&apos;s active deployment matrix.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#39FF14] text-[#05070A] font-bold text-xs uppercase tracking-wider hover:bg-[#32e012] transition-colors shadow-[0_0_20px_rgba(57,255,20,0.3)]"
      >
        <ArrowLeft className="w-4 h-4" />
        Return to Command Center
      </Link>
    </div>
  );
}
