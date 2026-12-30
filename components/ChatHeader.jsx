
function ChatHeader({ name }) {
  return (
    <div className="chat-header">
      <div className="avatar">{name.charAt(0)}</div>
      <h3>{name}</h3>
      <span className="online-status">Online</span>
    </div>
  );
}

export default ChatHeader;
