
function ChatListItem({ name, lastMessage, time, onClick, selected }) {
  return (
    <div
      className={`chat-list-item ${selected ? "selected" : ""}`}
      onClick={onClick}
    >
      <div className="avatar">{name.charAt(0)}</div>

      <div className="chat-info">
        <h4>{name}</h4>
        <p>{lastMessage}</p>
      </div>

      <span className="chat-time">{time}</span>
    </div>
  );
}

export default ChatListItem;

