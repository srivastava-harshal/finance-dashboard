import { AreaChart, Area, ResponsiveContainer, Tooltip } from "recharts";
import type { SparklinePoint } from "../types";

interface Props {
  data: SparklinePoint[];
  positive: boolean;
}

export function SparklineChart({ data, positive }: Props) {
  const color = positive ? "#16a34a" : "#dc2626";

  return (
    <ResponsiveContainer width="100%" height={56}>
      <AreaChart data={data} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id={`grad-${positive}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor={color} stopOpacity={0.15} />
            <stop offset="95%" stopColor={color} stopOpacity={0}    />
          </linearGradient>
        </defs>
        <Area
          type="monotone"
          dataKey="price"
          stroke={color}
          strokeWidth={1.5}
          fill={`url(#grad-${positive})`}
          dot={false}
          isAnimationActive={false}
        />
        <Tooltip
          content={({ payload }) =>
            payload?.[0] ? (
              <div style={{ background: "var(--bg)", padding: "4px 8px",
                            border: "1px solid var(--border)", borderRadius: 6,
                            fontSize: 12 }}>
                ${Number(payload[0].value).toFixed(2)}
              </div>
            ) : null
          }
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}