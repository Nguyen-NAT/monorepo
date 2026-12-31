"use client";
import { OverviewCard } from '../(overview)/overview-card';
import { overviewCards } from '../(data)/overview-data';

import { Reorder } from 'motion/react';
import { useState } from 'react';

export default function DragCards() {
    const [items, setItems] = useState(overviewCards.map(card => card.title));
    return(
        <Reorder.Group 
            axis="xy"
            values={items}
            onReorder={setItems}
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 w-full p-1"
        >
            {items.map((title_) => {
                const card = overviewCards.find((item) => item.title === title_);

                if (!card) {
                    return null;
                }

                return (
                    <Reorder.Item
                        value={card.title}
                        key={card.title}
                        className="hover:cursor-grab active:cursor-grabbing list-none"
                        dragElastic={0.5}
                        whileTap={{ scale: 0.98 }}
                        whileDrag={{ scale: 1.05, rotate: 1.5 }}
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    >
                        <OverviewCard {...card} />
                    </Reorder.Item>
                );
            })}
        </Reorder.Group>

    );

}