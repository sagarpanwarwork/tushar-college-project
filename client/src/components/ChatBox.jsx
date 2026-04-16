import { useEffect, useRef, useState } from "react";
import api from "../api";
import { Send, User as UserIcon } from "lucide-react";
import Message from "./Message";
import { useSocketContext } from "../context/SocketContext";

const ChatBox = ({ selectedConversation }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newMessage, setNewMessage] = useState("");
  const lastMessageRef = useRef();
  const { socket } = useSocketContext();

  // Listen for new messages from socket
  useEffect(() => {
    socket?.on("newMessage", (msg) => {
      // Only add message if it's from the currently selected user
      if (msg.senderId === selectedConversation?._id) {
        setMessages((prev) => [...prev, msg]);
      }
    });

    return () => socket?.off("newMessage");
  }, [socket, selectedConversation]);

  // Fetch messages when conversation changes
  useEffect(() => {
    const getMessages = async () => {
      if (!selectedConversation) return;
      setLoading(true);
      try {
        const res = await api.get(`/messages/${selectedConversation._id}`);
        setMessages(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    getMessages();
  }, [selectedConversation]);

  // Scroll to bottom when messages update
  useEffect(() => {
    setTimeout(() => {
      lastMessageRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      const res = await api.post(`/messages/send/${selectedConversation._id}`, {
        message: newMessage,
      });
      setMessages([...messages, res.data]);
      setNewMessage("");
    } catch (error) {
      console.error(error);
    }
  };

  if (!selectedConversation) {
    return (
      <div className='flex flex-col items-center justify-center w-full h-full bg-white rounded-lg shadow-lg'>
        <div className='flex flex-col items-center gap-2 text-secondary'>
          <div className='p-6 rounded-full bg-blue-50'>
            <UserIcon size={48} className='text-blue-300' />
          </div>
          <p className='font-bold text-lg'>Select a conversation to start chatting</p>
          <p className='text-sm'>Real-time messaging at your fingertips</p>
        </div>
      </div>
    );
  }

  return (
    <div className='flex flex-col w-full h-full bg-white rounded-lg shadow-lg overflow-hidden'>
      {/* Header */}
      <div className='flex items-center gap-3 p-4 border-b' style={{ borderColor: 'var(--border-color)' }}>
        <div className='rounded-full bg-slate-200 p-2'>
          <UserIcon size={20} className='text-slate-500' />
        </div>
        <span className='font-bold'>{selectedConversation.username}</span>
      </div>

      {/* Messages Area */}
      <div className='flex-col p-4 overflow-y-auto' style={{ flex: 1, display: 'flex' }}>
        {loading ? (
          <p className='text-center text-sm text-secondary'>Loading messages...</p>
        ) : (
          messages.map((msg, idx) => (
            <div key={msg._id} ref={idx === messages.length - 1 ? lastMessageRef : null}>
              <Message message={msg} />
            </div>
          ))
        )}
        {!loading && messages.length === 0 && (
          <p className='text-center text-sm text-secondary mt-4'>No messages yet. Say hi!</p>
        )}
      </div>

      {/* Input Area */}
      <form onSubmit={handleSendMessage} className='p-4 border-t flex gap-2' style={{ borderColor: 'var(--border-color)' }}>
        <input
          type='text'
          placeholder='Type a message...'
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
        />
        <button type='submit' className='flex items-center justify-center p-2 rounded-lg'>
          <Send size={20} />
        </button>
      </form>
    </div>
  );
};

export default ChatBox;
