import { useState } from "react";
import Sidebar from "../components/Sidebar";
import ChatBox from "../components/ChatBox";

const Chat = () => {
  const [selectedConversation, setSelectedConversation] = useState(null);

  return (
    <div className='flex w-full h-screen p-4 gap-4 overflow-hidden bg-slate-100'>
      <Sidebar 
        setSelectedConversation={setSelectedConversation} 
        selectedConversation={selectedConversation}
      />
      <ChatBox selectedConversation={selectedConversation} />
    </div>
  );
};

export default Chat;
