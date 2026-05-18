import { useState } from "react";

const MessageInput = ({ activeChannel, onSendMessage, disabled }) => {
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmed = content.trim();

    if (!trimmed || disabled) return;

    onSendMessage(trimmed);
    setContent("");
  };

  return (
    <form className="message-input-shell" onSubmit={handleSubmit}>
      <div className="input-tools">
        <button type="button">+</button>
        <button type="button">GIF</button>
      </div>

      <input
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder={
          activeChannel
            ? `Message #${activeChannel.name}`
            : "Select a channel first"
        }
        disabled={disabled}
      />

      <button className="send-btn" type="submit" disabled={disabled}>
        Send
      </button>
    </form>
  );
};

export default MessageInput;