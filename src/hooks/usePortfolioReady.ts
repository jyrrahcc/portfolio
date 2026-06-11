import { useEffect, useState } from "react";

/** True after AppWithBoot finishes and layout is safe to measure for ScrollTrigger. */
export const usePortfolioReady = () => {
  const [ready, setReady] = useState(() =>
    typeof document !== "undefined"
      ? document.documentElement.dataset.portfolioReady === "true"
      : false,
  );

  useEffect(() => {
    if (document.documentElement.dataset.portfolioReady === "true") {
      setReady(true);
      return;
    }

    const observer = new MutationObserver(() => {
      if (document.documentElement.dataset.portfolioReady === "true") {
        setReady(true);
        observer.disconnect();
      }
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-portfolio-ready"],
    });

    return () => observer.disconnect();
  }, []);

  return ready;
};
