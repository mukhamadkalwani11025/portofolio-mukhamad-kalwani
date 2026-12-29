"use client";

import { useEffect, useState } from "react";

type Props = {
  text: string;
  speed?: number; // jeda tiap huruf (milidetik)
  delay?: number; // tunggu sebelum mulai (milidetik)
  keepCaret?: boolean; // kursor tetap berkedip setelah selesai
};

export default function Typewriter({
  text,
  speed = 60,
  delay = 0,
  keepCaret = false,
}: Props) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    // Pengguna yang mematikan animasi langsung melihat teks penuh
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let i = 0;
    let interval: ReturnType<typeof setInterval> | undefined;

    const start = setTimeout(
      () => {
        setStarted(true);
        interval = setInterval(
          () => {
            i = reduce ? text.length : i + 1;
            setCount(i);
            if (i >= text.length) clearInterval(interval);
          },
          reduce ? 0 : speed
        );
      },
      reduce ? 0 : delay
    );

    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [text, speed, delay]);

  const done = count >= text.length;
  const showCaret = started && (!done || keepCaret);

  return (
    <>
      {/* Versi lengkap untuk pembaca layar dan mesin pencari */}
      <span className="sr-only">{text}</span>

      {/* Versi visual: huruf yang belum diketik tetap memakan tempat tapi tak terlihat */}
      <span aria-hidden="true">
        {text.slice(0, count)}
        {showCaret && (
          <span className="relative inline-block w-0">
            <span className="absolute bottom-[-0.12em] left-0 h-[0.95em] w-[3px] animate-caret bg-accent motion-reduce:animate-none" />
          </span>
        )}
        <span className="invisible">{text.slice(count)}</span>
      </span>
    </>
  );
}