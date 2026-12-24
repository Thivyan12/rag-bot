import { useState } from "react";
import { IoSend } from "react-icons/io5";

function ChatInput({ onSend, disabled }) {
  const [value, setValue] = useState("");

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="shrink-0 border-t border-gray-100 bg-white p-3">
      <div className="flex items-center gap-2 rounded-full bg-gray-100 px-4 py-2">
        <input
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your message..."
          className="flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
        />

        <button
          type="button"
          onClick={handleSend}
          disabled={disabled || !value.trim()}
          aria-label="Send message"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-white transition disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
        >
          <IoSend size={15} />
        </button>
      </div>
    </div>
  );
}

export default ChatInput;
