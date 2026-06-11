import { memo } from "react";
import AboutScrollChapter from "@/components/about/AboutScrollChapter";
import { SCROLL_HANDOFF } from "@/constants/scroll-handoff";

const About = memo(() => (
  <section
    id="about"
    className="about-chapter relative z-[3] w-full max-w-[100vw] isolate overflow-hidden bg-background"
    style={{ marginTop: `-${SCROLL_HANDOFF.aboutOverlapVh}vh` }}
  >
    <AboutScrollChapter />
  </section>
));

About.displayName = "About";

export default About;
