import React, { useState, useEffect, useRef } from "react";
import MessageInput from "./MessageInput";

const ChatWindow = ({ conversation }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hey there! How are you?",
      sender: "them",
      timestamp: "10:25 AM",
      read: true,
    },
    {
      id: 2,
      text: "I'm good! Just working on the project",
      sender: "me",
      timestamp: "10:26 AM",
      read: true,
    },
    {
      id: 3,
      text: "How about you? Did you finish your part?",
      sender: "me",
      timestamp: "10:26 AM",
      read: true,
    },
    {
      id: 4,
      text: "Almost done! Will share it by EOD",
      sender: "them",
      timestamp: "10:28 AM",
      read: true,
    },
    {
      id: 5,
      text: "Great! Looking forward to seeing it",
      sender: "me",
      timestamp: "10:30 AM",
      read: true,
    },
  ]);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (text) => {
    const newMessage = {
      id: messages.length + 1,
      text,
      sender: "me",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      read: false,
    };
    setMessages([...messages, newMessage]);
  };

  return (
    <div className="chat-window">
      {/* Chat Header */}
      <div className="chat-header">
        <div className="chat-user-info">
          <div className="chat-avatar">
            <img src={conversation.user.avatar} alt={conversation.user.name} />
            <span className={`status-dot ${conversation.user.status}`}></span>
          </div>
          <div className="chat-user-details">
            <h3>{conversation.user.name}</h3>
            <p className="user-status">
              {conversation.user.status === "online"
                ? "Online"
                : "Last seen recently"}
            </p>
          </div>
        </div>
        <div className="chat-actions">
          <button className="action-btn">📹</button>
          <button className="action-btn">📞</button>
          <button className="action-btn">⋮</button>
        </div>
      </div>

      {/* Messages Container */}
      <div className="messages-container">
        <div className="date-separator">
          <span>Today</span>
        </div>

        {messages.map((message) => (
          <div
            key={message.id}
            className={`message-bubble ${message.sender === "me" ? "sent" : "received"}`}
          >
            <div className="message-content">
              <p>{message.text}</p>
              <div className="message-meta">
                <span className="message-time">{message.timestamp}</span>
                {message.sender === "me" && (
                  <span className="read-status">
                    {message.read ? "✓✓" : "✓"}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <MessageInput onSendMessage={handleSendMessage} />
    </div>
  );
};

export default ChatWindow;
