"use client";

import { useEffect, useRef } from "react";
import type { WeaponId, ZombieId } from "@/game/config";
import { drawWeaponIcon, drawZombieIcon } from "@/game/render";

/** Русские окончания: plural(5, ["монета", "монеты", "монет"]) → «монет». */
export function plural(n: number, forms: [string, string, string]): string {
  const a = Math.abs(n) % 100;
  const b = a % 10;
  if (a > 10 && a < 20) return forms[2];
  if (b > 1 && b < 5) return forms[1];
  if (b === 1) return forms[0];
  return forms[2];
}

export const COIN_FORMS: [string, string, string] = ["монета", "монеты", "монет"];

export function fmt(n: number): string {
  return Math.round(n).toLocaleString("ru-RU");
}

type SpriteProps = { kind: "weapon"; id: WeaponId; size: number } | { kind: "zombie"; id: ZombieId; size: number };

/** Значок башни или зомби — рисуется тем же кодом, что и в бою. */
export function Sprite(props: SpriteProps) {
  const { kind, id, size } = props;
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);
    if (kind === "weapon") drawWeaponIcon(ctx, id as WeaponId, size);
    else drawZombieIcon(ctx, id as ZombieId, size);
  }, [kind, id, size]);
  return <canvas ref={ref} className="sprite" style={{ width: size, height: size }} aria-hidden="true" />;
}

interface IconProps {
  size?: number;
}

const INK = "#1b1426";

export function CoinIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <circle cx="12" cy="12" r="10" fill="#ffc93c" stroke={INK} strokeWidth="2" />
      <circle cx="12" cy="12" r="6.2" fill="none" stroke="#c2850f" strokeWidth="1.6" />
      <path d="M8 7.2a7 7 0 0 1 4-1.6" fill="none" stroke="#fff3c4" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function HeartIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <path
        d="M12 20.5s-7.3-4.4-9.3-9C1.3 8.2 3.2 4.8 6.7 4.8c2 0 3.6 1 5.3 2.9 1.7-1.9 3.3-2.9 5.3-2.9 3.5 0 5.4 3.4 4 6.7-2 4.6-9.3 9-9.3 9z"
        fill="#ff6166"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BoltIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <path d="M13.5 2 4.5 13.6h5.6L8.9 22l9.6-12.2h-5.9L13.5 2z" fill="#5fd4ff" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function StarIcon({ size = 18, filled = true }: IconProps & { filled?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <path
        d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9L12 2.6z"
        fill={filled ? "#ffc93c" : "#3b3054"}
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LockIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <path d="M7.5 10.5V7.8a4.5 4.5 0 0 1 9 0v2.7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="5" y="10.2" width="14" height="10.3" rx="2.6" fill="currentColor" />
    </svg>
  );
}

export function PauseIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <rect x="5.5" y="4.5" width="4.6" height="15" rx="1.4" fill="currentColor" />
      <rect x="13.9" y="4.5" width="4.6" height="15" rx="1.4" fill="currentColor" />
    </svg>
  );
}

export function CloseIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

export function TrailIcon({ size = 22 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <path
        d="M7 21c0-4.5 10-3.5 10-8.5S7 9 7 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeDasharray="0.1 5.2"
      />
      <circle cx="7" cy="3.6" r="2.4" fill="currentColor" />
      <circle cx="7" cy="20.6" r="2.4" fill="currentColor" />
    </svg>
  );
}

export function ArsenalIcon({ size = 22 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <path
        d="M12 2.5l7.5 2.8v5.9c0 4.6-3.1 8.4-7.5 10.3-4.4-1.9-7.5-5.7-7.5-10.3V5.3L12 2.5z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M12 16V8.5M8.8 11.6 12 8.4l3.2 3.2" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SkullIcon({ size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <path
        d="M12 3a8.2 8.2 0 0 0-5.2 14.5V20a1 1 0 0 0 1 1h8.4a1 1 0 0 0 1-1v-2.5A8.2 8.2 0 0 0 12 3z"
        fill="#f6f1e7"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="11.5" r="2" fill={INK} />
      <circle cx="15" cy="11.5" r="2" fill={INK} />
    </svg>
  );
}

export function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <span className="stars" role="img" aria-label={`${value} из 3 звёзд`}>
      {[1, 2, 3].map((n) => (
        <StarIcon key={n} size={size} filled={value >= n} />
      ))}
    </span>
  );
}
