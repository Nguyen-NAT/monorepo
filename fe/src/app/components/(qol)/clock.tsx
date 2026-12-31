"use client";

import { useState, useEffect } from "react";

interface LiveClockProps {
  format?: "time" | "date" | "both";
}

export default function LiveClock({ format = "both" }: LiveClockProps) {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    // Thiết lập thời gian ngay khi component vừa mount để tránh delay 1s đầu
    // setTime(new Date());
    
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const dateOptions: Intl.DateTimeFormatOptions = { 
    weekday: 'short', 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  };
  
  if (!time) {
    return <span className="text-[12px] opacity-45">Loading...</span>;
  }

  const formattedDate = time.toLocaleDateString('en-US', dateOptions);
  const formattedTime = time.toLocaleTimeString("en-US", { hour12: false });

  return (
    <div className="flex flex-row space-x-2 items-center text-black text-[10px] text-balance">
      {/* Hiển thị ngày nếu option là 'date' hoặc 'both' */}
      {(format === "date" || format === "both") && (
        <div className="text-black">{formattedDate}</div>
      )}

      {/* Hiển thị giờ nếu option là 'time' hoặc 'both' */}
      {(format === "time" || format === "both") && (
        <div className="text-black">{formattedTime}</div>
      )}
    </div>
  );
}