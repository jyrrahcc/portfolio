import { useState, useEffect, type ReactNode } from "react";
import PortfolioBootLoader, {
  bootLoaderStyles,
} from "@/components/PortfolioBootLoader";
import { usePortfolioBoot } from "@/hooks/usePortfolioBoot";
import { refreshScrollTriggers } from "@/lib/scroll-trigger-lifecycle";

interface AppWithBootProps {
  children: ReactNode;
}

const AppWithBoot = ({ children }: AppWithBootProps) => {
  const { ready, progress } = usePortfolioBoot();
  const [exiting, setExiting] = useState(false);
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.dataset.portfolioReady = "true";
    setExiting(true);
    const hideLoader = window.setTimeout(() => setShowLoader(false), 400);
    const refreshLayout = window.setTimeout(() => refreshScrollTriggers(), 80);
    const refreshLayoutLate = window.setTimeout(() => {
      refreshScrollTriggers();
      document.dispatchEvent(new Event("portfolio-ready"));
    }, 520);
    return () => {
      window.clearTimeout(hideLoader);
      window.clearTimeout(refreshLayout);
      window.clearTimeout(refreshLayoutLate);
      delete document.documentElement.dataset.portfolioReady;
    };
  }, [ready]);

  return (
    <>
      <style>{bootLoaderStyles}</style>
      {showLoader && (
        <PortfolioBootLoader progress={progress} exiting={exiting} />
      )}
      <div
        className={ready ? "opacity-100" : "opacity-0"}
        style={{
          transition: "opacity 0.35s var(--ease-luxury, cubic-bezier(0.32, 0.72, 0, 1))",
        }}
        aria-hidden={!ready}
      >
        {children}
      </div>
    </>
  );
};

export default AppWithBoot;
