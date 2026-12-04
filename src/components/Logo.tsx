import Link from "next/link";
export function Logo({ dark = false, size = 36 }: { dark?: boolean; size?: number }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="StormSignal home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-mark.png" alt="" width={size} height={size} className="rounded-lg" style={{ height: size, width: size, objectFit: "cover" }} />
      <span className={`text-[22px] font-bold tracking-tight ${dark ? "text-white" : "text-[#17152e]"}`}>Storm<span className="text-[#1aa7ff]">Signal</span></span>
    </Link>
  );
}
