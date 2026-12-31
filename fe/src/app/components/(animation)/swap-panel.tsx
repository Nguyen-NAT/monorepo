"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { RoomCondition } from "../(overview)/room-condition";
import { OverviewSchedule } from "../(overview)/overview-sections";
import { motion,Reorder  } from "motion/react";

export default function SwapPanels() {
  // Quản lý trạng thái thứ tự của các panel trong mảng
  const [items, setItems] = useState(["room-condition", "overview-schedule"]);

  return (
    <Reorder.Group
      axis="xy" // Hoặc tự động theo hướng xếp của grid
      values={items}
      onReorder={setItems}
      className="grid grid-cols-1 xl:grid-cols-[1fr_1.2fr] gap-4 w-full p-1"
    >
      {items.map((id) => {
        if (id === "room-condition") {
          return (
            <Reorder.Item
              key="room-condition"
              value="room-condition"
              className="hover:cursor-grab active:cursor-grabbing list-none"
              dragElastic={0.5}
              whileTap={{ scale: 0.98 }}
              whileDrag={{ scale: 1.05, rotate: 1.5 }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
            >
              <RoomCondition rooms={null} />
            </Reorder.Item>
          );
        }

        if (id === "overview-schedule") {
          return (
            <Reorder.Item
              key="overview-schedule"
              value="overview-schedule"
              className="hover:cursor-grab active:cursor-grabbing list-none"
              dragElastic={0.5}
              whileTap={{ scale: 0.98 }}
              whileDrag={{ scale: 1.05, rotate: 1.5 }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
            >
              <OverviewSchedule />
            </Reorder.Item>
          );
        }

        return null;
      })}
    </Reorder.Group>
  );
}