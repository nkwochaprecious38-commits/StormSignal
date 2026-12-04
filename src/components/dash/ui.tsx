export function Title({ t, s }: { t: string; s?: string }) { return <div className="mb-8"><h1 className="text-4xl md:text-5xl">{t}</h1>{s && <p className="mt-2 text-white/60">{s}</p>}</div>; }
export function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) { return <div className={`card-dark p-6 ${className}`}>{children}</div>; }
export const dfield = "w-full rounded-lg border border-white/20 bg-[#111118] px-3 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-2 focus:outline-[#0100ff]";
