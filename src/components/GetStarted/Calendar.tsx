"use client";

import React, { useMemo } from "react";
import { Card, CardBody, CardFooter, CardHeader, cn } from "@heroui/react";

// Placeholder for booked timings.
// Format: "YYYY-MM-DD HH:mm"
const bookedSlots = [
  "2026-01-12 10:00",
  "2026-01-13 15:00",
  "2026-01-14 09:00",
];

const timeSlots = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
];

export default function AvailabilityMap() {
  // Generate the current week's dates starting from today or Monday
  const weekDays = useMemo(() => {
    const today = new Date();
    const startOfWeek = new Date(today);

    // Optional: Logic to always start from current day
    return Array.from({ length: 5 }).map((_, i) => {
      const date = new Date(startOfWeek);
      date.setDate(today.getDate() + i);
      return {
        dayName: date.toLocaleDateString("en-US", { weekday: "short" }),
        dayMonth: date.toLocaleDateString("en-US", {
          day: "numeric",
          month: "short",
        }),
        fullISO: date.toISOString().split("T")[0],
        isToday: date.toDateString() === today.toDateString(),
      };
    });
  }, []);

  return (
    <Card className="w-full bg-white rounded-[2.5rem] border border-default-100 px-2 py-6 md:px-8 md:py-8 shadow-sm">
      {/* Header with Dynamic Date Info */}
      <CardHeader className="flex flex-wrap flex-col md:flex-row justify-between items-center mb-4 text-center md:text-start">
        <div>
          <p className="text-primary font-bold text-tiny tracking-[0.2em] uppercase mb-1">
            Live Availability
          </p>
          <h4 className="text-2xl font-semibold font-raleway text-black tracking-tight">
            Weekly Schedule
          </h4>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-bold text-default-400 bg-default-50 px-3 py-1 rounded-full border border-default-100 uppercase tracking-tighter">
            GMT +5:30 • {weekDays[0].dayMonth} — {weekDays[4].dayMonth}
          </span>
        </div>
      </CardHeader>

      <CardBody className="grid grid-cols-6 gap-3">
        {/* Time Labels Column */}
        <div className="flex flex-col gap-3 pt-14">
          {timeSlots.map((time) => (
            <div
              key={time}
              className="h-10 flex items-center justify-end pr-4 text-[10px] font-semibold text-default-300 tabular-nums"
            >
              {time}
            </div>
          ))}
        </div>

        {/* Dynamic Days Columns */}
        {weekDays.map((date) => (
          <div key={date.fullISO} className="flex flex-col gap-3">
            <div className="text-center pb-4 flex flex-col gap-1">
              <span
                className={cn(
                  "font-semibold text-xs uppercase tracking-widest",
                  date.isToday ? "text-primary" : "text-black",
                )}
              >
                {date.dayName}
              </span>
              <span className="text-[10px] font-bold text-default-400 tracking-tighter italic">
                {date.dayMonth}
              </span>
            </div>

            {timeSlots.map((time) => {
              const slotID = `${date.fullISO} ${time}`;
              const isBooked = bookedSlots.includes(slotID);

              return (
                <div
                  key={slotID}
                  className={cn(
                    "h-10 rounded-xl transition-all duration-500 border relative group/slot",
                    isBooked
                      ? "bg-default-100 border-transparent opacity-30 grayscale"
                      : "bg-primary/5 border-primary/10 hover:bg-primary hover:border-transparent cursor-pointer",
                  )}
                >
                  {!isBooked && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/slot:opacity-100 transition-opacity">
                      <span className="text-[8px] font-bold text-white uppercase tracking-tighter">
                        Free
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </CardBody>

      {/* Footer Legend */}
      <CardFooter className="mt-4 pt-4 border-t border-default-50 flex items-center justify-center gap-2 md:gap-8">
        <div className="flex items-center gap-2 justify-center">
          <div className="w-2 h-2 rounded-full bg-primary" />
          <span className="text-[10px] font-bold text-default-400 uppercase tracking-widest">
            Available Slot
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-default-200" />
          <span className="text-[10px] font-bold text-default-400 uppercase tracking-widest">
            Confirmed Booking
          </span>
        </div>
      </CardFooter>
    </Card>
  );
}
