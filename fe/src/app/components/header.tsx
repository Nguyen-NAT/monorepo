import '@/app/globals.css';
// import { useState } from "react";
import { Menu, Bell, Plus } from '@boxicons/react';
import LiveClock from './(qol)/clock';
export default function Header() {
  return (
    <header className="min-h-20 bg-surface/90 border-b border-line px-3 sm:px-6 flex items-center justify-between">
      <section className="flex flex-row justify-between w-full">
        <section className="flex items-center gap-3 sm:gap-5">
          <div>
            <Menu fill="#000000" className="cursor-pointer border border-line p-2 bg-surface" size="lg"/>
          </div>
          <div className="flex flex-col items-start">
            <span className="text-[9px] text-muted tracking-[0.16em] flex flex-row items-center">
              HA NOI //<LiveClock format="date"/> 
            </span>
            <span className="text-lg sm:text-2xl font-black tracking-[-0.04em]">GOOD MORNING, NAT</span>
          </div>
        </section>
        <section className="flex items-center gap-2 sm:gap-4">
          <div className="hidden sm:block border border-dotted cursor-pointer p-[1px] bg-surface clip-cut-corner-[15px]">
            <Bell fill="#000000" size="md" className="p-1"/>
          </div>
          <button className="text-ink  p-3 flex flex-row gap-2 items-center bg-acid border border-ink/15 cursor-pointer clip-cut-corner-[12px] text-[10px] font-bold">
             <Plus fill="black" size="xs"/>
             <span className="hidden sm:inline">CREATE BOOKING</span>
          </button>
        </section>
      </section>
    </header>
  );
}