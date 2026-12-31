import { OverviewCard } from './components/(overview)/overview-card';
import { OverviewSchedule, RecentBookings } from './components/(overview)/overview-sections';
import { RoomCondition } from './components/(overview)/room-condition';
import LiveClock from './components/(qol)/clock';
import { overviewCards } from './components/(data)/overview-data';
import SwapPanels from './components/(animation)/swap-panel';
import DragCards from './components/(animation)/drag-cards';
export default function Home() {
  return (
     // p-4 for main
    <main className="flex min-h-screen flex-col items-center justify-start">

        <div className="mb-6 flex justify-between items-center w-full">
            <span className="m-1 bg-acid px-2 py-1 clip-cut-corner-[8px] text-[9px] font-bold">
              <LiveClock format="time"/>
            </span>
            <span className="text-black m-1 bg-[#D9D9D9] h-[2px] flex-1"></span>
            
            <div className="flex flex-row items-center justify-end gap-2">
              <strong className="text-acid m-1 flex flex-row ml-2 text-[9px] clip-cut-corner-[8px] bg-ink px-2 py-1">HA NOI // VN-01</strong>
            </div>
        </div>
      
        {/* section này bao quát tổng quan, về sau có thể phụ thuộc vào độ rộng màn hình mà thay đổi bento grid */}
        <section className="w-full flex flex-col gap-4 justify-items-start">
          {/* section 1 tổng quan gồm 4 card bao gồm phòng còn trốn, phòng sắp checkout, phòng check in hôm nay và doanh thu */}
          <DragCards />
          {/* <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 w-full">
            {overviewCards.map((card) => <OverviewCard key={card.title} {...card} />)}
          </section> */}

          {/* section thứ 2 thống kê danh sách từng tình trạng phòng */}
          {/* section thứ 3 là lịch trình hoạt động */}
          <section className="mb-6 mt-6 flex justify-between items-center w-full ">
              <span className="m-1 bg-acid px-2 py-1 text-black clip-cut-corner-[7px] text-[9px] font-bold">
                Section 2
              </span>
              <span className="text-black m-1 bg-[#D9D9D9] h-[2px] flex-1"></span>
          </section>
          
          {/* component này gồm 2 session gộp vào để làm animation dragging */}
          <SwapPanels />
          
            
          <div className="mb-6 flex justify-between items-center w-full">
            
            <span className="text-black m-1 bg-[#D9D9D9] h-[2px] flex-1"></span>
            {/* <div className="flex flex-row items-center justify-end gap-2">
              <strong className="text-acid m-1 flex flex-row ml-2 text-[9px] clip-cut-corner-[8px] bg-ink px-2 py-1">DA LAT // VN-01</strong>
            </div> */}
            <span className="m-1 bg-acid px-2 py-1 clip-cut-corner-[8px] text-[9px] font-bold">
              {/* <LiveClock format="time"/> */}  Section 3
            </span>
          </div>


          <section className="grid grid-cols-1 gap-4">
            <RecentBookings />
          </section>
          
        </section>
    </main>
  );
}
