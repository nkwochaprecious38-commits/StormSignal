import { Header } from "./Header"; import { Footer } from "./Footer"; import { FloatingBits } from "./FloatingBits";
export function Shell({ children }: { children: React.ReactNode }) {
  return <><Header /><main>{children}</main><Footer /><FloatingBits /></>;
}
