
function MessageBubble({ text, sender, time }) {
  return (
    <div className={`message ${sender}`}>
      <div className="message-content">
        <p>{text}</p>
        <small>{time}</small>
      </div>
    </div>
  );
}

export default MessageBubble;
