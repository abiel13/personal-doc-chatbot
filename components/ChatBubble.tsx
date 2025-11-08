import React from "react";

type Props = {
  message: string;
  sender: "user" | "bot";
};

const ChatBubble = ({ message, sender }: Props) => {
  const isUser = sender === "user";
  return (
    <div className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`relative my-2 max-w-[72%] rounded-2xl border px-5 py-3 text-sm shadow transition ${
          isUser
            ? "border-emerald-400/30 bg-gradient-to-br from-emerald-400 via-emerald-500 to-cyan-500 text-slate-950 shadow-emerald-500/30"
            : "border-white/10 bg-white/8 text-slate-200 shadow-black/20 backdrop-blur-xl"
        }`}
      >
        {message}
      </div>
    </div>
  );
};

export default ChatBubble;
