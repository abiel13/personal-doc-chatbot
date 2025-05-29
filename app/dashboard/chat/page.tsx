"use client";

import ChatBubble from "@/components/ChatBubble";
import ChatInput from "@/components/ChatInput";
import DocumentSelector from "@/components/DocumentSelector";
import React, { useState } from "react";

const ChatPage = () => {
  const [messages, setMessages] = useState([
    { sender: "bot", message: "Hi! Ask me anything about your document." },
  ]);
  const [selectedDoc, setSelectedDoc] = useState("User Agreement.pdf");

  const docs = ["User Agreement.pdf", "Business Plan.docx", "Notes.txt"];

  const handleSend = (msg: string) => {
    setMessages([...messages, { sender: "user", message: msg }]);

    // Mock bot reply (replace with Langchain call)
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          message: `Searching "${selectedDoc}"... here's what I found.`,
        },
      ]);
    }, 800);
  };

  return (
    <div className="flex flex-col h-screen bg-white w-full px-4  dark:bg-[#131218] text-gray-900 dark:text-gray-100">
      <DocumentSelector
        documents={docs}
        selected={selectedDoc}
        onSelect={setSelectedDoc}
      />

      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-2">
        {messages.map((msg, idx) => (
          <ChatBubble
            key={idx}
            message={msg.message}
            sender={msg.sender as "user" | "bot"}
          />
        ))}
      </div>

      <ChatInput onSend={handleSend} />
    </div>
  );
};

export default ChatPage;
