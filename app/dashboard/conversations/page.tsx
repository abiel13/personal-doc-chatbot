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
  const [conversations, setConversations] = useState<ChatThread[]>(
    mockConversations
  );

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
    <div className="min-h-screen bg-[#f7f5ff] dark:bg-[#131218] p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-[#4b3ca8] dark:text-white mb-6">
          Your Conversations
        </h1>

        {sortedChats.length === 0 ? (
          <p className="text-gray-600 dark:text-gray-400">No conversations yet.</p>
        ) : (
          <div className="space-y-4">
            {sortedChats.map((chat) => (
              <div
                key={chat.id}
                className="bg-white dark:bg-[#1b1b26] p-4 rounded-2xl shadow flex justify-between items-start"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-[#4b3ca8] p-2 rounded-xl text-white">
                    <MessageCircle size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#1e1b2e] dark:text-white">
                      {chat.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Document: {chat.document}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      Last active: {chat.lastActive}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2 items-start">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => togglePin(chat.id)}
                  >
                    <Star
                      size={20}
                      className={cn(
                        "transition",
                        chat.isPinned ? "fill-yellow-400 text-yellow-500" : "text-gray-500"
                      )}
                    />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteChat(chat.id)}
                  >
                    <Trash2 className="text-red-500" size={20} />
                  </Button>
                  <Button
                    onClick={() => reopenChat(chat.id)}
                    className="bg-[#4b3ca8] hover:bg-[#3c2f89] text-white"
                  >
                    Reopen
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ConversationsPage;
