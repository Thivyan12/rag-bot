import { IoClose } from "react-icons/io5";

function ChatHeader({ onClose }) {
  return (
    <div className="sticky top-0 z-10 flex h-[60px] shrink-0 items-center justify-between bg-black px-4 text-white">
      <div>
        <p className="text-sm font-semibold leading-tight">🤖 AI Assistant</p>
        <p className="text-xs leading-tight text-green-400">● Online</p>
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close chat"
        className="flex h-8 w-8 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white cursor-pointer"
      >
        <IoClose size={22} />
      </button>
    </div>
  );
}

export default ChatHeader;
