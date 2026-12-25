// A fixed location in Kathmandu, independent of the visitor’s location.
const url = "https://api.open-meteo.com/v1/forecast?latitude=27.7172&longitude=85.324" +
  "&current=weather_code,cloud_cover,precipitation&timezone=Asia%2FKathmandu";

// WMO codes can report showers or drizzle even between measurable precipitation samples.
export function skyConditions(current: { weather_code: number; cloud_cover: number; precipitation: number }) {
  const { weather_code: code, cloud_cover, precipitation } = current;
  if (![code, cloud_cover, precipitation].every(Number.isFinite) ||
      cloud_cover < 0 || cloud_cover > 100 || precipitation < 0) {
    throw new Error("Invalid Kathmandu weather");
  }

  const fog = code === 45 || code === 48;
  const wet = (code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95;
  const rain = wet || precipitation > 0
    ? Math.min(1, Math.max(code >= 95 ? 0.8 : 0.28, Math.sqrt(precipitation)))
    : 0;
  const cover = Math.max(cloud_cover / 100, fog || code === 3 ? 0.9 : 0, rain > 0 ? 0.72 : 0);
  return { cover, rain, fog };
}

// Keep the last good sky (or the CSS defaults) if the forecast can't be reached.
export function watchWeather(sky: HTMLElement) {
  let request: AbortController | undefined;
  let timer: number;
  let due = 0;

  async function refresh() {
    if (document.hidden || Date.now() < due) return;
    due = Infinity;
    request = new AbortController();
    const timeout = window.setTimeout(() => request?.abort(), 8000);
    let minutes = 5;
    try {
      const response = await fetch(url, {
        signal: request.signal, credentials: "omit", referrerPolicy: "no-referrer",
      });
      if (!response.ok) return;
      const { current } = await response.json();
      const { cover, rain, fog } = skyConditions(current);
      sky.style.setProperty("--cover", String(cover));
      sky.style.setProperty("--rain", String(rain));
      sky.toggleAttribute("data-rain", rain > 0);
      sky.toggleAttribute("data-fog", fog);
      minutes = 15;
    } catch {
      // The sky also works offline.
    } finally {
      window.clearTimeout(timeout);
      if (request) {
        due = Date.now() + minutes * 60_000;
        window.clearTimeout(timer);
        timer = window.setTimeout(refresh, minutes * 60_000);
      }
    }
  }

  refresh();
  document.addEventListener("visibilitychange", refresh);
  return () => {
    request?.abort();
    request = undefined;
    window.clearTimeout(timer);
    document.removeEventListener("visibilitychange", refresh);
  };
}
