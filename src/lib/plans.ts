export type PlanId = "free" | "starter" | "pro" | "business";
export const PLANS: { id: PlanId; name: string; price: number; credits: number; locations: number; blurb: string; features: string[]; url?: string }[] = [
  { id: "free", name: "Free", price: 0, credits: 25, locations: 3, blurb: "Explore the platform and API.", features: ["25 credits / month", "3 saved locations", "Live forecast & explorer", "Community support"] },
  { id: "starter", name: "Starter", price: 47, credits: 500, locations: 15, blurb: "For small teams getting started.", features: ["500 credits / month", "15 saved locations", "Alert rules", "Gale AI assistant", "Email support"], url: process.env.NEXT_PUBLIC_SELAR_STARTER_URL },
  { id: "pro", name: "Pro", price: 57, credits: 2500, locations: 75, blurb: "For growing operations.", features: ["2,500 credits / month", "75 saved locations", "Priority alert evaluation", "Gale AI assistant", "Priority support"], url: process.env.NEXT_PUBLIC_SELAR_PRO_URL },
  { id: "business", name: "Business", price: 97, credits: 10000, locations: 500, blurb: "For organisations at scale.", features: ["10,000 credits / month", "500 saved locations", "Everything in Pro", "Dedicated onboarding", "SLA-backed support"], url: process.env.NEXT_PUBLIC_SELAR_BUSINESS_URL },
];
export const planById = (id: string) => PLANS.find((p) => p.id === id) ?? PLANS[0];
