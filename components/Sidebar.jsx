
import ChatListItem from "./ChatListItem";

function Sidebar({ chats, selectedChat, onSelect }) {
  return (
    <div className="sidebar">
      <h2>Messages</h2>

      {chats.map((chat) => (
        <ChatListItem
          key={chat.id}
          name={chat.name}
          lastMessage={chat.lastMessage}
          time={chat.time}
          selected={selectedChat.id === chat.id}
          onClick={() => onSelect(chat)}
        />
      ))}
    </div>
  );
}

export default Sidebar;

