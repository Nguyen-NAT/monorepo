
import { CalendarAlt, Clock } from '@boxicons/react';
import { PageShell } from '../../components/page-shell';
import { events } from '../../components/(data)/schedule-data';

export default function SchedulePage() {
  return (
    <PageShell eyebrow="03 // CHECK-IN / OUT" title="Today's schedule" description="MONDAY, JUNE 24 · DA LAT" action="CREATE EVENT">
      <section className="hud-panel clip-cut-corner-[16px] p-5 sm:p-8">
        <div className="flex items-center justify-between border-l-3 border-ink pl-3"><div><h2 className="text-xl font-black">OPERATIONS TIMELINE</h2><p className="text-[9px] text-muted">ALL CHANGES UPDATE IN REAL TIME</p></div><CalendarAlt className="border border-line p-2" size="lg" /></div>
        <div className="mt-8 border-l border-line pl-4 sm:pl-10">{events.map(([time, label, name, detail, tone]) => <div key={`${time}-${name}`} className={`relative grid grid-cols-[52px_1fr] gap-4 border-b border-line py-5 last:border-0 sm:grid-cols-[80px_1fr]`}><span className="text-[10px] text-muted">{time}</span><div className={`border-l-3 ${tone} pl-4`}><span className="text-[9px] font-bold text-muted">{label}</span><h3 className="mt-1 font-black">{name}</h3><p className="text-[10px] text-muted">{detail}</p></div></div>)}</div>
        <div className="mt-5 flex items-center gap-2 text-[9px] text-muted"><Clock size="sm" /> 5 activities scheduled today</div>
      </section>
    </PageShell>
  );
}