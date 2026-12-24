import { ArrowRightStroke } from '@boxicons/react';
import type React from 'react';

interface PageShellProps {
  eyebrow: string;
  title: string;
  description: string;
  action?: string;
  children: React.ReactNode;
}

export function PageShell({ eyebrow, title, description, action, children }: PageShellProps) {
  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-2 inline-flex bg-acid px-2 py-1 text-[9px] font-bold tracking-[0.16em] clip-cut-corner-[6px]">
            {eyebrow}
          </div>
          <h1 className="text-2xl font-black tracking-[-0.05em] sm:text-4xl">{title}</h1>
          <p className="mt-1 text-[10px] tracking-[0.08em] text-muted">{description}</p>
        </div>
        {action && (
          <button className="flex items-center gap-2 bg-ink px-4 py-3 text-[10px] font-bold text-white clip-cut-corner-[9px] hover:bg-acid hover:text-ink">
            {action}
            <ArrowRightStroke size="sm"/>
          </button>
        )}
      </div>
      {children}
    </div>
  );
}

export function MetricStrip({ items }: { items: Array<{ label: string; value: string; tone?: string }> }) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className={`hud-panel border-t-3 p-4 clip-cut-corner-[12px] ${item.tone ?? 'border-acid'}`}>
          <p className="text-[9px] tracking-[0.12em] text-muted">{item.label}</p>
          <p className="mt-2 text-2xl font-black">{item.value}</p>
        </div>
      ))}
    </div>
  );
}
