// Open-Meteo: free, keyless. Used server-side for real forecast data.
export const METRICS = { temperature: "temperature_2m", wind_speed: "wind_speed_10m", precipitation: "precipitation", uv_index: "uv_index" } as const;
export type Metric = keyof typeof METRICS;
export const UNITS: Record<Metric, string> = { temperature: "°C", wind_speed: "km/h", precipitation: "mm", uv_index: "" };
export async function geocode(q: string) {
  const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=5&language=en&format=json`, { cache: "no-store" });
  if (!r.ok) throw new Error("Geocoding service unavailable");
  const j = await r.json();
  return (j.results ?? []).map((x: any) => ({ name: [x.name, x.admin1, x.country].filter(Boolean).join(", "), lat: x.latitude, lon: x.longitude }));
}
export async function forecast(lat: number, lon: number) {
  const u = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,wind_speed_10m,wind_gusts_10m,uv_index,weather_code&hourly=temperature_2m,precipitation_probability,precipitation,wind_speed_10m,uv_index&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max&forecast_days=7&timezone=auto`;
  const r = await fetch(u, { cache: "no-store" });
  if (!r.ok) throw new Error("Weather service unavailable");
  return r.json();
}
export function codeLabel(c: number) {
  if (c === 0) return "Clear"; if (c <= 3) return "Partly cloudy"; if (c <= 48) return "Fog"; if (c <= 57) return "Drizzle";
  if (c <= 67) return "Rain"; if (c <= 77) return "Snow"; if (c <= 82) return "Showers"; if (c <= 86) return "Snow showers"; return "Thunderstorm";
}
export function evaluateRule(f: any, metric: Metric, op: ">" | "<", threshold: number) {
  const key = METRICS[metric]; const series: number[] = f.hourly?.[key]?.slice(0, 48) ?? []; const times: string[] = f.hourly?.time?.slice(0, 48) ?? [];
  const idx = series.findIndex((v) => (op === ">" ? v > threshold : v < threshold));
  return { triggered: idx >= 0, at: idx >= 0 ? times[idx] : null, value: idx >= 0 ? series[idx] : null, peak: op === ">" ? Math.max(...series) : Math.min(...series) };
}
