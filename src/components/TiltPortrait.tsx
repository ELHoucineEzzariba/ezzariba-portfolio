"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { BorderBeam } from "@/components/ui/border-beam";

const chips = [
  { label: "TypeScript", className: "-left-4 top-[16%] md:-left-10", delay: "0s" },
  { label: "Python", className: "-right-3 top-[34%] md:-right-8", delay: "-1.6s" },
  { label: "BPMN 2.0", className: "-left-3 bottom-[24%] md:-left-12", delay: "-3s" },
  { label: "SQL", className: "-right-2 bottom-[10%] md:-right-6", delay: "-4s" },
];

export function TiltPortrait({ alt }: { alt: string }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 140, damping: 16 };
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), spring);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), spring);

  return (
    <div
      className="relative mx-auto w-60 [perspective:900px] md:w-[300px] lg:w-[340px]"
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse") return;
        const box = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - box.left) / box.width - 0.5);
        y.set((event.clientY - box.top) / box.height - 0.5);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.div style={{ rotateX, rotateY }} className="relative">
        <div className="absolute inset-x-0 bottom-0 top-[12%] rounded-[28px] bg-pop" />
        <Image src="/profile.png" alt={alt} width={443} height={563} priority className="relative h-auto w-full rounded-b-[28px]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[12%] rounded-[28px]">
          <BorderBeam size={160} duration={7} borderWidth={3} colorFrom="#ffffff" colorTo="#ffd2bf" />
        </div>
      </motion.div>
      {chips.map((chip) => (
        <span
          key={chip.label}
          aria-hidden="true"
          className={`absolute animate-bob rounded-xl bg-white px-3 py-2 text-sm font-semibold text-[#0a102e] shadow-[0_8px_24px_rgb(0_0_0/0.25)] ${chip.className}`}
          style={{ animationDelay: chip.delay }}
        >
          {chip.label}
        </span>
      ))}
    </div>
  );
}
