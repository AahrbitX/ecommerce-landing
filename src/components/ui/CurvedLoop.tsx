"use client";

import {
  useRef,
  useEffect,
  useState,
  useMemo,
  useId,
  FC,
  PointerEvent,
} from "react";
import { cn } from "@heroui/react";

interface CurvedLoopProps {
  marqueeText?: string;
  speed?: number;
  className?: string;
  curveAmount?: number;
  direction?: "left" | "right";
  interactive?: boolean;
}

const CurvedLoop: FC<CurvedLoopProps> = ({
  marqueeText = "AAHRBITX° • ENTERPRISE COMMERCE • SALEOR • NEXT.JS • ",
  speed = 1.5,
  className,
  curveAmount = 120,
  direction = "left",
  interactive = true,
}) => {
  const uid = useId();
  const pathId = `curve-${uid}`;

  const text = useMemo(() => {
    const hasTrailing = /\s|\u00A0$/.test(marqueeText);
    return (
      (hasTrailing ? marqueeText.replace(/\s+$/, "") : marqueeText) +
      "\u00A0\u00A0"
    );
  }, [marqueeText]);

  const measureRef = useRef<SVGTextElement | null>(null);
  const textPathRef = useRef<SVGTextPathElement | null>(null);
  const [spacing, setSpacing] = useState(0);
  const [offset, setOffset] = useState(0);

  const dragRef = useRef(false);
  const lastXRef = useRef(0);
  const dirRef = useRef<"left" | "right">(direction);
  const velRef = useRef(0);

  // Path centered in a 300px height viewBox for a clean white section
  const pathD = `M -100,120 Q 720,${120 + curveAmount} 1540,120`;

  const totalText = useMemo(() => {
    if (!spacing) return text;
    const count = Math.ceil(3000 / spacing) + 2;
    return Array(count).fill(text).join("");
  }, [text, spacing]);

  const ready = spacing > 0;

  useEffect(() => {
    if (measureRef.current) {
      setSpacing(measureRef.current.getComputedTextLength());
    }
  }, [text, className]);

  useEffect(() => {
    if (!spacing) return;
    const initial = -spacing;
    if (textPathRef.current) {
      textPathRef.current.setAttribute("startOffset", `${initial}px`);
      setOffset(initial);
    }
  }, [spacing]);

  useEffect(() => {
    if (!spacing || !ready) return;
    let frame = 0;
    const step = () => {
      if (!dragRef.current && textPathRef.current) {
        const delta = dirRef.current === "right" ? speed : -speed;
        const currentOffset = parseFloat(
          textPathRef.current.getAttribute("startOffset") || "0"
        );
        let newOffset = currentOffset + delta;
        if (newOffset <= -spacing * 2) newOffset += spacing;
        if (newOffset > 0) newOffset -= spacing;
        textPathRef.current.setAttribute("startOffset", `${newOffset}px`);
        setOffset(newOffset);
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [spacing, speed, ready]);

  const onPointerDown = (e: PointerEvent) => {
    if (!interactive) return;
    dragRef.current = true;
    lastXRef.current = e.clientX;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent) => {
    if (!interactive || !dragRef.current || !textPathRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    velRef.current = dx;
    const currentOffset = parseFloat(
      textPathRef.current.getAttribute("startOffset") || "0"
    );
    let newOffset = currentOffset + dx;
    if (newOffset <= -spacing * 2) newOffset += spacing;
    if (newOffset > 0) newOffset -= spacing;
    textPathRef.current.setAttribute("startOffset", `${newOffset}px`);
    setOffset(newOffset);
  };

  const endDrag = () => {
    if (!interactive) return;
    dragRef.current = false;
    if (Math.abs(velRef.current) > 1) {
      dirRef.current = velRef.current > 0 ? "right" : "left";
    }
  };

  return (
    <div
      className={cn(
        "relative flex items-center justify-center w-full overflow-hidden bg-white",
        ready ? "opacity-100" : "opacity-0"
      )}
      style={{
        cursor: interactive ? (dragRef.current ? "grabbing" : "grab") : "auto",
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerLeave={endDrag}
    >
      <svg
        className="select-none w-full overflow-visible block"
        viewBox="0 0 1440 300"
      >
        <defs>
          <path id={pathId} d={pathD} />
        </defs>

        <text
          ref={measureRef}
          aria-hidden="true"
          className="opacity-0 pointer-events-none absolute text-[4rem] font-bold uppercase"
          style={{ visibility: "hidden" }}
        >
          {text}
        </text>

        {ready && (
          <text
            className={cn(
              "fill-black text-[5rem] font-black uppercase tracking-tight", // Black Text
              className
            )}
          >
            <textPath
              ref={textPathRef}
              href={`#${pathId}`}
              startOffset={`${offset}px`}
            >
              {totalText}
            </textPath>
          </text>
        )}
      </svg>
    </div>
  );
};

export default CurvedLoop;
