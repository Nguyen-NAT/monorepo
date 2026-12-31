
import { Group, Search } from '@boxicons/react';
import { MetricStrip, PageShell } from '../../components/page-shell';
import { guests } from '../../components/(data)/guest-data';

export default function GuestsPage() {
  return (
    <PageShell eyebrow="04 // GUEST CONTROL" title="Guests" description="GUEST PROFILES, STAY HISTORY, AND SPECIAL REQUESTS" action="ADD GUEST">
      <MetricStrip items={[
        { label: 'IN-HOUSE', value: '18', tone: 'border-teal' },
        { label: 'CHECK-INS TODAY', value: '08', tone: 'border-acid' },
        { label: 'CHECK-OUTS TODAY', value: '04', tone: 'border-coral' },
        { label: 'TOTAL GUESTS', value: '126', tone: 'border-violet' },
      ]} />
      <section className="hud-panel clip-cut-corner-[16px] overflow-hidden">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-5">
          <div className="flex items-center gap-3"><Group className="bg-teal-soft p-2 text-teal" size="lg" /><div><h2 className="font-black">GUEST DIRECTORY</h2><p className="text-[9px] text-muted">4 PROFILES DISPLAYED</p></div></div>
          <div className="flex items-center gap-2 border border-line px-3 py-2"><Search size="sm" className="text-muted" /><input className="w-32 bg-transparent text-[10px] outline-none" placeholder="Search guests..." /></div>
        </header>
        <div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left text-[10px]"><thead className="bg-ink text-[8px] text-white"><tr><th className="px-5 py-3">GUEST</th><th>ROOM</th><th>STATUS</th><th>ARRIVAL</th><th></th></tr></thead><tbody>{guests.map(([name, room, status, date]) => <tr key={name} className="border-b border-line last:border-0"><td className="px-5 py-4 font-bold">{name}</td><td className="text-muted">{room}</td><td><span className="bg-teal-soft px-2 py-1 text-[8px] text-teal">{status}</span></td><td className="text-muted">{date}</td><td className="pr-5 text-right">•••</td></tr>)}</tbody></table></div>
      </section>
    </PageShell>
  );
}