import { useEffect, useState } from "react";
import { kathmanduMoon } from "./moon-phase";

export default function Moon() {
  const [phase, setPhase] = useState<ReturnType<typeof kathmanduMoon> | null>(null);

  useEffect(() => {
    let timer: number;
    function refresh() {
      window.clearTimeout(timer);
      const today = kathmanduMoon(Date.now());
      setPhase(today);
      timer = window.setTimeout(refresh, Math.max(1, today.nextMidnight - Date.now()));
    }

    refresh();
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  if (!phase) return null;

  // One semicircle for the limb, one elliptical arc for the light/shadow boundary.
  const radius = Math.abs(50 - 100 * phase.illumination);
  const sweep = phase.illumination > 0.5 ? 1 : 0;
  return (
    <svg className="moon" viewBox="0 0 100 100" style={{
      boxShadow: `0 0 12px rgb(224 239 255 / ${phase.illumination * 0.55}), 0 0 44px rgb(172 205 255 / ${phase.illumination * 0.78})`,
    }}>
      <defs>
        <radialGradient id="moon-light" cx="40%" cy="35%" r="65%">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#e1edff" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="50" fill="#283865" />
      <path
        transform={phase.waxing ? undefined : "translate(100 0) scale(-1 1)"}
        d={`M50 0 A50 50 0 0 1 50 100 A${radius} 50 0 0 ${sweep} 50 0Z`}
        fill="url(#moon-light)"
      />
      <g fill="#526897" opacity=".13">
        <circle cx="23" cy="35" r="13" />
        <circle cx="40" cy="28" r="9" />
        <circle cx="32" cy="48" r="8" />
        <circle cx="62" cy="34" r="12" />
        <circle cx="75" cy="47" r="8" />
        <circle cx="81" cy="30" r="4" />
        <circle cx="52" cy="80" r="5" />
      </g>
    </svg>
  );
}
