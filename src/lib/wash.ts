import { clamp, smoothstep } from "./utils";

/**
 * The washing section's timeline, shared by the page copy and the 3D plate so the counter,
 * the rim ticks and the ghee always agree. `p` is scroll progress through the section, 0 to 1.
 */

/** Washes as a float from 0 to 100. */
export const washCount = (p: number) => 100 * clamp((p - 0.05) / 0.73);

/** How far the washed white has flooded the page, 0 to 1. */
export const wipeAmount = (p: number) => smoothstep(0.86, 0.975, p);
