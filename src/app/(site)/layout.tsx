import type { ReactNode } from "react";
import Navbar from "@/components/navbar";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { ScrollProgress, BackToTop } from "@/components/fx/scroll-progress";
import ChatWidget from "@/components/chat/chat-widget";
import ErrorReporter from "@/components/error-reporter";

/** Public site chrome: top flickering grid, centered container, dock navbar and chat widget. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <ScrollProgress />
      <ErrorReporter />
      <div className="absolute inset-0 top-0 left-0 right-0 h-[100px] overflow-hidden z-0">
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative z-10 max-w-2xl md:max-w-5xl xl:max-w-6xl mx-auto py-12 pb-28 sm:py-24 px-4 sm:px-6">
        {children}
      </div>
      <BackToTop />
      <Navbar />
      <ChatWidget />
    </>
  );
}
