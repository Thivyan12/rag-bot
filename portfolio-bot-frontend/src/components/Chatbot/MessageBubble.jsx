import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { LuCheck, LuCopy, LuRotateCcw, LuSparkles } from "react-icons/lu";
import { useTypewriter } from "../../hooks/useTypewriter.js";

function formatTime(timestamp) {
  if (!timestamp) return "";
  try {
    return new Intl.DateTimeFormat([], {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(timestamp));
  } catch {
    return "";
  }
}

function MessageBubble({ message, onRetry, onContentGrow }) {
  const { id, sender, text, timestamp, isError, retryText } = message;
  const isUser = sender === "user";
  const shouldAnimate = !isUser && !isError;

  const { displayedText, isDone } = useTypewriter(text, shouldAnimate);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (shouldAnimate && displayedText) {
      onContentGrow?.();
    }
  }, [displayedText, shouldAnimate, onContentGrow]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  if (isUser) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="flex justify-end"
      >
        <div className="flex max-w-[85%] flex-col items-end sm:max-w-[75%]">
          <div className="whitespace-pre-wrap break-words rounded-2xl rounded-tr-sm bg-zinc-900 px-4 py-2.5 text-[14.5px] leading-relaxed text-zinc-50 shadow-sm dark:border dark:border-zinc-700/70 dark:bg-zinc-800 dark:text-zinc-100">
            {text}
          </div>
          {timestamp && (
            <span className="mt-1 px-1 text-[11px] text-zinc-400 dark:text-zinc-500">
              {formatTime(timestamp)}
            </span>
          )}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="group flex items-start gap-3"
    >
      {/* Assistant Avatar */}
      <div
        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border text-xs shadow-sm ${
          isError
            ? "border-red-200 bg-red-50 text-red-600 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-400"
            : "border-zinc-200/80 bg-white text-zinc-800 dark:border-zinc-800 dark:bg-[#13161E] dark:text-zinc-200"
        }`}
      >
        <LuSparkles className="h-3.5 w-3.5" />
      </div>

      {/* Assistant Content */}
      <div className="min-w-0 max-w-[88%] flex-1 sm:max-w-[82%]">
        <div
          className={`rounded-2xl rounded-tl-sm border px-4 py-3 text-[14.5px] leading-relaxed shadow-sm transition-colors duration-200 ${
            isError
              ? "border-red-200/90 bg-red-50/80 text-red-900 dark:border-red-900/60 dark:bg-red-950/35 dark:text-red-200"
              : "border-zinc-200/80 bg-white text-zinc-800 dark:border-zinc-800/90 dark:bg-[#13161E] dark:text-zinc-200"
          }`}
        >
          {isError ? (
            <p className="text-sm leading-relaxed">{text}</p>
          ) : (
            <ReactMarkdown
              components={{
                h1: ({ node, ...props }) => (
                  <h1
                    {...props}
                    className="mb-2 mt-3 text-lg font-semibold tracking-tight text-zinc-900 first:mt-0 dark:text-zinc-100"
                  />
                ),
                h2: ({ node, ...props }) => (
                  <h2
                    {...props}
                    className="mb-2 mt-3 text-base font-semibold tracking-tight text-zinc-900 first:mt-0 dark:text-zinc-100"
                  />
                ),
                h3: ({ node, ...props }) => (
                  <h3
                    {...props}
                    className="mb-1.5 mt-3 text-[15px] font-semibold text-zinc-900 first:mt-0 dark:text-zinc-100"
                  />
                ),
                p: ({ node, ...props }) => (
                  <p
                    {...props}
                    className="mb-2.5 leading-relaxed last:mb-0"
                  />
                ),
                ul: ({ node, ...props }) => (
                  <ul
                    {...props}
                    className="mb-2.5 list-disc space-y-1.5 pl-5 last:mb-0"
                  />
                ),
                ol: ({ node, ...props }) => (
                  <ol
                    {...props}
                    className="mb-2.5 list-decimal space-y-1.5 pl-5 last:mb-0"
                  />
                ),
                li: ({ node, ...props }) => (
                  <li {...props} className="leading-relaxed" />
                ),
                strong: ({ node, ...props }) => (
                  <strong
                    {...props}
                    className="font-semibold text-zinc-950 dark:text-white"
                  />
                ),
                blockquote: ({ node, ...props }) => (
                  <blockquote
                    {...props}
                    className="my-2.5 border-l-2 border-zinc-300 pl-3 italic text-zinc-600 dark:border-zinc-700 dark:text-zinc-400"
                  />
                ),
                hr: ({ node, ...props }) => (
                  <hr
                    {...props}
                    className="my-3.5 border-zinc-200 dark:border-zinc-800"
                  />
                ),
                pre: ({ node, ...props }) => (
                  <pre
                    {...props}
                    className="my-2.5 overflow-x-auto rounded-xl border border-zinc-200/80 bg-zinc-50 p-3 font-mono text-xs leading-relaxed text-zinc-800 dark:border-zinc-800 dark:bg-[#0B0D12] dark:text-zinc-200"
                  />
                ),
                code: ({ node, className, children, ...props }) => {
                  const isBlock = Boolean(className);
                  if (isBlock) {
                    return (
                      <code {...props} className={`font-mono ${className}`}>
                        {children}
                      </code>
                    );
                  }
                  return (
                    <code
                      {...props}
                      className="rounded-md bg-zinc-100 px-1.5 py-0.5 font-mono text-[13px] text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
                    >
                      {children}
                    </code>
                  );
                },
                a: ({ node, ...props }) => (
                  <a
                    {...props}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-indigo-600 underline decoration-indigo-500/40 underline-offset-2 transition hover:text-indigo-700 hover:decoration-indigo-600 dark:text-indigo-400 dark:decoration-indigo-400/40 dark:hover:text-indigo-300"
                  />
                ),
              }}
            >
              {displayedText}
            </ReactMarkdown>
          )}
        </div>

        {/* Action Row: Timestamp + Copy / Retry */}
        <div className="mt-1.5 flex items-center gap-3 px-1">
          {timestamp && (
            <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
              {formatTime(timestamp)}
            </span>
          )}

          {isError && retryText && (
            <button
              type="button"
              onClick={() => onRetry?.(id, retryText)}
              className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs font-medium text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/50"
            >
              <LuRotateCcw className="h-3 w-3" />
              <span>Retry</span>
            </button>
          )}

          {!isError && isDone && (
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy response"
              className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs text-zinc-400 opacity-80 transition hover:bg-zinc-200/60 hover:text-zinc-700 group-hover:opacity-100 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
            >
              {copied ? (
                <>
                  <LuCheck className="h-3.5 w-3.5 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">
                    Copied
                  </span>
                </>
              ) : (
                <>
                  <LuCopy className="h-3 w-3" />
                  <span>Copy</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default MessageBubble;
