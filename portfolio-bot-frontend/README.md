# AI Chatbot Frontend

A floating AI chatbot UI built with React (Vite), Tailwind CSS, Framer Motion, and React Icons. No backend logic is included — it's wired up so you can plug in your own API in one place.

## Run it

```bash
npm install
npm run dev
```

Open the printed local URL. You'll see a tall white page with a floating chat button in the bottom-right corner.

## Connect your backend

Open `src/services/chatService.js` and implement `sendMessage(message)`. It should return a `Promise` that resolves to the bot's reply text:

```js
export async function sendMessage(message) {
  const response = await fetch("https://your-backend.com/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });

  const data = await response.json();
  return data.reply;
}
```

That's the only file you need to touch. Everything else (UI state, typing indicator, scrolling, animations) already calls this function and handles the response.

## Structure

```
src/
├── components/Chatbot/   # ChatButton, ChatWindow, ChatHeader, ChatMessages, ChatInput, MessageBubble, TypingIndicator
├── hooks/useChat.js       # All chat state: open/close, messages, loading, typing
├── services/chatService.js  # <- plug your backend in here
├── pages/Home.jsx
├── App.jsx
└── main.jsx
```
