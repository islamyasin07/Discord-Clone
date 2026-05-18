import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import ParticlesBackground from "../components/ParticlesBackground";

const SOCKET_URL = "http://localhost:5000";

const Chat = () => {
  const { user, logout } = useAuth();

  const socketRef = useRef(null);
  const activeChannelRef = useRef(null);

  const [channels, setChannels] = useState([]);
  const [activeChannel, setActiveChannel] = useState(null);
  const [messages, setMessages] = useState([]);

  const [loadingChannels, setLoadingChannels] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    socketRef.current = io(SOCKET_URL, {
      transports: ["websocket", "polling"],
    });

    socketRef.current.on("connect", () => {
      console.log("Frontend socket connected:", socketRef.current.id);
    });

    socketRef.current.on("connect_error", (err) => {
      console.log("Socket connect error:", err.message);
      setError("Realtime connection failed");
    });

    socketRef.current.on("receive_message", (message) => {
      const currentChannelId = activeChannelRef.current?._id;
      const messageChannelId = message.channel?._id || message.channel;

      if (String(currentChannelId) !== String(messageChannelId)) {
        return;
      }

      setMessages((prev) => {
        const exists = prev.some((item) => item._id === message._id);
        if (exists) return prev;
        return [...prev, message];
      });
    });

    return () => {
      socketRef.current?.disconnect();
    };
  }, []);

  useEffect(() => {
    const fetchChannels = async () => {
      try {
        setError("");

        const res = await API.get("/channels");

        setChannels(res.data);

        if (res.data.length > 0) {
          setActiveChannel(res.data[0]);
        }
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load channels");
      } finally {
        setLoadingChannels(false);
      }
    };

    fetchChannels();
  }, []);

  useEffect(() => {
    if (!activeChannel) return;

    const socket = socketRef.current;
    const channelId = String(activeChannel._id);

    activeChannelRef.current = activeChannel;

    const fetchMessages = async () => {
      try {
        setLoadingMessages(true);
        setError("");

        const res = await API.get(`/messages/${channelId}`);
        setMessages(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load messages");
      } finally {
        setLoadingMessages(false);
      }
    };

    if (socket) {
      socket.emit("join_channel", channelId);
    }

    fetchMessages();

    return () => {
      if (socket) {
        socket.emit("leave_channel", channelId);
      }
    };
  }, [activeChannel]);

  const handleSendMessage = async (content) => {
    if (!activeChannel) return;

    try {
      setError("");

      const res = await API.post("/messages", {
        content,
        channel: activeChannel._id,
      });

      const savedMessage = res.data;

      setMessages((prev) => {
        const exists = prev.some((item) => item._id === savedMessage._id);
        if (exists) return prev;
        return [...prev, savedMessage];
      });

      socketRef.current?.emit("broadcast_message", {
        channelId: String(activeChannel._id),
        message: savedMessage,
      });
    } catch (err) {
      console.log("Send message error:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Failed to send message");
    }
  };

  if (loadingChannels) {
    return (
      <main className="app-shell">
        <ParticlesBackground />
        <div className="loading-screen">Booting command center...</div>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <ParticlesBackground />

      <div className="background-grid" />
      <div className="aurora aurora-one" />
      <div className="aurora aurora-two" />

      {error && <div className="global-toast">{error}</div>}

      <div className="dashboard-frame">
        <Sidebar
          channels={channels}
          activeChannel={activeChannel}
          setActiveChannel={setActiveChannel}
          user={user}
          logout={logout}
        />

        <ChatWindow
          activeChannel={activeChannel}
          messages={messages}
          user={user}
          onSendMessage={handleSendMessage}
          loadingMessages={loadingMessages}
        />
      </div>
    </main>
  );
};

export default Chat;