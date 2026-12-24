import { ArrowRightStroke, Clock } from '@boxicons/react';
import Link from 'next/link';
import type { ComponentType } from 'react';

interface OverviewCardProps {
  icon?: ComponentType<{ className?: string }>;
  icon_color: string;
  title: string;
  value: string;
  route: string;
  border_color: string;
}

export function OverviewCard({ icon: Icon = Clock, title, value, route, border_color,icon_color }: OverviewCardProps) {
  return (
    <div className="z-10 drop-shadow-[4px_4px_0px_rgba(0,0,0,0.2)]">
      {/* !!!!this clip cut broke my shadow */}
      <article className="hud-panel clip-cut-corner-[18px]">
        <section className={`flex flex-row border-l-4 justify-between items-center p-4 gap-3 ${border_color}`}>
          <main className="flex flex-row justify-start items-start gap-3 min-w-0">
            <div className={`${icon_color} p-2 clip-cut-corner-[8px] shrink-0`}>
              <Icon className="text-black" />
            </div>
            <div className="flex flex-col justify-start min-w-0">
              <span className="text-[9px] text-muted tracking-[0.12em] truncate">{title}</span>
              <span className="font-black text-xl sm:text-2xl text-black truncate">{value}</span>
            </div>
          </main>
          <Link href={route} className="flex flex-row justify-center items-center opacity-60 cursor-pointer">
            <ArrowRightStroke className="text-black" />
          </Link>
        </section>
      </article>
    </div>
  );
}
