"use client";

import ChatBubble from "@/components/ChatBubble";
import ChatInput from "@/components/ChatInput";
import DocumentSelector from "@/components/DocumentSelector";
import React, { useState } from "react";
import { Sparkles, Paperclip, Clock } from "lucide-react";

const docs = ["User Agreement.pdf", "Business Plan.docx", "Notes.txt"];

const quickPrompts = [
  "Summarize the renewal terms and highlight exceptions.",
  "What are the data retention obligations for EU customers?",
  "Draft a follow-up email using the latest meeting notes.",
];

const contextInsights = [
  {
    label: "Document summary",
    description: "User Agreement last updated 14 days ago with v2.3 compliance clauses.",
    icon: Sparkles,
  },
  {
    label: "Attachments ingested",
    description: "12 supporting PDFs linked to this workspace context.",
    icon: Paperclip,
  },
  {
    label: "Last conversation",
    description: "Follow-up with legal ops pending review since Monday.",
    icon: Clock,
  },
];

const ChatPage = () => {
  const [messages, setMessages] = useState([
    { sender: "bot", message: "Hey there! Ask me anything about your documents." },
  ]);
  const [selectedDoc, setSelectedDoc] = useState(docs[0]);

  const handleSend = (msg: string) => {
    if (!msg) return;
    setMessages((prev) => [...prev, { sender: "user", message: msg }]);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          message: `Grounding answer in “${selectedDoc}” and related docs… here’s what I found.`,
        },
      ]);
    }, 700);
  };

  return (
    <div className="flex flex-col gap-6 text-slate-200">
      <div className="grid  h-[80vh] gap-6 lg:grid-cols-[2fr,1.1fr]">
        <div className="flex flex-col gap-4 rounded-[32px] border border-white/10 bg-white/5 p-5 shadow-lg shadow-emerald-500/10 backdrop-blur-xl">
          <DocumentSelector documents={docs} selected={selectedDoc} onSelect={setSelectedDoc} />

          <div className="flex-1 overflow-y-auto  rounded-2xl border border-white/10 bg-slate-950/60 p-5 shadow-inner shadow-black/20">
            <div className="space-y-3">
              {messages.map((msg, idx) => (
                <ChatBubble key={idx} message={msg.message} sender={msg.sender as "user" | "bot"} />
              ))}
            </div>
          </div>

          <ChatInput onSend={handleSend} />
        </div>

     
      </div>
    </div>
  );
};

export default ChatPage;
