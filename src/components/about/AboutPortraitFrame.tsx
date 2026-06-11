import { memo } from "react";
import { ABOUT_PORTRAIT_IMAGE } from "@/constants/about-narrative";

interface AboutPortraitFrameProps {
  visible: boolean;
}

const AboutPortraitFrame = memo(({ visible }: AboutPortraitFrameProps) => {
  if (!visible) return null;

  return (
    <div
      data-about-line="portrait"
      className="about-portrait pointer-events-none absolute w-[300px] -left-4 right-auto opacity-100 md:left-[12%] md:block md:w-[380px] lg:left-[22%] lg:w-[560px]"
      style={{ top: "10%" }}
      aria-hidden
    >
      <div className="relative w-full aspect-[4/5] overflow-hidden [mask-image:linear-gradient(to_bottom,black_50%,transparent_95%)] transition-all duration-700 ease-out">
        <img
          src={ABOUT_PORTRAIT_IMAGE}
          alt="Yrrah"
          width={400}
          height={600}
          className="w-full h-full object-cover object-top opacity-100 transition-transform duration-700 hover:scale-[1.05]"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
});

AboutPortraitFrame.displayName = "AboutPortraitFrame";

export default AboutPortraitFrame;
