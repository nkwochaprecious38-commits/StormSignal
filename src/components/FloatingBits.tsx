"use client";
import Link from "next/link";
import { useState } from "react";
import { X } from "lucide-react";
export function FloatingBits() {
  const [promo, setPromo] = useState(true);
  return (
    <>
      {promo && (
        <aside className="fixed bottom-16 right-4 z-40 hidden w-[330px] rounded-2xl bg-gradient-to-b from-[#3a3a4a] to-[#14141c] p-5 text-center shadow-2xl ring-1 ring-white/10 md:block">
          <button aria-label="Close" onClick={() => setPromo(false)} className="absolute right-3 top-3 text-white/70"><X size={16} /></button>
          <p className="font-display text-3xl font-bold uppercase leading-none">Ask Gale</p>
          <p className="mt-3 text-[15px] font-semibold">Want to know before the weather does? Ask our AI assistant about any location.</p>
          <Link href="/dashboard/assistant" className="mt-4 inline-block rounded-md bg-[#0100ff] px-5 py-2.5 text-sm font-bold">Chat with Gale</Link>
        </aside>
      )}
      <div className="fixed inset-x-0 bottom-0 z-30 flex h-[53px] items-center justify-center gap-5 border-t border-white/15 bg-black text-sm font-semibold">
        <span>Ask about StormSignal:</span>
        {["◎", "✺", "✦", "↻", "✧"].map((g) => <span key={g} className="text-lg text-white/80" aria-hidden>{g}</span>)}
      </div>
    </>
  );
}
