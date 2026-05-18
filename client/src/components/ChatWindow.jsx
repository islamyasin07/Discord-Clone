import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

const ChatWindow = ({
  activeChannel,
  messages,
  user,
  onSendMessage,
  loadingMessages,
}) => {
  return (
    <section className="chat-window">
      <header className="chat-header">
        <div>
          <p className="eyebrow">Live Channel</p>
          <h1>
            <span>#</span>
            {activeChannel?.name || "select-channel"}
          </h1>
        </div>

        <div className="header-actions">
          <div className="latency-pill">
            <span />
            Discord Clone 
          </div>
          <button className="ghost-btn">Enjoy !</button>
        </div>
      </header>

      <div className="hero-panel">
        <div>
          <p className="eyebrow">Gaming Communication Hub</p>
          <h2>Squad chat. Zero delay. Full signal.</h2>
          <p>
            Switch channels, send messages, and keep your team synced with
            realtime Socket.io rooms.
          </p>
        </div>

        <div className="hero-stats">
          <div>
            <strong>{messages.length}</strong>
            <span>Messages</span>
          </div>
          <div>
            <strong>24ms</strong>
            <span>Ping</span>
          </div>
          <div>
            <strong>Live</strong>
            <span>Status</span>
          </div>
        </div>
      </div>

      <div className="chat-body">
        {loadingMessages ? (
          <div className="loading-screen compact">Loading messages...</div>
        ) : (
          <MessageList messages={messages} user={user} />
        )}
      </div>

      <MessageInput
        activeChannel={activeChannel}
        onSendMessage={onSendMessage}
        disabled={!activeChannel}
      />
    </section>
  );
};

export default ChatWindow;