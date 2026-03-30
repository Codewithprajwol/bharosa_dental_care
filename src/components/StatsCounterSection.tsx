"use client";

import CountUp from "react-countup";

type StatItem = {
  end: number;
  label: string;
  suffix?: string;
  decimals?: number;
  separator?: string;
};

const stats: StatItem[] = [
  { end: 5000, label: "Happy Smiles", suffix: "+", separator: "," },
  { end: 5, label: "Years Experience", suffix: "+" },
  { end: 20, label: "Treatments", suffix: "+" },
  { end: 4.9, label: "Patient Rating", suffix: "★", decimals: 1 },
];

export default function StatsCounterSection() {
  return (
    <section className="bg-primary" aria-label="Statistics">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 gap-6 text-center md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-extrabold text-white md:text-3xl">
                <CountUp
                  end={stat.end}
                  duration={2.2}
                  decimals={stat.decimals ?? 0}
                  separator={stat.separator ?? ""}
                  suffix={stat.suffix ?? ""}
                  enableScrollSpy
                  scrollSpyOnce
                />
              </p>
              <p className="mt-1 text-sm font-medium text-primary-light/80">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
