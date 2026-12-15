import "./StreamingBadge.css";

const PROVIDER_COLORS = {
  netflix: "#e50914",
  "disney plus": "#113ccf",
  "disney+": "#113ccf",
  "now tv": "#d4006a",
  "now tv cinema": "#d4006a",
  "prime video": "#00a8e1",
  "sky go": "#0072c9",
  "hbo max": "#6c2eb9",
  "apple tv plus": "#2b2b2b",
  "apple tv+": "#2b2b2b"
};

function colorFor(platform) {
  return PROVIDER_COLORS[platform?.toLowerCase()] ?? "#6b6460";
}

export function StreamingBadge({ platform, size = "sm" }) {
  return (
    <span
      className={`streaming-badge streaming-badge-${size}`}
      style={{ backgroundColor: colorFor(platform) }}
      title={platform}
    >
      {platform?.charAt(0).toUpperCase()}
    </span>
  );
}
