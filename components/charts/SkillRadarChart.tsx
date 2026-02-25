"use client";

import { Radar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

export function SkillRadarChart({ skills }: { skills: string[] }) {
  const labels = skills.length ? skills : ["Problem Solving", "DSA", "Web", "ML"];
  const data = {
    labels,
    datasets: [
      {
        label: "Skill Focus",
        data: labels.map((_, i) => 40 + ((i * 15) % 60)),
        backgroundColor: "rgba(99,102,241,0.3)",
        borderColor: "rgba(129,140,248,1)",
        borderWidth: 2,
        pointBackgroundColor: "#4f46e5"
      }
    ]
  };

  const options = {
    scales: {
      r: {
        angleLines: { color: "rgba(148,163,184,0.4)" },
        grid: { color: "rgba(30,64,175,0.5)" },
        ticks: { display: false },
        suggestedMin: 0,
        suggestedMax: 100
      }
    },
    plugins: {
      legend: { labels: { color: "#e5e7eb" } }
    }
  };

  return (
    <div className="rounded-2xl border border-slate-700/70 bg-slate-900/60 p-3">
      <Radar data={data} options={options as any} />
    </div>
  );
}

