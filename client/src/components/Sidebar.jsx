import { useEffect, useState } from "react";
import api from "../api";
import { LogOut, User as UserIcon } from "lucide-react";
import { useAuthContext } from "../context/AuthContext";
import { useSocketContext } from "../context/SocketContext";

const Sidebar = ({ setSelectedConversation, selectedConversation }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const { logout, authUser } = useAuthContext();
  const { onlineUsers } = useSocketContext();

  useEffect(() => {
    const getUsers = async () => {
      setLoading(true);
      try {
        const res = await api.get("/users");
        setUsers(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    getUsers();
  }, []);

  const filteredUsers = users.filter((user) =>
    user.username.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className='flex flex-col w-1/4 h-full bg-white rounded-lg shadow-lg p-4 gap-4'>
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <div className='rounded-full bg-blue-100 p-2'>
            <UserIcon size={20} className='text-blue-600' />
          </div>
          <span className='font-bold text-sm'>{authUser.username}</span>
        </div>
        <button 
          onClick={logout}
          style={{ background: 'transparent', border: 'none', color: '#64748b', padding: '5px' }}
        >
          <LogOut size={20} />
        </button>
      </div>

      <input
        type='text'
        placeholder='Search users...'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className='text-sm'
      />

      <div className='flex-col overflow-y-auto gap-2' style={{ flex: 1, display: 'flex' }}>
        {loading ? (
          <p className='text-center text-sm text-secondary'>Loading...</p>
        ) : (
          filteredUsers.map((user) => {
            const isOnline = onlineUsers.includes(user._id);
            const isSelected = selectedConversation?._id === user._id;

            return (
              <div
                key={user._id}
                className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all ${
                  isSelected ? "bg-blue-50" : "hover:bg-slate-50"
                }`}
                onClick={() => setSelectedConversation(user)}
              >
                <div className='relative'>
                  <div className='rounded-full bg-slate-200 p-2'>
                    <UserIcon size={24} className='text-slate-500' />
                  </div>
                  {isOnline && (
                    <div 
                      className='absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white'
                    />
                  )}
                </div>
                <div className='flex flex-col'>
                  <span className={`text-sm font-bold ${isSelected ? 'text-blue-600' : ''}`}>
                    {user.username}
                  </span>
                  <span className='text-xs text-secondary'>
                    {isOnline ? "Online" : "Offline"}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Sidebar;
