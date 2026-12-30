
import Sidebar from "./Sidebar";
import ChatHeader from "./ChatHeader";
import MessageBubble from "./MessageBubble";

function Layout({ chats, selectedChat, onSelect }) {
  return (
    <div className="layout">
      <Sidebar
        chats={chats}
        selectedChat={selectedChat}
        onSelect={onSelect}
      />

      <div className="chat-area">
        <ChatHeader name={selectedChat.name} />

        <div className="messages">
          {selectedChat.messages.map((msg) => (
            <MessageBubble
              key={msg.id}
              text={msg.text}
              sender={msg.sender}
              time={msg.time}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Layout;
