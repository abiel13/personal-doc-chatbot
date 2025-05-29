"use client";
import React, { useState } from "react";

const ChatInput = ({ onSend }: { onSend: (msg: string) => void }) => {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (input.trim()) {
      onSend(input.trim());
      setInput("");
    }
  };

  return (
    <div className="flex gap-2 items-center p-4 border-t dark:border-gray-700">
      <input
        type="text"
        placeholder="Ask something about your document..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSend()}
        className="flex-1 px-4 py-2 rounded-lg border dark:bg-[#1c1c22] dark:text-white dark:border-gray-700"
      />
      <button
        onClick={handleSend}
        className="bg-[#4b3ca8] hover:bg-[#3e3295] text-white px-4 py-2 rounded-lg"
      >
        Send
      </button>
    </div>
  );
};

export default ChatInput;
