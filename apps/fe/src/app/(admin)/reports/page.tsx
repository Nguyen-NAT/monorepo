import { ChartBarRows } from '@boxicons/react';
import { MetricStrip, PageShell } from '../../components/page-shell';

export default function ReportsPage() {
  return (
    <PageShell eyebrow="05 // REPORTING" title="Performance reports" description="OCCUPANCY, REVENUE, AND CHANNEL PERFORMANCE" action="EXPORT REPORT">
      <MetricStrip items={[
        { label: 'OCCUPANCY', value: '78%', tone: 'border-acid' },
        { label: 'AVG. DAILY RATE', value: '$86', tone: 'border-teal' },
        { label: 'REVENUE THIS MONTH', value: '$42.8K', tone: 'border-violet' },
        { label: 'REVPAR', value: '$67.08', tone: 'border-coral' },
      ]} />
      <section className="hud-panel clip-cut-corner-[16px] p-5 sm:p-8">
        <header className="flex items-center gap-3 border-l-3 border-ink pl-3">
          <ChartBarRows className="bg-violet-soft p-2 text-violet" size="lg" />
          <div><h2 className="font-black">REVENUE PERFORMANCE</h2><p className="text-[9px] text-muted">LAST 7 DAYS · LIVE PROPERTY DATA</p></div>
        </header>
        <div className="mt-8 grid h-48 grid-cols-7 items-end gap-2 border-b border-line sm:gap-4">
          {[42, 58, 51, 74, 63, 88, 78].map((height, index) => (
            <div key={index} className="flex h-full flex-col items-center justify-end gap-2">
              <div className="w-full bg-acid transition-all hover:bg-teal" style={{ height: `${height}%` }} />
              <span className="text-[9px] text-muted">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]}</span>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}