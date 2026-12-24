import { CalendarAlt, Couch, Search } from '@boxicons/react';
import { MetricStrip, PageShell } from '../../components/page-shell';
import Image from 'next/image';
import { roomInventory } from '../../components/(data)/room-data';

export default function RoomsPage() {
  return (
    <PageShell eyebrow="01 // ROOM CONTROL" title="Room management" description="TRACK INVENTORY, ROOM TYPES, AND LIVE OCCUPANCY" action="ADD ROOM">
      <MetricStrip items={[
        { label: 'TOTAL ROOMS', value: '24 ROOMS', tone: 'border-acid' },
        { label: 'IN-HOUSE', value: '18 ROOMS', tone: 'border-teal' },
        { label: 'VACANT', value: '06 ROOMS', tone: 'border-violet' },
        { label: 'NEEDS CLEANING', value: '02 ROOMS', tone: 'border-coral' },
      ]} />
      <section className="hud-panel clip-cut-corner-[16px]">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-5">
          <div className="flex items-center gap-3">
            <Couch className="bg-acid p-2" size="lg" />
            <div><h2 className="font-black">ROOM INVENTORY</h2><p className="text-[9px] text-muted">UPDATED 30 SECONDS AGO</p></div>
          </div>
          <div className="flex items-center gap-2 border border-line bg-surface px-3 py-2">
            <Search size="sm" className="text-muted" /><input className="w-32 bg-transparent text-[10px] outline-none sm:w-48" placeholder="Search rooms..." />
          </div>
        </header>
        <div className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-4">
          {roomInventory.map(([id, type, status, style, image]) => (
            <article key={id} className="border border-line bg-surface p-4 transition-transform hover:-translate-y-1">
              <div className="flex items-start justify-between"><Image src={image} alt={`${type} room`} width={48} height={48} className="h-12 w-12 object-cover grayscale" /><span className={`px-2 py-1 text-[8px] font-bold ${style}`}>{status}</span></div>
              <h3 className="mt-4 text-lg font-black">{id}</h3>
              <p className="text-[10px] text-muted">{type}</p>
              <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-[9px] text-muted"><span><CalendarAlt size="xs" /> 2 guests</span><span>12:00</span></div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}