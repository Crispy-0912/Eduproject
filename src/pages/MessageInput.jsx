import React, { useState } from "react";

const MessageInput = ({ onSendMessage }) => {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message);
      setMessage("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form className="message-input-container" onSubmit={handleSubmit}>
      <div className="input-actions">
        <button type="button" className="input-action-btn">
          📎
        </button>
        <button type="button" className="input-action-btn">
          🖼️
        </button>
        <button type="button" className="input-action-btn">
          😊
        </button>
      </div>

      <div className="message-input-wrapper">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a message..."
          className="message-input"
          rows="1"
        />
      </div>

      <button type="submit" className="send-button" disabled={!message.trim()}>
        <span>➤</span>
      </button>
    </form>
  );
};

export default MessageInput;
