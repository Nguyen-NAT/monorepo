import { ArrowRightStroke } from '@boxicons/react';
import { recentBookings, scheduleItems } from '../(data)/overview-data';
import Link from 'next/link';
export function OverviewSchedule() {
  return (
    <div className="drop-shadow-[4px_4px_0px_rgba(0,0,0,0.2)] z-10 Draggable">
      <section className="hud-panel clip-cut-corner-[18px] p-5 ">
        <header className="flex items-start justify-between border-l-3 border-ink pl-3">
          <div><h2 className="text-base font-black">TODAY&apos;S SCHEDULE</h2><p className="text-[9px] tracking-[0.12em] text-muted">MONDAY, JUNE 24</p></div>
          {/* <Calendar className="border border-line p-2" size="lg" /> */}
        </header>
        <div className="mt-5 space-y-4 border-l border-line pl-4 text-[10px]">
          {scheduleItems.map(([time, label, name, detail]) => (
            <div key={`${time}-${name}`} className="relative grid grid-cols-[44px_1fr] gap-3">
              <span className="text-muted">{time}</span>
              <div><span className="text-[8px] font-bold text-coral">{label}</span><p className="font-bold">{name}</p><p className="text-muted">{detail}</p></div>
            </div>
          ))}
        </div>
        <Link href='/' className="mt-5 flex w-full items-center justify-center gap-2 border border-line py-2 text-[9px] font-bold hover:bg-surface-muted">
          VIEW FULL SCHEDULE <ArrowRightStroke size="sm" />
        </Link>
      </section>
    </div>
  );
}

export function RecentBookings() {
  return (
    <div className="drop-shadow-[4px_4px_0px_rgba(0,0,0,0.2)] z-10">
      <section className="hud-panel clip-cut-corner-[18px] overflow-hidden">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-5">
          <div className="border-l-3 border-ink pl-3"><h2 className="text-base font-black">RECENT BOOKINGS</h2><p className="text-[9px] tracking-[0.12em] text-muted">3 NEW REQUESTS NEED REVIEW</p></div>
          <button className="border border-line px-3 py-2 text-[9px] hover:bg-surface-muted">FILTER</button>
        </header>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-[10px]">
            <thead className="bg-ink text-[8px] text-white"><tr><th className="px-4 py-3">BOOKING ID</th><th>GUEST</th><th>ROOM</th><th>DATES</th><th>PAYMENT</th></tr></thead>
            <tbody>{recentBookings.map((row) => <tr key={row[0]} className="border-b border-line last:border-0">{row.map((cell) => <td key={cell} className="px-4 py-4 whitespace-nowrap">{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
