import React, { useState, useEffect } from "react";
import ConversationList from "./ConversationList";
import ChatWindow from "./ChatWindow";
import "../styles/messaging.css";

const MessagePage = () => {
  const [conversations, setConversations] = useState([
    {
      id: "1",
      user: {
        id: "user1",
        name: "John Doe",
        avatar: "https://i.pravatar.cc/150?img=1",
        status: "online",
      },
      lastMessage: "Hey, how are you doing?",
      timestamp: "10:30 AM",
      unread: 2,
    },
    {
      id: "2",
      user: {
        id: "user2",
        name: "Jane Smith",
        avatar: "https://i.pravatar.cc/150?img=5",
        status: "offline",
      },
      lastMessage: "Did you see the new design?",
      timestamp: "Yesterday",
      unread: 0,
    },
    {
      id: "3",
      user: {
        id: "user3",
        name: "Alex Johnson",
        avatar: "https://i.pravatar.cc/150?img=8",
        status: "online",
      },
      lastMessage: "Meeting at 3 PM tomorrow",
      timestamp: "2 days ago",
      unread: 1,
    },
  ]);

  const [selectedConversation, setSelectedConversation] = useState(
    conversations[0],
  );
  const [searchTerm, setSearchTerm] = useState("");

  const handleSelectConversation = (conversation) => {
    setSelectedConversation(conversation);
    // Mark as read when selected
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === conversation.id ? { ...conv, unread: 0 } : conv,
      ),
    );
  };

  const filteredConversations = conversations.filter((conv) =>
    conv.user.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="messaging-page">
      <div className="messaging-container">
        {/* Left Sidebar - Conversations List */}
        <div className="conversations-sidebar">
          <div className="sidebar-header">
            <h2>Messages</h2>
            <button className="new-message-btn">
              <span>+</span> New Message
            </button>
          </div>

          <div className="search-container">
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>

          <ConversationList
            conversations={filteredConversations}
            selectedId={selectedConversation?.id}
            onSelectConversation={handleSelectConversation}
          />
        </div>

        {/* Right Side - Chat Window */}
        <div className="chat-window-container">
          {selectedConversation ? (
            <ChatWindow conversation={selectedConversation} />
          ) : (
            <div className="no-conversation-selected">
              <div className="empty-state">
                <div className="message-icon">💬</div>
                <h3>Select a conversation</h3>
                <p>Choose a chat from the list to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessagePage;
