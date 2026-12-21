import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register plugins once. Import gsap and ScrollTrigger from here everywhere.
gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
