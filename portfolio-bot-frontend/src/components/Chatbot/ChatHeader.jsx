import { LuMoon, LuSparkles, LuSquarePen, LuSun } from "react-icons/lu";

function ChatHeader({ isDark, onToggleTheme, onNewChat, hasMessages, isLoading }) {
  return (
    <header className="sticky top-0 z-20 shrink-0 border-b border-zinc-200/80 bg-[#F9FAFB]/85 backdrop-blur-md transition-colors duration-200 dark:border-zinc-800/80 dark:bg-[#0B0D12]/85">
      <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4 sm:px-6">
        {/* Assistant Identity */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-900 text-white shadow-sm transition-colors duration-200 dark:bg-zinc-100 dark:text-zinc-900">
            <LuSparkles className="h-4 w-4" />
          </div>
          <div className="leading-tight">
            <h1 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-[15px]">
              Thivyan&apos;s AI Assistant
            </h1>
            <div className="mt-0.5 flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{isLoading ? "Thinking..." : "Online"}</span>
            </div>
          </div>
        </div>

        {/* Actions: New Chat + Theme Toggle */}
        <div className="flex items-center gap-2">
          {hasMessages && (
            <button
              type="button"
              onClick={onNewChat}
              title="Start a new conversation"
              aria-label="Start a new conversation"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 shadow-sm transition hover:bg-zinc-100 hover:text-zinc-900 active:scale-[0.98] dark:border-zinc-800 dark:bg-[#13161E] dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            >
              <LuSquarePen className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">New chat</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 shadow-sm transition hover:bg-zinc-100 hover:text-zinc-900 active:scale-[0.98] dark:border-zinc-800 dark:bg-[#13161E] dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            {isDark ? (
              <>
                <LuSun className="h-4 w-4 text-amber-400" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <LuMoon className="h-4 w-4 text-zinc-700" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

export default ChatHeader;
