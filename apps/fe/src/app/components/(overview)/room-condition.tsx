'use client';

import { ArrowRightStroke, RadioCircleMarked } from '@boxicons/react';
import Image from 'next/image';
import Link from 'next/link';
import { defaultRoomConditions, type RoomConditionItem, type RoomStatus } from '../(data)/room-data';

interface RoomConditionProps {
  rooms?: RoomConditionItem[] | null;
}

const statusLabels: Record<RoomStatus, string> = {
  staying: 'In-house',
  empty: 'Vacant',
  checkout: 'Due out',
  booked: 'Booked',
};

const statusStyles: Record<RoomStatus, string> = {
  staying: 'bg-teal-soft text-teal',
  empty: 'bg-acid-soft text-ink',
  checkout: 'bg-coral-soft text-coral',
  booked: 'bg-violet-soft text-violet',
};

export function RoomCondition({ rooms }: RoomConditionProps) {
  const roomList = rooms ?? defaultRoomConditions;

  return (
    <div className="drop-shadow-[4px_4px_0px_rgba(0,0,0,0.2)] z-10 Draggable" >
      <section className="hud-panel clip-cut-corner-[18px]">
        <div className="flex flex-col">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-5 py-5">
            <div className="border-l-3 border-ink pl-3">
              <h2 className="text-base font-black tracking-[-0.03em]">ROOM STATUS</h2>
              <p className="text-[9px] tracking-[0.12em] text-muted">LIVE PROPERTY FEED</p>
            </div>
            <Link href="/rooms" className="flex items-center gap-2 text-[10px] font-bold hover:opacity-60">
              VIEW ALL <ArrowRightStroke size="sm" />
            </Link>
          </header>
          <div className="flex flex-wrap justify-end gap-3 border-b border-line px-5 py-3">
            {(Object.keys(statusLabels) as RoomStatus[]).map((status) => (
              <span key={status} className="flex items-center gap-1 text-[9px] text-muted">
                <RadioCircleMarked className={statusStyles[status].split(' ')[1]} size="xs" />
                {statusLabels[status]}
              </span>
            ))}
          </div>
          <div className="px-5">
            {roomList.map((room) => (
              <Link href={`/rooms#${room.id}`} key={room.id} className="group flex items-center gap-3 border-b border-line py-3 last:border-0">
                <div className="relative h-10 w-10 shrink-0 overflow-hidden bg-surface-muted grayscale transition group-hover:grayscale-0">
                  <Image src={room.image} alt={`${room.type} room`} fill sizes="40px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <strong className="text-[12px]">{room.id}</strong>
                    <span className="text-[9px] text-muted">{room.type}</span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold">{room.guest}</span>
                    <span className="text-[9px] text-muted">{room.detail}</span>
                  </div>
                </div>
                <span className={`hidden px-3 py-1 text-[8px] font-bold tracking-[0.08em] sm:inline-block ${statusStyles[room.status]}`}>
                  {statusLabels[room.status]}
                </span>
                <span className="text-muted" aria-hidden="true">•••</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
