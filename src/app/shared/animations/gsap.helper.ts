import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let isPluginRegistered = false;

/**
 * Safely registers GSAP plugins only in the browser context
 */
export function registerGsapPlugins(isBrowser: boolean): void {
  if (isBrowser && !isPluginRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    isPluginRegistered = true;
  }
}

export { gsap, ScrollTrigger };
