
"use client";

import { useEffect, useState } from "react";

import { EditorHeader } from "./EditorHeader";
import { EditorTabs } from "./EditorTabs";
import { Storefront } from "../preview/Storefront";
import { PreviewToolbar } from "../preview/PreviewToolbar";

import { useMediaQuery } from "../../hooks/useMediaQuery";

const DESKTOP_QUERY = "(min-width: 1024px)";

export const ThemeEditorShell = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const isDesktop = useMediaQuery(DESKTOP_QUERY);

  const isSidebarHidden = isDesktop
    ? isCollapsed
    : !isDrawerOpen;

  const handleToggleSidebar = () => {
    if (isDesktop) {
      setIsCollapsed((previous) => !previous);
    } else {
      setIsDrawerOpen((previous) => !previous);
    }
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
  };

  // Close drawer using Escape.
  useEffect(() => {
    if (!isDrawerOpen || isDesktop) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleCloseDrawer();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDrawerOpen, isDesktop]);

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background text-foreground">
      {/* Application header */}
      <EditorHeader
        onToggleSidebar={handleToggleSidebar}
        isSidebarOpen={!isSidebarHidden}
      />

      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        {/* Mobile drawer backdrop */}
        {isDrawerOpen && !isDesktop && (
          <button
            type="button"
            aria-label="Close customization panel"
            onClick={handleCloseDrawer}
            className="fixed inset-x-0 top-16 bottom-0 z-40 cursor-default bg-forest/35 backdrop-blur-[2px] lg:hidden"
          />
        )}

        {/* Customization sidebar */}
        <aside
          aria-label="Theme customization panel"
          aria-hidden={isSidebarHidden}
          inert={isSidebarHidden}
          className={`
            fixed bottom-0 left-0 top-16 z-40
            flex w-80 max-w-[85vw] flex-col
            border-r border-border bg-white
            shadow-xl
            transition-transform duration-200 ease-out

            ${isDrawerOpen ? "translate-x-0" : "-translate-x-full"}

            lg:static lg:z-auto lg:h-auto
            lg:max-w-none lg:translate-x-0
            lg:shadow-none
            lg:transition-[width]
            lg:duration-200

            ${
              isCollapsed
                ? "lg:w-0 lg:overflow-hidden lg:border-r-0"
                : "lg:w-96"
            }
          `}
        >
          <EditorTabs onNavigate={handleCloseDrawer} />
        </aside>

        {/* Main preview workspace */}
        <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-background">
          <PreviewToolbar
            isMobile={isMobile}
            onToggleMobile={setIsMobile}
          />

          <Storefront isMobile={isMobile} />
        </main>
      </div>
    </div>
  );
};
