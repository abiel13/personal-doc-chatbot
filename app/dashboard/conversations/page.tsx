"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, Star, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

type ChatThread = {
  id: string;
  title: string;
  document: string;
  lastActive: string;
  isPinned: boolean;
};

const mockConversations: ChatThread[] = [
  {
    id: "1",
    title: "Job Application Help",
    document: "Resume 2025",
    lastActive: "May 25, 2025",
    isPinned: true,
  },
  {
    id: "2",
    title: "Summarize Meeting",
    document: "Meeting Notes",
    lastActive: "May 18, 2025",
    isPinned: false,
  },
  {
    id: "3",
    title: "Monthly Budget Q&A",
    document: "Budget Plan",
    lastActive: "May 10, 2025",
    isPinned: false,
  },
];

const ConversationsPage = () => {
  const [conversations, setConversations] = useState<ChatThread[]>(mockConversations);

  const togglePin = (id: string) => {
    setConversations((prev) =>
      prev.map((chat) =>
        chat.id === id ? { ...chat, isPinned: !chat.isPinned } : chat
      )
    );
  };

  const deleteChat = (id: string) => {
    setConversations((prev) => prev.filter((chat) => chat.id !== id));
  };

  const reopenChat = (id: string) => {
    // TODO: Replace with actual route navigation
    alert(`Reopening chat: ${id}`);
  };

  const sortedChats = [...conversations].sort((a, b) =>
    a.isPinned === b.isPinned ? 0 : a.isPinned ? -1 : 1
  );

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 text-slate-200">
      <div className="rounded-[32px] border border-white/10 bg-white/5 px-6 py-5 shadow-lg shadow-emerald-500/10 backdrop-blur-xl">
        <h1 className="text-2xl font-semibold text-white">Conversation History</h1>
        <p className="text-sm text-slate-300">
          Pin important threads, archive completed chats, and jump back into active workflows.
        </p>
      </div>

      {sortedChats.length === 0 ? (
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-10 text-center text-sm text-slate-400 shadow-lg shadow-emerald-500/10 backdrop-blur-xl">
          No conversations yet. Start a new chat to see it appear here.
        </div>
      ) : (
        <div className="space-y-4">
          {sortedChats.map((chat) => (
            <div
              key={chat.id}
              className="flex flex-col justify-between gap-4 rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-lg shadow-emerald-500/10 backdrop-blur-xl md:flex-row md:items-center"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-200">
                  <MessageCircle size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{chat.title}</h3>
                  <p className="text-sm text-slate-400">Document: {chat.document}</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Last active · {chat.lastActive}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end text-sm md:self-center">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => togglePin(chat.id)}
                  className="h-9 w-9 rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-emerald-400/40 hover:text-emerald-200"
                >
                  <Star
                    size={18}
                    className={cn(
                      "transition",
                      chat.isPinned ? "fill-yellow-400 text-yellow-500" : "text-slate-400"
                    )}
                  />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => deleteChat(chat.id)}
                  className="h-9 w-9 rounded-xl border border-white/10 bg-white/5 text-red-400 transition hover:border-red-400/40 hover:text-red-300"
                >
                  <Trash2 size={18} />
                </Button>
                <Button
                  onClick={() => reopenChat(chat.id)}
                  className="rounded-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-emerald-500/30 transition hover:shadow-emerald-400/50"
                >
                  Reopen
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ConversationsPage;
