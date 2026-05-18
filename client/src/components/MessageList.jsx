const formatTime = (date) => {
  if (!date) return "";

  return new Date(date).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const MessageList = ({ messages, user }) => {
  if (!messages.length) {
    return (
      <div className="empty-state">
        <div className="empty-orb">#</div>
        <h3>No messages yet</h3>
        <p>Start the channel. Drop the first transmission.</p>
      </div>
    );
  }

  return (
    <div className="message-list">
      {messages.map((message) => {
        const isMine =
          message.sender?._id === user?.id || message.sender?.id === user?.id;

        return (
          <article
            key={message._id || `${message.createdAt}-${message.content}`}
            className={isMine ? "message-row mine" : "message-row"}
          >
            <div className="message-avatar">
              {message.sender?.username?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div className="message-bubble">
              <div className="message-head">
                <strong>{message.sender?.username || "Unknown"}</strong>
                <span>{formatTime(message.createdAt)}</span>
              </div>

              <p>{message.content}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default MessageList;