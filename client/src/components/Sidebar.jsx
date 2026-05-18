import MediaPlayer from "./MediaPlayer";

const Sidebar = ({
  channels,
  activeChannel,
  setActiveChannel,
  user,
  logout,
}) => {
  return (
    <aside className="sidebar">
      <div className="server-rail">
        <div className="server-icon active">D</div>
        <div className="server-icon">G</div>
        <div className="server-icon">A</div>
      </div>

      <div className="channel-panel">
        <div className="workspace-card">
          <div>
            <p className="eyebrow">Command Server</p>
            <h2>Discord Clone</h2>
          </div>
          <span className="status-dot" />
        </div>

        <div className="channel-section">
          <div className="section-title">
            <span>Channels</span>
            <span>{channels.length}</span>
          </div>

          <div className="channel-list">
            {channels.map((channel) => (
              <button
                key={channel._id}
                className={
                  activeChannel?._id === channel._id
                    ? "channel-item active"
                    : "channel-item"
                }
                onClick={() => setActiveChannel(channel)}
              >
                <span>#</span>
                {channel.name}
              </button>
            ))}
          </div>
        </div>

        <MediaPlayer />

        <div className="user-dock">
          <div className="avatar">
            {user?.username?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <div className="user-meta">
            <strong>{user?.username}</strong>
            <span>Online</span>
          </div>

          <button className="logout-btn" onClick={logout}>
            Exit
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;