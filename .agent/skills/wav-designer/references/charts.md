# WAV Charts & Data Visualization — Full Reference

## 1. Standard Recharts Configuration

Apply this config object to ALL charts in WAV products:

```javascript
// WAV standard chart style config
// Import and spread into each chart component
export const wavChartConfig = {
  // Axis styling
  axis: {
    stroke: "#525866",       // --secondary
    fontSize: 10,
    fontWeight: 700,
    tickLine: false,
    axisLine: false,
    tick: { fill: "#525866" },
  },

  // Cartesian grid (if used)
  grid: {
    stroke: "#2a2e3b",       // --border
    strokeOpacity: 0.5,
    vertical: false,         // horizontal grid lines only (cleaner)
  },

  // Tooltip
  tooltip: {
    contentStyle: {
      backgroundColor: "#1c202b",   // --card
      borderColor: "#2a2e3b",       // --border
      borderRadius: "0px",          // zero-radius policy
      boxShadow: "0 10px 30px -10px rgba(0,0,0,0.4)",
    },
    itemStyle: {
      color: "#f0f2f7",             // --foreground
      fontSize: "11px",
      fontWeight: "bold",
    },
    labelStyle: {
      color: "#8a93a8",             // --muted-foreground
      fontSize: "10px",
      fontWeight: "700",
    },
    cursor: { fill: "rgba(255,255,255,0.05)" },   // WAV hover cursor
  },

  // Legend
  legend: {
    wrapperStyle: {
      fontSize: "10px",
      fontWeight: "bold",
      color: "#525866",
    },
  },
};
```

---

## 2. Forbidden Chart Behaviors

These are strictly prohibited in WAV UIs:

```
❌ Standard Recharts white hover rectangle (default cursor fill)
   → Replace with: fill="rgba(255,255,255,0.05)"

❌ Rounded chart bars or tooltip containers (border-radius > 0)
   → All chart geometry uses radius: 0

❌ Bright white or light-grey tooltip backgrounds
   → Tooltip must use: backgroundColor: "#1c202b" (--card)

❌ High-opacity grid lines that compete with data
   → Grid strokeOpacity max: 0.5

❌ Stacked donut slices for more than 5 data categories
   → Use horizontal BarChart instead
```

---

## 3. Bar Chart — Horizontal (Distribution / Breakdown)

Use for: website status breakdown, category distribution, geographic spread.

```tsx
import { BarChart, Bar, XAxis, YAxis, Tooltip, Cell, ResponsiveContainer } from "recharts";

<ResponsiveContainer width="100%" height={260}>
  <BarChart
    data={data}
    layout="vertical"
    margin={{ left: 10, right: 30, top: 10, bottom: 10 }}
  >
    <XAxis
      type="number"
      stroke="#525866"
      fontSize={10}
      tickLine={false}
      axisLine={false}
    />
    <YAxis
      type="category"
      dataKey="name"
      stroke="#525866"
      fontSize={10}
      width={160}
      tickLine={false}
      axisLine={false}
    />
    <Tooltip
      contentStyle={{
        backgroundColor: "#1c202b",
        borderColor: "#2a2e3b",
        borderRadius: "0px",
        boxShadow: "0 10px 30px -10px rgba(0,0,0,0.4)",
      }}
      itemStyle={{ color: "#f0f2f7", fontSize: "11px", fontWeight: "bold" }}
      cursor={{ fill: "rgba(255,255,255,0.05)" }}
    />
    <Bar dataKey="value" radius={[0, 0, 0, 0]} barSize={12}>
      {data.map((entry, index) => (
        <Cell key={index} fill={WAV_CHART_COLORS[index % WAV_CHART_COLORS.length]} />
      ))}
    </Bar>
  </BarChart>
</ResponsiveContainer>
```

---

## 4. Vertical Bar Chart (Category Comparison)

Use for: city/locality counts, industry segment comparison.

```tsx
<ResponsiveContainer width="100%" height={200}>
  <BarChart data={data} margin={{ top: 15, bottom: 25, left: 10, right: 15 }}>
    <XAxis
      dataKey="name"
      stroke="#525866"
      fontSize={9}
      tickLine={false}
      axisLine={false}
    />
    <YAxis stroke="#525866" fontSize={9} tickLine={false} axisLine={false} width={30} />
    <Tooltip
      contentStyle={{
        backgroundColor: "#1c202b",
        borderColor: "#2a2e3b",
        borderRadius: "0px",
      }}
      itemStyle={{ color: "#f0f2f7", fontSize: "11px", fontWeight: "bold" }}
      cursor={{ fill: "rgba(255,255,255,0.05)" }}
    />
    <Bar dataKey="count" fill="#46A977" radius={[2, 2, 0, 0]} barSize={18} />
  </BarChart>
</ResponsiveContainer>
```

Note: bars may use a very small top radius (2px) only — this is an exception to the global zero-radius policy, justified by chart legibility.

---

## 5. Donut Pie Chart (Parts of Whole, ≤5 Categories)

Use for: priority tiers (High/Medium/Low), status breakdowns with few categories.

```tsx
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

<ResponsiveContainer width="100%" height={260}>
  <PieChart>
    <Pie
      data={data}
      innerRadius={55}    // donut hole
      outerRadius={78}
      paddingAngle={3}
      dataKey="value"
    >
      {data.map((entry, index) => (
        <Cell key={index} fill={PRIORITY_COLORS[entry.name] || WAV_CHART_COLORS[index]} />
      ))}
    </Pie>
    <Tooltip
      contentStyle={{
        backgroundColor: "#1c202b",
        borderColor: "#2a2e3b",
        borderRadius: "0px",
      }}
      itemStyle={{ color: "#f0f2f7", fontSize: "11px", fontWeight: "bold" }}
    />
    <Legend
      verticalAlign="bottom"
      height={36}
      iconType="circle"
      wrapperStyle={{ fontSize: "10px", fontWeight: "bold", color: "#64748b" }}
    />
  </PieChart>
</ResponsiveContainer>
```

---

## 6. Sparkline SVG Spec (KPI Cards)

Sparklines appear on KPI stat cards. They are not full chart components — they are inline SVGs.

**Spec:**
- Height: 30px fixed, full card width
- viewBox: `"0 0 100 30"`, `preserveAspectRatio="none"`
- Stroke: 2.5px, accent color, `strokeLinecap="round"`, `strokeLinejoin="round"`
- Fill: linear gradient — accent @ 18% opacity → accent @ 0% (bottom)
- No axes, no grid, no labels, no tooltip

```tsx
// Blue sparkline template (Total Leads card)
<svg viewBox="0 0 100 30" className="h-8 w-full text-blue-600" preserveAspectRatio="none">
  <defs>
    <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#003BDE" stopOpacity="0.18" />
      <stop offset="100%" stopColor="#003BDE" stopOpacity="0" />
    </linearGradient>
  </defs>
  {/* Line */}
  <path
    d="M 2 22 C 20 8, 40 25, 60 12 C 75 2, 88 18, 98 10"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
  />
  {/* Area fill */}
  <path
    d="M 2 22 C 20 8, 40 25, 60 12 C 75 2, 88 18, 98 10 L 98 30 L 2 30 Z"
    fill="url(#blueGrad)"
    stroke="none"
  />
</svg>
```

Gradient ID must be **unique per card** — duplicate IDs cause wrong colors on the page.
Use IDs like: `blueGrad`, `orangeGrad`, `tealGrad`, `limeGrad`.

---

## 7. Data Visualization Color Sequence

Always use this order for multi-series charts. Never use two adjacent colors from the same hue family.

```javascript
export const WAV_CHART_COLORS = [
  "#003BDE",  // 1. Deep Blue       — primary series
  "#E07A5F",  // 2. Warm Terracotta — secondary series
  "#94C21F",  // 3. Lime Green      — tertiary / positive
  "#46A977",  // 4. Emerald         — quaternary / stable
  "#eab308",  // 5. Golden Yellow   — warning / pending
  "#06b6d4",  // 6. Cyan            — informational
  "#14b8a6",  // 7. Teal            — additional
  "#64748b",  // 8. Slate           — neutral / inactive
];

export const PRIORITY_COLORS = {
  High:   "#E07A5F",  // warm terracotta
  Medium: "#f59e0b",  // amber
  Low:    "#003BDE",  // deep blue
};
```

---

## 8. Chart Type Selection Guide

| Data Scenario | Use | Avoid |
|:---|:---|:---|
| Many categories, compare counts | Horizontal `BarChart` (layout="vertical") | Pie chart with 6+ slices |
| ≤5 parts of a whole | `PieChart` with `innerRadius` (donut) | Exploded pie, 3D pie |
| Trend over time | `LineChart` + area fill gradient | Bar chart for time series |
| Category counts, few items | Vertical `BarChart` | Radar/spider chart |
| Single KPI metric | Sparkline SVG + stat number | Full chart component |
| Correlation / distribution | `ScatterChart` | Heatmap |
