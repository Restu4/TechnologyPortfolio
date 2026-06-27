"use client";

import { useState, useEffect, useRef } from "react";

const ROLES = [
  "SOC Analyst",
  "Network Engineer",
  "Full Stack Developer",
  "QA Assurance",
  "Data Analyst",
];

const CHARS = "!@#$%^&*()_+-=[]{}|;:,.<>?";

function getRandomChar() {
  return CHARS[Math.floor(Math.random() * CHARS.length)];
}

export default function AnimatedRole() {
  const [display, setDisplay] = useState(ROLES[0]);
  const indexRef = useRef(0);
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      indexRef.current = (indexRef.current + 1) % ROLES.length;
      const target = ROLES[indexRef.current];
      const duration = 900;
      const startTime = performance.now();

      function animate(time: number) {
        const elapsed = time - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        const result = target
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            const threshold = (i + 1) / target.length * 0.5 + 0.5 * eased;
            if (Math.random() < threshold * 0.9) return char;
            return getRandomChar();
          })
          .join("");

        setDisplay(result);

        if (progress < 1) {
          animFrameRef.current = requestAnimationFrame(animate);
        } else {
          setDisplay(target);
        }
      }

      animFrameRef.current = requestAnimationFrame(animate);
    }, 3500);

    return () => {
      clearInterval(interval);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  return (
    <span className="text-base font-medium tracking-tight text-zinc-50 md:text-lg">
      {display}
    </span>
  );
}
