import Link from 'next/link';
import { X } from '@boxicons/react';
import { navigationItems } from './(data)/navigation';
export default function Sidebar() {
  return (
    <aside className="hidden lg:flex w-64 bg-ink text-white border-r border-black/10 min-h-screen p-4 flex-col justify-between">
      <div>
        <section className="flex flex-row mb-8 border-b border-white/20 px-2 py-3 justify-between items-center">
          <div>
            <div className="text-[9px] tracking-[0.24em] text-acid">Overview // 01</div>
            <div className="font-bold text-xl">BOOKING DESK</div>
          </div>
          <X className="text-white/50" />
        </section>
        
        <section className="mb-6">
          <div className="px-2 mb-3 text-[9px] tracking-[0.2em] text-white/40">OPERATIONS</div>
          <nav className="space-y-1 flex flex-col">
            {navigationItems.map(({ href, label, icon: Icon }, index) => (
              <Link key={href} href={href} className={`flex items-center gap-3 px-3 py-3 ${index === 0 ? 'bg-acid text-ink' : 'hover:bg-white/10'} clip-cut-corner-[10px]`}>
                <Icon size="sm" /> {label}
              </Link>
            ))}
          </nav>
        </section>
      </div>

      <div className="px-2 py-3 border-t border-white/20 text-[10px] text-white/45">
        SYSTEM ONLINE · v1.0.0
      </div>
    </aside>
  );
}