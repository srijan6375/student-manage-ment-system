import React from 'react';

/**
 * Shared dual-polyline SVG chart comparing student score % vs class average %
 */
export default function StudentChart({ data = [], height = 185 }) {
  if (!data || data.length === 0) {
    return (
      <div className="rounded-xl bg-[var(--slate-50)] px-4 py-10 text-center text-xs text-[var(--slate-400)]">
        No published assessment scores yet to plot trend.
      </div>
    );
  }

  const W = 680;
  const H = height;
  const L = 38;
  const R = 16;
  const T = 12;
  const B = 28;

  const getX = (i) => {
    if (data.length === 1) return (W - L - R) / 2 + L;
    return L + (i * (W - L - R)) / (data.length - 1);
  };

  const getY = (val) => {
    const clamped = Math.max(40, Math.min(100, Number(val) || 0));
    return T + ((100 - clamped) / 60) * (H - T - B);
  };

  const studentPts = data.map((d, i) => `${getX(i)},${getY(d.studentPercentage)}`).join(' ');
  const classPts = data.map((d, i) => `${getX(i)},${getY(d.classAveragePercentage)}`).join(' ');

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="Performance over time">
      {[100, 80, 60, 40].map((v) => (
        <g key={v}>
          <line x1={L} x2={W - R} y1={getY(v)} y2={getY(v)} className="stroke-[var(--border-light)]" strokeWidth="1" />
          <text x={0} y={getY(v) + 4} className="fill-[var(--slate-400)] text-[10px]">
            {v}%
          </text>
        </g>
      ))}

      {data.map((d, i) => {
        const label = d.date
          ? new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: '2-digit' })
          : d.weekLabel || d.assessmentName || `#${i + 1}`;
        return (
          <text
            key={i}
            x={getX(i)}
            y={H - 5}
            textAnchor="middle"
            className="fill-[var(--slate-400)] text-[10px]"
          >
            {label}
          </text>
        );
      })}

      {data.length > 1 && (
        <>
          <polyline
            points={classPts}
            fill="none"
            stroke="#10b981"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <polyline
            points={studentPts}
            fill="none"
            stroke="var(--primary-600)"
            strokeWidth="2.8"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </>
      )}

      {data.map((d, i) => (
        <g key={`pt-${i}`}>
          <circle
            cx={getX(i)}
            cy={getY(d.classAveragePercentage)}
            r="3"
            fill="#10b981"
          />
          <circle
            cx={getX(i)}
            cy={getY(d.studentPercentage)}
            r="4"
            fill="var(--primary-600)"
            stroke="var(--bg-surface)"
            strokeWidth="1.5"
          >
            <title>{`${d.weekLabel || d.assessmentName}: ${d.studentPercentage}% (Class avg ${d.classAveragePercentage}%)`}</title>
          </circle>
        </g>
      ))}
    </svg>
  );
}
