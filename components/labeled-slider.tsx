"use client";

import { useEffect, useRef, type ReactNode } from "react";

import { Slider } from "@/lib/yoga-components";

type SliderProps = Record<string, unknown> & {
  label: string;
  children?: ReactNode;
};

/**
 * Yoga 7 usa rc-slider 8, que no permite asociar un nombre accesible al handle
 * ni ofrece navegación con teclado. Este wrapper añade ambas cosas para un
 * slider de un solo valor.
 */
export function LabeledSlider({ label, ...props }: SliderProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const min = Number(props.min ?? 0);
  const max = Number(props.max ?? 10);
  const step = Number(props.step ?? 1);
  const rawValues = props.values;
  const current = Array.isArray(rawValues)
    ? Number(rawValues[0])
    : Number(props.value ?? min);
  const onChange = props.onChange as ((value: number) => void) | undefined;

  useEffect(() => {
    const handle =
      wrapperRef.current?.querySelector<HTMLElement>('[role="slider"]');
    if (!handle) {
      return;
    }
    handle.setAttribute("aria-label", label);

    function handleKeyDown(event: KeyboardEvent) {
      let next = current;
      if (event.key === "ArrowRight" || event.key === "ArrowUp") {
        next = Math.min(max, current + step);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
        next = Math.max(min, current - step);
      } else if (event.key === "Home") {
        next = min;
      } else if (event.key === "End") {
        next = max;
      } else {
        return;
      }

      if (next !== current) {
        event.preventDefault();
        onChange?.(next);
      }
    }

    handle.addEventListener("keydown", handleKeyDown);
    return () => handle.removeEventListener("keydown", handleKeyDown);
  }, [label, min, max, step, current, onChange]);

  return (
    <div ref={wrapperRef}>
      <Slider {...props} />
    </div>
  );
}
