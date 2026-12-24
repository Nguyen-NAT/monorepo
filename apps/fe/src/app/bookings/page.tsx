import { CalendarAlt, Search } from '@boxicons/react';
import { MetricStrip, PageShell } from '../components/page-shell';
import { bookings } from '../components/(data)/booking-data';

export default function BookingsPage() {
  return (
    <PageShell eyebrow="02 // BOOKING DESK" title="Booking desk" description="MANAGE RESERVATIONS, PAYMENTS, AND ARRIVAL CONFIRMATIONS" action="CREATE BOOKING">
      <MetricStrip items={[{ label: 'TODAY', value: '08 BOOKINGS', tone: 'border-acid' }, { label: 'PENDING', value: '03 BOOKINGS', tone: 'border-coral' }, { label: 'CONFIRMED', value: '42 BOOKINGS', tone: 'border-teal' }, { label: 'REVENUE', value: '$12.8K', tone: 'border-violet' }]} />
      <section className="hud-panel clip-cut-corner-[16px] overflow-hidden">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-5"><div><h2 className="font-black">ALL BOOKINGS</h2><p className="text-[9px] text-muted">DIRECT AND OTA CHANNELS</p></div><div className="flex items-center gap-2 border border-line px-3 py-2"><Search size="sm" className="text-muted" /><input className="w-32 bg-transparent text-[10px] outline-none" placeholder="Search booking ID..." /></div></header>
        <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-left text-[10px]"><thead className="bg-ink text-[8px] text-white"><tr><th className="px-5 py-3">BOOKING ID</th><th>GUEST</th><th>ROOM</th><th>DATES</th><th>PAYMENT</th><th>STATUS</th></tr></thead><tbody>{bookings.map(([id, name, room, date, price, status]) => <tr key={id} className="border-b border-line last:border-0"><td className="px-5 py-4 font-bold">{id}</td><td>{name}</td><td className="text-muted">{room}</td><td className="text-muted">{date}</td><td className="font-bold">{price}</td><td><span className={`px-2 py-1 text-[8px] ${status === 'Pending' ? 'bg-coral-soft text-coral' : 'bg-teal-soft text-teal'}`}>{status}</span></td></tr>)}</tbody></table></div>
      </section>
      <div className="flex items-center gap-2 text-[9px] text-muted"><CalendarAlt size="sm" /> Last sync: 2 minutes ago</div>
    </PageShell>
  );
}