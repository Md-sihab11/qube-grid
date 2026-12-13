"use client";

import { EditorHeader } from "./EditorHeader";
import { EditorTabs } from "./EditorTabs";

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
        <main className="flex-1 overflow-y-auto p-4 md:p-8 flex items-center justify-center">
          <div className="max-w-md text-center p-8 border border-dashed border-zinc-300 rounded-lg bg-white">
            <h2 className="text-lg font-medium text-zinc-900 mb-2">
              Live Preview Workspace
            </h2>
            <p className="text-sm text-zinc-500 mb-4">
              The live storefront preview will be implemented in Milestone 4. 
              Changes made in the sidebar are already updating the central theme state and persisting to LocalStorage.
            </p>
            <div className="inline-flex items-center text-xs font-mono bg-zinc-100 text-zinc-600 px-2 py-1 rounded">
              Ready for Milestone 4
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
