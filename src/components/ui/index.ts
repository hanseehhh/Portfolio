// Heavy components are deliberately NOT re-exported here. This barrel is
// imported by nearly every section for ScrollReveal, and anything listed gets
// pulled into those bundles: Lanyard alone dragged ~820KB of three.js into the
// initial payload. Folder and Lanyard are imported by their own paths instead.
export { AnimatedText } from "./AnimatedText";
export { Backdrop } from "./Backdrop";
export { BlurText } from "./BlurText";
export { MagneticButton } from "./MagneticButton";
export { ScrollReveal } from "./ScrollReveal";
export { SectionDivider } from "./SectionDivider";
export { SplashCursor } from "./SplashCursor";
export { SplitText } from "./SplitText";