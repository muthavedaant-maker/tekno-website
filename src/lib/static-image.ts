"use client";
import { asset } from "./site";

/** Points next/image at the resized copies made by scripts/static-images.mjs. */
export default function staticImage({ src, width }: { src: string; width: number }) {
  return asset(src.replace(/^\/img\/(.+)\.webp$/, `/img/sized/$1-${width}.webp`));
}
