interface RadarChartProps {
  size?: number
  color?: string
}

export default function RadarChart({ size = 80, color = '#10b981' }: RadarChartProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {/* Pentagon base */}
      <polygon
        points="50,10 90,35 75,80 25,80 10,35"
        fill="none"
        stroke="#e5e7eb"
        strokeWidth="1"
      />
      <polygon
        points="50,25 80,42.5 70,70 30,70 20,42.5"
        fill="none"
        stroke="#e5e7eb"
        strokeWidth="1"
      />
      <polygon
        points="50,40 70,50 65,60 35,60 30,50"
        fill="none"
        stroke="#e5e7eb"
        strokeWidth="1"
      />

      {/* Data polygon - ejemplo con valores altos */}
      <polygon
        points="50,15 85,37 73,75 27,75 15,37"
        fill={color}
        fillOpacity="0.3"
        stroke={color}
        strokeWidth="2"
      />

      {/* Lines from center */}
      <line x1="50" y1="50" x2="50" y2="10" stroke="#e5e7eb" strokeWidth="1" />
      <line x1="50" y1="50" x2="90" y2="35" stroke="#e5e7eb" strokeWidth="1" />
      <line x1="50" y1="50" x2="75" y2="80" stroke="#e5e7eb" strokeWidth="1" />
      <line x1="50" y1="50" x2="25" y2="80" stroke="#e5e7eb" strokeWidth="1" />
      <line x1="50" y1="50" x2="10" y2="35" stroke="#e5e7eb" strokeWidth="1" />
    </svg>
  )
}
