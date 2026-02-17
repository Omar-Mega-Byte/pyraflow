declare module "vanilla-tilt" {
  interface TiltOptions {
    max?: number;
    speed?: number;
    glare?: boolean;
    "max-glare"?: number;
    scale?: number;
    perspective?: number;
    reverse?: boolean;
    reset?: boolean;
    easing?: string;
    transition?: boolean;
    axis?: "x" | "y" | null;
    "reset-to-start"?: boolean;
    startX?: number;
    startY?: number;
    "full-page-listening"?: boolean;
    "mouse-event-element"?: string | Element;
    gyroscope?: boolean;
    gyroscopeMinAngleX?: number;
    gyroscopeMaxAngleX?: number;
    gyroscopeMinAngleY?: number;
    gyroscopeMaxAngleY?: number;
  }

  export default class VanillaTilt {
    static init(element: Element, options?: TiltOptions): void;
    destroy(): void;
    reset(): void;
  }
}
