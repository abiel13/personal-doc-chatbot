import React from "react";

type Props = {
  message: string;
  sender: "user" | "bot";
};

const ChatBubble = ({ message, sender }: Props) => {
  const isUser = sender === "user";
  return (
    <div className={`w-full flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[70%] px-4 py-3 my-2 rounded-xl text-sm 
          ${isUser
            ? "bg-[#4b3ca8] text-white dark:bg-[#6d62d7]"
            : "bg-gray-200 text-gray-800 dark:bg-[#2a2a38] dark:text-gray-100"}`}
      >
        {message}
      </div>
    </div>
  );
};

export default ChatBubble;
