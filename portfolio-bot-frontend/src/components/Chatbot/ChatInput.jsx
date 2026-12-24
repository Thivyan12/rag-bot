import { useEffect, useRef, useState } from "react";
import { LuArrowUp } from "react-icons/lu";

function ChatInput({ onSend, disabled }) {
  const [value, setValue] = useState("");
  const textareaRef = useRef(null);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 160)}px`;
  }, [value]);

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.focus();
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  const canSend = Boolean(value.trim()) && !disabled;

  return (
    <footer className="shrink-0 bg-gradient-to-t from-[#F9FAFB] via-[#F9FAFB] to-transparent px-4 pb-4 pt-2 transition-colors duration-200 dark:from-[#0B0D12] dark:via-[#0B0D12] dark:to-transparent sm:px-6 sm:pb-5">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-end gap-2 rounded-2xl border border-zinc-200/90 bg-white p-2 pl-4 shadow-composer transition-all duration-150 focus-within:border-zinc-400 focus-within:ring-4 focus-within:ring-zinc-900/5 dark:border-zinc-800 dark:bg-[#13161E] dark:shadow-composer-dark dark:focus-within:border-zinc-600 dark:focus-within:ring-white/5">
          <textarea
            ref={textareaRef}
            rows={1}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            placeholder="Message Thivyan's AI Assistant..."
            aria-label="Message input"
            className="max-h-40 flex-1 resize-none bg-transparent py-2 text-[14.5px] leading-relaxed text-zinc-900 outline-none placeholder:text-zinc-400 disabled:cursor-not-allowed disabled:opacity-60 dark:text-zinc-100 dark:placeholder:text-zinc-500"
          />

          <button
            type="button"
            onClick={handleSend}
            disabled={!canSend}
            aria-label="Send message"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-zinc-900 text-white transition hover:bg-zinc-800 active:scale-95 disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-zinc-400 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white dark:disabled:bg-zinc-800 dark:disabled:text-zinc-600"
          >
            <LuArrowUp className="h-4 w-4 stroke-[2.5]" />
          </button>
        </div>

        <p className="mt-2 hidden text-center text-[11px] text-zinc-400 dark:text-zinc-500 sm:block">
          Press <kbd className="font-sans font-medium">Enter</kbd> to send ·{" "}
          <kbd className="font-sans font-medium">Shift + Enter</kbd> for new
          line
        </p>
      </div>
    </footer>
  );
}

export default ChatInput;
