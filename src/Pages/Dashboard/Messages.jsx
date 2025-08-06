
import React, { useState } from "react";

export default function Messages() {
  const conversationsMock = [
    {
      id: 1,
      name: "Alex Johnson",
      avatar: "https://i.pravatar.cc/50?img=1",
      lastMessage: "Hey, I got your proposal!",
      time: "2m ago",
      unread: 2,
      messages: [
        { sender: "Alex", text: "Hey, I got your proposal!", time: "2m ago" },
        { sender: "You", text: "Glad to hear that!", time: "Just now" },
      ],
    },
    {
      id: 2,
      name: "Sarah Lee",
      avatar: "https://i.pravatar.cc/50?img=2",
      lastMessage: "Let's schedule a call",
      time: "10m ago",
      unread: 0,
      messages: [
        { sender: "Sarah", text: "Let's schedule a call", time: "10m ago" },
        { sender: "You", text: "Sure, how about tomorrow?", time: "9m ago" },
      ],
    },
    {
      id: 3,
      name: "Mike Brown",
      avatar: "https://i.pravatar.cc/50?img=3",
      lastMessage: "Campaign report sent",
      time: "1h ago",
      unread: 1,
      messages: [
        { sender: "Mike", text: "Campaign report sent", time: "1h ago" },
        { sender: "You", text: "Thanks, I’ll review it.", time: "59m ago" },
      ],
    },
  ];

  const [conversations, setConversations] = useState(conversationsMock);
  const [selectedChat, setSelectedChat] = useState(conversations[0]);
  const [newMessage, setNewMessage] = useState("");
  const [search, setSearch] = useState("");

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const updated = conversations.map((conv) => {
      if (conv.id === selectedChat.id) {
        return {
          ...conv,
          messages: [
            ...conv.messages,
            { sender: "You", text: newMessage, time: "Just now" },
          ],
          lastMessage: newMessage,
          time: "Just now",
          unread: 0,
        };
      }
      return conv;
    });

    setConversations(updated);
    setSelectedChat((prev) => ({
      ...prev,
      messages: [...prev.messages, { sender: "You", text: newMessage, time: "Just now" }],
    }));
    setNewMessage("");
  };

  const filteredConversations = conversations.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex h-[80vh] bg-white rounded-lg shadow overflow-hidden">
      {/* Left - Conversation List */}
      <div className="w-1/3 border-r flex flex-col">
        <div className="p-3 border-b">
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex-1 overflow-y-auto">
          {filteredConversations.map((conv) => (
            <div
              key={conv.id}
              onClick={() => setSelectedChat(conv)}
              className={`flex items-center gap-3 p-3 cursor-pointer hover:bg-gray-100 transition ${
                selectedChat.id === conv.id ? "bg-gray-100" : ""
              }`}
            >
              <img
                src={conv.avatar}
                alt={conv.name}
                className="w-10 h-10 rounded-full"
              />
              <div className="flex-1">
                <p className="font-medium text-sm">{conv.name}</p>
                <p className="text-xs text-gray-500 truncate">
                  {conv.lastMessage}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">{conv.time}</p>
                {conv.unread > 0 && (
                  <span className="bg-blue-500 text-white text-xs rounded-full px-2 py-0.5">
                    {conv.unread}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right - Chat Window */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="flex items-center gap-3 p-4 border-b bg-gray-50">
          <img
            src={selectedChat.avatar}
            alt={selectedChat.name}
            className="w-10 h-10 rounded-full"
          />
          <p className="font-semibold">{selectedChat.name}</p>
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3">
          {selectedChat.messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${
                msg.sender === "You" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-4 py-2 rounded-lg max-w-xs text-sm ${
                  msg.sender === "You"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-800"
                }`}
              >
                {msg.text}
                <p className="text-[10px] opacity-70 mt-1">{msg.time}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-3 border-t flex gap-2">
          <input
            type="text"
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
            className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleSendMessage}
            className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
