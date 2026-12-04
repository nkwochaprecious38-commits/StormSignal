export type NavItem = { label: string; desc?: string; href: string };
export const NAV: { label: string; href: string; groups: { title?: string; items: NavItem[] }[]; cta?: NavItem }[] = [
  { label: "Products", href: "/products", groups: [{ items: [
    { label: "Resilience Platform", desc: "One source of weather truth, and the playbooks that act on it.", href: "/platform" },
    { label: "Weather API", desc: "Hyper-local data with 80+ layers, built for developers and agents.", href: "/weather-api" },
    { label: "Satellite Data", desc: "Exclusive observations straight from our own constellation.", href: "/satellite-data" },
    { label: "Consumer App", desc: "Cutting-edge forecasts for people on the move.", href: "/consumer-app" },
    { label: "Weather Forecast", desc: "Your personal hyper-local forecast, free to try.", href: "/forecast" },
    { label: "Widgets", desc: "Embed a trusted forecast in any site or app.", href: "/widgets" },
  ]}]},
  { label: "Solutions", href: "/solutions", groups: [
    { title: "Industries", items: [
      { label: "Aviation", href: "/solutions/aviation" },
      { label: "Rail / Transportation", href: "/solutions/logistics-transportation" },
      { label: "Pharmaceuticals / Healthcare", href: "/solutions/pharmaceuticals" },
      { label: "Insurance", href: "/solutions/insurance" },
      { label: "Energy & Utilities", href: "/solutions/energy-utilities" },
      { label: "On-Demand", href: "/solutions/on-demand" },
    ]},
    { title: "Government & Defense", items: [
      { label: "Overview", href: "/government" },
      { label: "Civilian-Federal", href: "/government/civil-federal" },
      { label: "Aerospace & Defense", href: "/government/national-security" },
      { label: "State & Local", href: "/government/state-local" },
    ]},
  ], cta: { label: "See all solutions & industry templates", href: "/solutions" } },
  { label: "Developers", href: "/developers", groups: [
    { title: "API Reference", items: [
      { label: "Weather Forecast", href: "/developers#forecast" },
      { label: "Real-Time Weather", href: "/developers#realtime" },
      { label: "Historical Weather", href: "/developers#historical" },
      { label: "Map Visualization", href: "/developers#maps" },
      { label: "Localized Severe Alerts", href: "/developers#alerts" },
      { label: "Air Quality", href: "/developers#air" },
    ]},
    { title: "Tools", items: [
      { label: "API Playground", href: "/dashboard/explorer" },
      { label: "Historical Data", href: "/weather-api/historical" },
      { label: "Weather API FAQ", href: "/faq" },
      { label: "API Status", href: "/status" },
      { label: "Developer Blog", href: "/blog" },
    ]},
  ], cta: { label: "Learn more on Weather API", href: "/weather-api" } },
  { label: "Space & Technology", href: "/space", groups: [
    { title: "Space", items: [
      { label: "Space Mission", href: "/space" },
      { label: "Pathfinder", href: "/space/pathfinder" },
      { label: "Radar Satellites", href: "/space/radar-satellites" },
      { label: "Satellite Data", href: "/satellite-data" },
    ]},
    { title: "DeepSky", items: [
      { label: "Overview", href: "/space/deepsky" },
      { label: "Microwave Sounder", href: "/space/deepsky/microwave-sounder" },
      { label: "Precipitation Radar", href: "/space/deepsky/precipitation-radar" },
      { label: "Infrared / Visible Imaging", href: "/space/deepsky/infrared-visible-imaging" },
      { label: "GNSS Radio Occultation", href: "/space/deepsky/gnss-radio-occultation" },
    ]},
    { title: "Technology", items: [
      { label: "Overview", href: "/technology" },
      { label: "FOCUS AI Model", href: "/technology/focus" },
      { label: "Data Catalog", href: "/satellite-data" },
    ]},
  ]},
  { label: "Learn", href: "/blog", groups: [
    { title: "Company", items: [
      { label: "About Us", href: "/company" },
      { label: "Careers", href: "/careers" },
      { label: "Partnerships", href: "/partnerships" },
    ]},
    { title: "Resources", items: [
      { label: "Blog", href: "/blog" },
      { label: "Customer Stories", href: "/customer-stories" },
      { label: "Newsroom", href: "/newsroom" },
      { label: "Pricing", href: "/pricing" },
      { label: "FAQ", href: "/faq" },
    ]},
  ]},
];
export const FOOTER = {
  Products: [["Resilience Platform","/platform"],["Weather API","/weather-api"],["Satellite Data","/satellite-data"],["Consumer App","/consumer-app"],["Weather Forecast","/forecast"],["Widgets","/widgets"],["Pricing","/pricing"]],
  Differentiators: [["Space Mission","/space"],["DeepSky","/space/deepsky"],["FOCUS AI Model","/technology/focus"],["Gale AI Assistant","/platform"],["Data Catalog","/satellite-data"]],
  Solutions: [["Aviation","/solutions/aviation"],["Insurance","/solutions/insurance"],["Energy & Utilities","/solutions/energy-utilities"],["Logistics","/solutions/logistics-transportation"],["Pharmaceuticals","/solutions/pharmaceuticals"],["On-Demand","/solutions/on-demand"],["Government","/government"]],
  Resources: [["Blog","/blog"],["Customer Stories","/customer-stories"],["Newsroom","/newsroom"],["Developers","/developers"],["FAQ","/faq"],["API Status","/status"]],
  Company: [["About","/company"],["Careers","/careers"],["Partnerships","/partnerships"],["Contact","/contact"],["Terms of Service","/legal/terms"],["Privacy Policy","/legal/privacy"]],
} as Record<string, string[][]>;
