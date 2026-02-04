import React from "react";

const ConversationList = ({
  conversations,
  selectedId,
  onSelectConversation,
}) => {
  return (
    <div className="conversation-list">
      {conversations.map((conversation) => (
        <div
          key={conversation.id}
          className={`conversation-item ${selectedId === conversation.id ? "active" : ""}`}
          onClick={() => onSelectConversation(conversation)}
        >
          <div className="conversation-avatar">
            <img src={conversation.user.avatar} alt={conversation.user.name} />
            <span className={`status-dot ${conversation.user.status}`}></span>
          </div>

          <div className="conversation-details">
            <div className="conversation-header">
              <h4>{conversation.user.name}</h4>
              <span className="conversation-time">
                {conversation.timestamp}
              </span>
            </div>

            <div className="conversation-preview">
              <p>{conversation.lastMessage}</p>
              {conversation.unread > 0 && (
                <span className="unread-badge">{conversation.unread}</span>
              )}
            </div>
          </div>
        </div>
      ))}

      {conversations.length === 0 && (
        <div className="no-conversations">
          <p>No conversations found</p>
        </div>
      )}
    </div>
  );
};

export default ConversationList;
