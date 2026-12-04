import { Shell } from "@/components/Shell";
import { PublicForecast } from "@/components/PublicForecast";
export const metadata = { title: "Weather Forecast | StormSignal" };
export default function Page() { return <Shell><section className="container-x py-20"><h1 className="text-5xl md:text-7xl">Your hyper-local forecast</h1><p className="mt-5 max-w-[600px] text-xl text-white/80">Search any place for live conditions and the week ahead. No account needed.</p><PublicForecast /></section></Shell>; }
