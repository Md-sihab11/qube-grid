"use client";

import { EditorHeader } from "./EditorHeader";
import { EditorTabs } from "./EditorTabs";
import { Storefront } from "../preview/Storefront";
import { PreviewToolbar } from "../preview/PreviewToolbar";

export const ThemeEditorShell = () => {

  return (
    <div className="flex flex-col h-screen bg-zinc-50">
      <EditorHeader />

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <div className="w-80 md:w-96 flex-shrink-0 h-full">
          <EditorTabs />
        </div>

        {/* Main Workspace (Preview Area) */}
        <main className="flex-1 overflow-y-auto relative">
          <PreviewToolbar />
          <Storefront />
        </main>
      </div>
    </div>
  );
};
