import { useAuthContext } from "../context/AuthContext";

const Message = ({ message }) => {
  const { authUser } = useAuthContext();
  const fromMe = message.senderId === authUser._id;
  
  const formattedTime = new Date(message.createdAt).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={`flex flex-col mb-4 ${fromMe ? "items-end" : "items-start"}`}>
      <div
        className={`max-w-[70%] p-3 rounded-2xl text-sm ${
          fromMe
            ? "bg-blue-600 text-white rounded-br-none"
            : "bg-slate-100 text-slate-800 rounded-bl-none"
        }`}
      >
        {message.message}
      </div>
      <span className='text-[10px] text-secondary mt-1 px-1'>
        {formattedTime}
      </span>
    </div>
  );
};

export default Message;
