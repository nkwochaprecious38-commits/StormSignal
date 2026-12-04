import type { Agent, Story } from "@/components/home/Interactive";
export const AGENTS: Agent[] = [
  { key: "shield", name: "Shield Agent", industry: "Insurance", href: "/solutions/insurance",
    blurb: "The Shield Suite helps property, auto, specialty and reinsurance teams anticipate peril-driven losses, reach policyholders early, validate claims faster and run catastrophe response with clearer, location-level intelligence.",
    missions: [
      { title: "Peril-Driven Loss Prevention", body: "Forecast hail, wind, freeze and flood at the individual property, then trigger pre-event actions that cut claim severity and protect customers.", stat: "Hail 0.75 in/hr · probability > 70%" },
      { title: "Claims Acceleration & Verification", body: "Match each claim to observed conditions at the exact address and date, so adjusters confirm or challenge a loss in minutes.", stat: "Observed gust 61 mph at 14:20 local" },
      { title: "CAT Response & Portfolio Impact Forecasting", body: "See which policies sit inside an approaching storm footprint and size likely exposure while there is still time to stage resources.", stat: "4,310 insured sites in 48h cone" } ] },
  { key: "gridline", name: "Gridline Agent", industry: "Energy", href: "/solutions/energy-utilities",
    blurb: "Gridline predicts outages before they happen, positions crews where they will be needed and protects assets, so utilities restore faster and keep load forecasts honest.",
    missions: [
      { title: "Outage Prediction & Crew Staging", body: "Probabilistic wind and ice forecasts by feeder tell you where lines will fail and how many crews to pre-position.", stat: "Outage risk 68% · Feeder 14-C" },
      { title: "Asset Protection", body: "Automated playbooks lower risk to substations and renewable assets ahead of severe lightning and hail.", stat: "Lightning within 10 km in 25 min" },
      { title: "Load Forecasting", body: "Temperature and cloud-cover aware demand curves, refreshed every 15 minutes.", stat: "Peak demand +9% vs baseline" } ] },
  { key: "groundcontrol", name: "GroundControl Agent", industry: "Aviation", href: "/solutions/aviation",
    blurb: "GroundControl keeps ramps safe and flights moving with runway, turnaround and de-icing intelligence tuned to each airport.",
    missions: [
      { title: "Ramp & Runway Risk Optimization", body: "Lightning, wind shear and surface conditions turned into clear go and hold decisions for ground crews.", stat: "Lightning 8 mi · hold ramp ops" },
      { title: "Turnaround Safety", body: "Per-gate alerts for gusts, heat and storms so teams act before conditions cross a threshold.", stat: "Gate B12 gusts 38 kt" },
      { title: "De-Icing Readiness", body: "Freezing precipitation timing so de-icing crews and fluid are ready exactly when needed.", stat: "Freezing rain onset 05:40" } ] },
  { key: "fleetiq", name: "FleetIQ Agent", industry: "Trucking & Logistics", href: "/solutions/logistics-transportation",
    blurb: "FleetIQ reroutes ahead of disruption, protects drivers and keeps hubs running smoothly.",
    missions: [
      { title: "Proactive Routing", body: "Per-route hazard scoring that recommends detours before delays compound.", stat: "I-80 corridor: ice risk 74%" },
      { title: "Driver Safety", body: "Real-time in-cab alerts for crosswinds, flash flood and low visibility.", stat: "Crosswind 45 mph in 30 min" },
      { title: "Hub Operations", body: "Dock scheduling that adapts to storm arrival and heat load.", stat: "Hub 7 inbound delay risk high" } ] },
  { key: "trackline", name: "Trackline Agent", industry: "Rail", href: "/solutions/logistics-transportation",
    blurb: "Trackline stabilises yard flow and network throughput by anticipating the conditions that slow or stop trains.",
    missions: [
      { title: "Yard Flow Stability", body: "Forecast-based pacing of yard activity around precipitation and wind.", stat: "Yard 3 wind 31 mph" },
      { title: "Rail Safety", body: "Heat-kink and flood-washout risk along every mile of track.", stat: "Track temp 58 °C · slow order" },
      { title: "Throughput Protection", body: "Network-level view of where weather will bite next.", stat: "Corridor delay risk +22%" } ] },
  { key: "sync", name: "Sync Agent", industry: "On-Demand", href: "/solutions/on-demand",
    blurb: "Sync balances supply and demand when weather changes how people order and how couriers move.",
    missions: [
      { title: "Demand & Supply Stability", body: "Anticipate rain-driven order spikes and pre-incentivise couriers.", stat: "Order volume +34% at 18:00" },
      { title: "Courier Safety", body: "Targeted warnings for ice, heat and lightning on courier routes.", stat: "Ice risk zone 3 high" },
      { title: "Routing Efficiency", body: "ETAs that account for weather so promises match reality.", stat: "ETA error −18%" } ] },
];
export const STORIES: Story[] = [
  { org: "Airline operations", title: "Read the scenario", who: "Sample scenario · Ground operations", quote: "One global weather standard replaces a patchwork of station feeds, so every hub makes the same call on the same data.", href: "/solutions/aviation", hue: "linear-gradient(160deg,#0a3a8a,#1aa7ff 70%,#f5b942)" },
  { org: "Grocery delivery", title: "Read the scenario", who: "Sample scenario · Dispatch", quote: "Hourly, city-by-city conditions help dispatchers see operational limits long before riders do.", href: "/solutions/on-demand", hue: "linear-gradient(160deg,#4b1d6b,#8b3fd0 60%,#ff8da1)" },
  { org: "Ride & delivery marketplace", title: "Read the scenario", who: "Sample scenario · Maps team", quote: "Weather-aware ETAs drawn from live conditions give customers promises that hold up in the rain.", href: "/solutions/on-demand", hue: "linear-gradient(160deg,#103a2a,#2fb27a 60%,#c8f06a)" },
  { org: "Motorsport", title: "Read the scenario", who: "Sample scenario · Race strategy", quote: "Minute-level radar nowcasts feed pit-wall decisions about tyres and timing.", href: "/customer-stories", hue: "linear-gradient(160deg,#5a1010,#e0452b 60%,#ffd166)" },
  { org: "Agriculture co-op", title: "Read the scenario", who: "Sample scenario · Supply chain", quote: "Field-level frost and storm risk lets the co-op move harvest and freight ahead of disruption.", href: "/customer-stories", hue: "linear-gradient(160deg,#2c3a10,#8aa02a 60%,#f1e08a)" },
];
export const API_TABS = [
  { label: "Real Time", desc: "Current conditions for any coordinate, from temperature and wind to UV and visibility, in a single fast request.",
    code: `GET /v1/realtime?location=42.35,-71.05\n\n{\n  "location": { "lat": 42.35, "lon": -71.05 },\n  "data": {\n    "temperature": 14.2,\n    "windSpeed": 5.8,\n    "precipitationProbability": 20,\n    "uvIndex": 3\n  }\n}` },
  { label: "Weather Forecast", desc: "Minute-by-minute, hourly and daily forecasts up to two weeks out, with probabilistic ranges so you can plan for the worst case.",
    code: `GET /v1/forecast?location=london&timesteps=1h\n\n{\n  "timelines": { "hourly": [\n    { "time": "2026-12-04T15:00Z",\n      "values": { "temperature": 8.1, "rainIntensity": 0.4 } }\n  ]}\n}` },
  { label: "Historical Weather", desc: "Decades of reanalysis plus recent observations for claims validation, model training and site analysis.",
    code: `GET /v1/historical?location=34.05,-118.24&from=2025-01-01&to=2025-01-31\n\n{\n  "timelines": { "daily": [\n    { "time": "2025-01-08",\n      "values": { "windGustMax": 33.9 } }\n  ]}\n}` },
];
export const NEWS = [
  { title: "StormSignal expands funding to accelerate its DeepSky constellation", tag: "Company", date: "Nov 2026", href: "/newsroom" },
  { title: "Introducing DeepSky: an AI-native, space-based weather-sensing network", tag: "Space", date: "Oct 2026", href: "/space/deepsky" },
  { title: "Satellite observations enter a public-sector weather data pilot", tag: "Partnerships", date: "Sep 2026", href: "/newsroom" },
  { title: "FOCUS severe weather model delivers kilometre-scale hail and lightning forecasts", tag: "Technology", date: "Aug 2026", href: "/technology/focus" },
];
