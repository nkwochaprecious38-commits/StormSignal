import { Shell } from "@/components/Shell";
import { ContactForm } from "@/components/ContactForm";
export const metadata = { title: "Contact | StormSignal" };
export default function Contact() {
  return <Shell><section className="container-x grid gap-14 py-24 lg:grid-cols-2"><div><h1 className="text-5xl md:text-7xl">Talk to our team</h1><p className="mt-6 max-w-[460px] text-xl text-white/80">Tell us about your operations and we will show you how StormSignal fits. We reply within one business day.</p></div><ContactForm /></section></Shell>;
}
